import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle,
  Clock,
  PackageCheck,
  Truck,
  Trash2,
  XCircle,
} from "lucide-react";

import {
  deleteOrder,
  getOrders,
  updateOrderStatus,
} from "../../services/orderService";

import { formatPrice } from "../../utils/formatPrice";

const normalizeArray = (res, key) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.[key])) return res[key];
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.data?.[key])) return res.data[key];
  if (Array.isArray(res?.items)) return res.items;
  if (Array.isArray(res?.result)) return res.result;
  return [];
};

const ORDER_STATUSES = [
  "All",
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const getOrderAmount = (order) => {
  return (
    order.totalPrice ||
    order.totalAmount ||
    order.grandTotal ||
    order.total ||
    order.amount ||
    0
  );
};

const getCustomerName = (order) => {
  return (
    order.user?.name ||
    order.customerName ||
    order.shippingAddress?.fullName ||
    order.shippingAddress?.name ||
    order.fullName ||
    "Customer"
  );
};

const getCustomerPhone = (order) => {
  return (
    order.shippingAddress?.phone ||
    order.phone ||
    order.customerPhone ||
    "-"
  );
};

const getOrderItemsCount = (order) => {
  const items = order.orderItems || order.items || order.cartItems || [];

  return items.reduce(
    (total, item) => total + Number(item.quantity || item.qty || 1),
    0
  );
};

const getStatusBadgeClass = (status) => {
  switch (status) {
    case "Pending":
      return "bg-slate-100 text-slate-700";
    case "Confirmed":
      return "bg-green-100 text-green-700";
    case "Processing":
      return "bg-yellow-100 text-yellow-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Delivered":
      return "bg-purple-100 text-purple-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

const getNextAction = (status = "Pending") => {
  switch (status) {
    case "Pending":
      return {
        label: "Confirm",
        nextStatus: "Confirmed",
        className: "bg-green-500 hover:bg-green-600 text-white",
        icon: CheckCircle,
      };

    case "Confirmed":
      return {
        label: "Process",
        nextStatus: "Processing",
        className: "bg-yellow-500 hover:bg-yellow-600 text-white",
        icon: PackageCheck,
      };

    case "Processing":
      return {
        label: "Ship",
        nextStatus: "Shipped",
        className: "bg-blue-500 hover:bg-blue-600 text-white",
        icon: Truck,
      };

    case "Shipped":
      return {
        label: "Deliver",
        nextStatus: "Delivered",
        className: "bg-purple-500 hover:bg-purple-600 text-white",
        icon: CheckCircle,
      };

    default:
      return null;
  }
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [activeStatus, setActiveStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);

      const res = await getOrders();
      const data = normalizeArray(res, "orders");

      setOrders(data);
    } catch (error) {
      console.error("LOAD ORDERS ERROR:", error);
      alert(error.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const stats = useMemo(() => {
    return ORDER_STATUSES.reduce((acc, status) => {
      if (status === "All") {
        acc[status] = orders.length;
      } else {
        acc[status] = orders.filter(
          (order) => (order.status || "Pending") === status
        ).length;
      }

      return acc;
    }, {});
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (activeStatus === "All") return orders;

    return orders.filter(
      (order) => (order.status || "Pending") === activeStatus
    );
  }, [orders, activeStatus]);

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);

      await updateOrderStatus(id, status);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status } : order
        )
      );
    } catch (error) {
      console.error("ORDER STATUS UPDATE ERROR:", error);
      alert(error.message || "Failed to update order status");
    } finally {
      setUpdatingId("");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this order?");

    if (!confirmDelete) return;

    try {
      await deleteOrder(id);

      setOrders((prev) => prev.filter((order) => order._id !== id));
    } catch (error) {
      console.error("DELETE ORDER ERROR:", error);
      alert(error.message || "Failed to delete order");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Orders</h2>
        <p className="mt-1 text-slate-500">
          Manage customer orders, confirm orders, and update delivery status.
        </p>
      </div>

      {/* Status Tabs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {ORDER_STATUSES.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setActiveStatus(status)}
            className={`rounded-2xl border px-4 py-4 text-left transition ${
              activeStatus === status
                ? "border-pink-500 bg-pink-500 text-white shadow-lg shadow-pink-100"
                : "border-pink-100 bg-white text-slate-700 hover:bg-pink-50"
            }`}
          >
            <p className="text-sm font-semibold">{status}</p>
            <p className="mt-1 text-2xl font-bold">{stats[status] || 0}</p>
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
        <div className="border-b border-pink-100 bg-white px-6 py-5">
          <h3 className="text-xl font-bold text-slate-900">
            {activeStatus === "All" ? "All Orders" : `${activeStatus} Orders`}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredOrders.length} order(s)
          </p>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            No {activeStatus !== "All" ? activeStatus.toLowerCase() : ""} orders
            found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="bg-pink-50 text-slate-700">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Items</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => {
                  const status = order.status || "Pending";
                  const nextAction = getNextAction(status);
                  const NextIcon = nextAction?.icon || Clock;

                  return (
                    <tr
                      key={order._id}
                      className="border-t border-pink-50 hover:bg-pink-50/40"
                    >
                      <td className="px-5 py-4">
                        <p className="font-bold text-slate-900">
                          #{order._id?.slice(-6)}
                        </p>
                        <p className="text-xs text-slate-400">
                          {order._id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {getCustomerName(order)}
                        </p>
                        <p className="text-xs text-slate-500">
                          {order.shippingAddress?.city || order.city || "-"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {getCustomerPhone(order)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {getOrderItemsCount(order)}
                      </td>

                      <td className="px-5 py-4 font-bold text-slate-900">
                        {formatPrice(getOrderAmount(order))}
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={status}
                          disabled={updatingId === order._id}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className={`rounded-full px-3 py-2 text-xs font-semibold outline-none disabled:opacity-60 ${getStatusBadgeClass(
                            status
                          )}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          {nextAction && (
                            <button
                              type="button"
                              disabled={updatingId === order._id}
                              onClick={() =>
                                handleStatusChange(
                                  order._id,
                                  nextAction.nextStatus
                                )
                              }
                              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-60 ${nextAction.className}`}
                            >
                              <NextIcon size={16} />
                              {updatingId === order._id
                                ? "Updating..."
                                : nextAction.label}
                            </button>
                          )}

                          {status !== "Cancelled" &&
                            status !== "Delivered" && (
                              <button
                                type="button"
                                disabled={updatingId === order._id}
                                onClick={() =>
                                  handleStatusChange(order._id, "Cancelled")
                                }
                                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-60"
                              >
                                <XCircle size={16} />
                                Cancel
                              </button>
                            )}

                          <button
                            type="button"
                            onClick={() => handleDelete(order._id)}
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;