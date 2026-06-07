import { useEffect, useState } from "react";
import { FileText, Pencil, Plus, Trash2 } from "lucide-react";
import {
  createCMSPage,
  deleteCMSPage,
  getCMSPages,
  updateCMSPage,
} from "../../services/cmsPageService";

const emptyForm = {
  title: "",
  slug: "",
  content: "",
  metaTitle: "",
  metaDesc: "",
  isPublished: true,
};

const AdminCMSPages = () => {
  const [pages, setPages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingPage, setEditingPage] = useState(null);
  const [loading, setLoading] = useState(true);

  const normalizePages = (res) => {
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.pages)) return res.pages;
    if (Array.isArray(res?.data)) return res.data;
    return [];
  };

  const loadPages = async () => {
    try {
      setLoading(true);
      const res = await getCMSPages();
      setPages(normalizePages(res));
    } catch (error) {
      console.error("CMS PAGE LOAD ERROR:", error);
      alert(error.message || "Failed to load CMS pages");
      setPages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPages();
  }, []);

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;

    setForm((prev) => ({
      ...prev,
      title,
      slug: editingPage ? prev.slug : generateSlug(title),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingPage) {
        await updateCMSPage(editingPage._id, form);
        alert("CMS page updated successfully");
      } else {
        await createCMSPage(form);
        alert("CMS page created successfully");
      }

      setForm(emptyForm);
      setEditingPage(null);
      loadPages();
    } catch (error) {
      alert(error.message || "Failed to save CMS page");
    }
  };

  const handleEdit = (page) => {
    setEditingPage(page);

    setForm({
      title: page.title || "",
      slug: page.slug || "",
      content: page.content || "",
      metaTitle: page.metaTitle || "",
      metaDesc: page.metaDesc || "",
      isPublished: page.isPublished ?? true,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this CMS page?");

    if (!confirmDelete) return;

    try {
      await deleteCMSPage(id);
      alert("CMS page deleted successfully");
      loadPages();
    } catch (error) {
      alert(error.message || "Failed to delete CMS page");
    }
  };

  const cancelEdit = () => {
    setEditingPage(null);
    setForm(emptyForm);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
      <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          {editingPage ? "Edit CMS Page" : "Add CMS Page"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              value={form.title}
              onChange={handleTitleChange}
              required
              placeholder="Contact Us"
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Slug</label>
            <input
              value={form.slug}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  slug: generateSlug(e.target.value),
                }))
              }
              required
              placeholder="contact-us"
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Content</label>
            <textarea
              value={form.content}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  content: e.target.value,
                }))
              }
              rows="5"
              placeholder="<h2>Page Content</h2>"
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Meta Title</label>
            <input
              value={form.metaTitle}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  metaTitle: e.target.value,
                }))
              }
              placeholder="Contact Us - GlamCart"
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Meta Description</label>
            <textarea
              value={form.metaDesc}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  metaDesc: e.target.value,
                }))
              }
              rows="3"
              placeholder="Short SEO description..."
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  isPublished: e.target.checked,
                }))
              }
              className="h-4 w-4 accent-pink-500"
            />
            Published
          </label>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white hover:bg-pink-600"
          >
            <Plus size={18} />
            {editingPage ? "Update CMS Page" : "Create CMS Page"}
          </button>

          {editingPage && (
            <button
              type="button"
              onClick={cancelEdit}
              className="w-full rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      <div className="rounded-2xl border border-pink-100 bg-white shadow-sm">
        <div className="border-b border-pink-100 p-6">
          <h2 className="text-xl font-bold">CMS Pages</h2>
          <p className="text-sm text-slate-500">
            Manage static pages like Contact Us, Shipping Policy, Privacy Policy and Terms.
          </p>
        </div>

        {loading ? (
          <div className="p-8 text-center">Loading CMS pages...</div>
        ) : pages.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-50 text-pink-500">
              <FileText size={30} />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              No CMS pages found
            </h3>
          </div>
        ) : (
          <div className="divide-y divide-pink-50">
            {pages.map((page) => (
              <div
                key={page._id}
                className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{page.title}</h3>

                    {page.isPublished ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                        Published
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                        Draft
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-pink-500">/{page.slug}</p>

                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                    {page.metaDesc || page.content?.replace(/<[^>]*>/g, "") || "No content"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(page)}
                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(page._id)}
                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCMSPages;