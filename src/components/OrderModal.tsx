import React, { useState } from "react";
import { apiRequest } from "../utils/apiRequest";

interface Address {
  firstName: string;
  lastName: string;
  email: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

interface SelectedOptions {
  size: string;
  color: string;
}

interface OrderItem {
  productId: { name: string };
  quantity: number;
  price: number;
  selectedOptions: SelectedOptions;
}

export interface Order {
  _id: string;
  user: { fullName: string };
  address: Address;
  items: OrderItem[];
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  paymentReference: string;
}

interface OrderModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updatedOrder: Order) => void;
  onDelete: (orderId: string) => void;
}

const OrderModal: React.FC<OrderModalProps> = ({
  order,
  isOpen,
  onClose,
  onUpdate,
  onDelete,
}) => {
  const [status, setStatus] = useState(order.orderStatus);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("auth-token");
      const res = await apiRequest("/admin_order/update-order", {
        method: "PUT",
        body: { orderId: order._id, status },
        token,
      });
      if (res.success) {
        onUpdate({ ...order, orderStatus: status });
        onClose();
      } else {
        console.error("Failed to update order");
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    setLoading(true);
    try {
      const token = localStorage.getItem("auth-token");
      const res = await apiRequest("/admin_order/delete-order", {
        method: "DELETE",
        body: { orderId: order._id },
        token,
      });
      if (res.success) {
        onDelete(order._id);
        onClose();
      } else {
        console.error("Failed to delete order");
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className=" inset-0 z-50 flex items-center justify-center  p-2">
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-lg overflow-y-auto max-h-[90vh] relative">
        {/* Close Button */}
        <button
          className="absolute top-0 right-4 text-gray-600 hover:text-gray-800 text-xl font-bold"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="p-2 space-y-6">
          {/* Header */}
          <h2 className="lg:ext-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-4">Order Details</h2>

          {/* User & Address */}
          <div className="bg-gray-50 rounded-lg p-2 border border-gray-300  px-4 m- shadow-sm space-y-2">
            <h3 className="font-semibold text-sm  lg:text-lg text-gray-700">Customer Info</h3>
            <p className="text-sm  lg:text-lg " ><strong>Name:</strong> {order.user.fullName}</p>
            <p className="text-sm  lg:text-lg "><strong>Email:</strong> {order.address.email}</p>
            <p className="text-sm  lg:text-lg "><strong>Phone:</strong> {order.address.phone}</p>
            <p className="text-sm  lg:text-lg "><strong>Address:</strong> {order.address.street}, {order.address.city}, {order.address.state}, {order.address.zip}, {order.address.country}</p>
          </div>

          {/* Payment & Status */}
          <div className="bg-gray-50 rounded-lg p-2 border border-gray-300  px-4 m- shadow-sm space-y-2">
            <h3 className="font-semibold text-sm  lg:text-lg   text-gray-700">Payment & Status</h3>
            <p className="text-sm  lg:text-lg "><strong>Order ID:</strong> {order._id}</p>
            <p className="text-sm  lg:text-lg "><strong>Payment Status:</strong> {order.paymentStatus}</p>
            <p className="text-sm  lg:text-lg "><strong>Payment Ref:</strong> {order.paymentReference}</p>
            <p className="text-sm  lg:text-lg "><strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
          </div>

          {/* Items */}
          <div className="bg-gray-50 rounded-lg p-2 border border-gray-300  px-4 m- shadow-sm space-y-2">
            <h3 className="font-semibold text-lg text-gray-700 mb-2">Items</h3>
            <ul className="divide-y divide-gray-200">
              {order.items.map((item, idx) => (
                <li key={idx} className="py-2 flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.productId.name}</p>
                    <p className="text-sm text-gray-600">
                      Size: {item.selectedOptions.size}, Color: {item.selectedOptions.color}
                    </p>
                  </div>
                  <div className="text-right">
                    <p>Qty: {item.quantity}</p>
                    <p>₦{item.price}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="font-bold text-right mt-3">Total: ₦{order.totalAmount}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col md:flex-row gap-3 md:justify-between">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 w-full md:w-1/3"
            >
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <div className="flex my-6 gap-2">

              <button
                disabled={loading}
                onClick={handleUpdate}
                className=" border border-blue-600 text-black text-sm px-4 py-2 rounded hover:bg-blue-700 transition-colors w-full md:w-1/3"
              >
                {loading ? "Updating..." : "Update Status"}
              </button>

              <button
                disabled={loading}
                onClick={handleDelete}
                className="border border-red-600 text-black text-sm px-4 py-2 rounded hover:bg-red-700 transition-colors w-full md:w-1/3"
              >
                {loading ? "Deleting..." : "Delete Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
