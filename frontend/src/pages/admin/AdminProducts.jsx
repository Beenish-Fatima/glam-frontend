import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../../services/productService";
import { getCategories } from "../../services/categoryService";
import { formatPrice } from "../../utils/formatPrice";
import { getImageUrl } from "../../utils/imageUrl";

const emptyForm = {
  name: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  featured: false,
  image: null,
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingProduct, setEditingProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);

      const productRes = await getProducts();
      const categoryRes = await getCategories();

      setProducts(Array.isArray(productRes) ? productRes : productRes.products || []);
      setCategories(Array.isArray(categoryRes) ? categoryRes : categoryRes.categories || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category?._id || product.category || "",
      description: product.description || "",
      featured: product.featured || false,
      image: null,
    });

    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("featured", form.featured);

      if (form.image) {
        formData.append("image", form.image);
      }

      if (editingProduct) {
        await updateProduct(editingProduct._id, formData);
        alert("Product updated successfully");
      } else {
        await createProduct(formData);
        alert("Product created successfully");
      }

      setModalOpen(false);
      setForm(emptyForm);
      setEditingProduct(null);
      loadData();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);
      alert("Product deleted successfully");
      loadData();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold">Products</h2>
          <p className="text-slate-500">
            Add, edit, delete and manage GlamCart products.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white hover:bg-pink-600"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
        {loading ? (
          <div className="p-8 text-center">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No products found. Add your first product.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-pink-50 text-slate-600">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4">Featured</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-pink-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getImageUrl(product.image)}
                          alt={product.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-semibold">{product.name}</p>
                          <p className="line-clamp-1 text-xs text-slate-500">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      {product.category?.name || "No Category"}
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {formatPrice(product.price)}
                    </td>

                    <td className="px-5 py-4">{product.stock}</td>

                    <td className="px-5 py-4">
                      {product.featured ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                          Yes
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          No
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {editingProduct ? "Edit Product" : "Add Product"}
              </h3>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Product Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
                  placeholder="Floral Dream Perfume"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Price in PKR
                  </label>
                  <input
                    name="price"
                    type="number"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
                    placeholder="2500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Stock
                  </label>
                  <input
                    name="stock"
                    type="number"
                    value={form.stock}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
                    placeholder="50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
                  placeholder="Write product description..."
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Product Image
                </label>
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full rounded-xl border border-pink-100 px-4 py-3"
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  name="featured"
                  type="checkbox"
                  checked={form.featured}
                  onChange={handleChange}
                  className="h-4 w-4 accent-pink-500"
                />
                Mark as featured product
              </label>

              <button
                type="submit"
                className="mt-2 rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white hover:bg-pink-600"
              >
                {editingProduct ? "Update Product" : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;