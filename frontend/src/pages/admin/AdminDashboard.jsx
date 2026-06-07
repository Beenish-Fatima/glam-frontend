import { useEffect, useMemo, useState } from "react";
import {
  Package,
  Layers,
  ShoppingBag,
  FileText,
  Users,
  Star,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import { getProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";
import { getOrders } from "../../services/orderService";
import { getCMSPages } from "../../services/cmsPageService";
// import { getReviews } from "../../services/reviewService";

const normalizeArray = (res, key) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.[key])) return res[key];
  if (Array.isArray(res?.data)) return res.data;
  return [];
};

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cmsPages, setCmsPages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [productRes, categoryRes, orderRes, cmsRes] = await Promise.all([
          getProducts(),
          getCategories(),
          getOrders(),
          getCMSPages(),
          // getReviews(),
        ]);

        setProducts(normalizeArray(productRes, "products"));
        setCategories(normalizeArray(categoryRes, "categories"));
        setOrders(normalizeArray(orderRes, "orders"));
        setCmsPages(normalizeArray(cmsRes, "pages"));
        // setReviews(normalizeArray(reviewRes, "reviews"));
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, order) => {
      return sum + Number(order.totalAmount || order.totalPrice || 0);
    }, 0);
  }, [orders]);

  const pendingOrders = orders.filter((order) => order.status === "Pending").length;
  const deliveredOrders = orders.filter((order) => order.status === "Delivered").length;

  const orderStatusData = useMemo(() => {
    const statuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    return statuses.map((status) => ({
      name: status,
      value: orders.filter((order) => order.status === status).length,
    }));
  }, [orders]);

  const categoryProductData = useMemo(() => {
    return categories.map((category) => {
      const count = products.filter((product) => {
        const productCategoryId =
          product.category?._id ||
          product.category?.id ||
          product.category;

        return String(productCategoryId) === String(category._id || category.id);
      }).length;

      return {
        name: category.name || category.title || "Unnamed",
        products: count,
      };
    });
  }, [categories, products]);

  const monthlyRevenueData = useMemo(() => {
    const months = {};

    orders.forEach((order) => {
      const date = new Date(order.createdAt || order.updatedAt || Date.now());
      const key = date.toLocaleString("default", {
        month: "short",
        year: "2-digit",
      });

      months[key] = (months[key] || 0) + Number(order.totalAmount || order.totalPrice || 0);
    });

    return Object.entries(months).map(([month, revenue]) => ({
      month,
      revenue,
    }));
  }, [orders]);

  const latestOrders = orders.slice(0, 5);

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      subtitle: "Active product catalog",
    },
    {
      title: "Categories",
      value: categories.length,
      icon: Layers,
      subtitle: "Product groups",
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      subtitle: `${pendingOrders} pending`,
    },
    {
      title: "Revenue",
      value: `Rs. ${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      subtitle: `${deliveredOrders} delivered orders`,
    },
    {
      title: "CMS Pages",
      value: cmsPages.length,
      icon: FileText,
      subtitle: "Website content pages",
    },
    {
      title: "Reviews",
      value: reviews.length,
      icon: Star,
      subtitle: "Customer feedback",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-gray-500">
          Overview of GlamCart products, orders, revenue, and website content.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {item.value}
                  </h2>
                  <p className="mt-1 text-sm text-gray-400">{item.subtitle}</p>
                </div>

                <div className="rounded-2xl bg-pink-50 p-4 text-pink-600">
                  <Icon size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Revenue Chart */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Monthly Revenue
              </h2>
              <p className="text-sm text-gray-500">
                Revenue based on created orders
              </p>
            </div>
            <TrendingUp className="text-pink-500" />
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#ec4899"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Chart */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Order Status</h2>
            <p className="text-sm text-gray-500">
              Current order distribution
            </p>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={4}
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={
                        [
                          "#f9a8d4",
                          "#fb7185",
                          "#f472b6",
                          "#ec4899",
                          "#db2777",
                          "#be123c",
                        ][index]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {orderStatusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="text-gray-500">{item.name}</span>
                <span className="font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products by Category */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            Products by Category
          </h2>
          <p className="text-sm text-gray-500">
            Number of products available in each category
          </p>
        </div>

        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryProductData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="products" fill="#ec4899" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Latest Orders */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Latest Orders</h2>
            <p className="text-sm text-gray-500">
              Recently placed customer orders
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-pink-50 text-gray-600">
                <th className="px-4 py-3">Order No.</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {latestOrders.length > 0 ? (
                latestOrders.map((order) => (
                  <tr key={order._id} className="border-b last:border-none">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {order.orderNumber || order._id?.slice(-6)}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {order.shippingAddress?.fullName || "Customer"}
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      Rs.{" "}
                      {Number(
                        order.totalAmount || order.totalPrice || 0
                      ).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
                        {order.status || "Pending"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No orders found yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;