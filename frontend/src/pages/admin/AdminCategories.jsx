import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../../services/categoryService";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
  });
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      setLoading(true);

      const res = await getCategories();

      setCategories(Array.isArray(res) ? res : res.categories || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingCategory) {
        await updateCategory(editingCategory._id, form);
        alert("Category updated successfully");
      } else {
        await createCategory(form);
        alert("Category created successfully");
      }

      setForm({
        name: "",
        description: "",
      });
      setEditingCategory(null);
      loadCategories();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);

    setForm({
      name: category.name || "",
      description: category.description || "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this category?");

    if (!confirmDelete) return;

    try {
      await deleteCategory(id);
      alert("Category deleted successfully");
      loadCategories();
    } catch (error) {
      alert(error.message);
    }
  };

  const cancelEdit = () => {
    setEditingCategory(null);
    setForm({
      name: "",
      description: "",
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
      <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          {editingCategory ? "Edit Category" : "Add Category"}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Category Name
            </label>
            <input
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              required
              placeholder="Lipsticks"
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              rows="4"
              placeholder="Category description..."
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white hover:bg-pink-600"
          >
            <Plus size={18} />
            {editingCategory ? "Update Category" : "Create Category"}
          </button>

          {editingCategory && (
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
          <h2 className="text-xl font-bold">Categories</h2>
          <p className="text-sm text-slate-500">
            These categories will be shown on the frontend homepage and shop page.
          </p>
        </div>

        {loading ? (
          <div className="p-8 text-center">Loading categories...</div>
        ) : categories.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No categories found.
          </div>
        ) : (
          <div className="divide-y divide-pink-50">
            {categories.map((category) => (
              <div
                key={category._id}
                className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-center"
              >
                <div>
                  <h3 className="font-semibold">{category.name}</h3>
                  <p className="text-sm text-slate-500">
                    {category.description || "No description"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(category)}
                    className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(category._id)}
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

export default AdminCategories;