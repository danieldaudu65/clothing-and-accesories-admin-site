import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import ModalWrapper from "./ModalWrapper";
import OrderModal from "./OrderModal";
import type { Order } from "./OrderModal"; 

import { apiRequest } from "../utils/apiRequest";

const Pending: React.FC = () => {
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const openOrderModal = (order: Order) => setSelectedOrder(order);
  const closeModal = () => setSelectedOrder(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const { success, data } = await apiRequest("/admin_order/get-all-orders", { method: "GET" });
      if (success && data.orders) {
        setAllOrders(data.orders); // must include all fields required by Order type
      }
      setLoading(false);
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-2xl p-2 px-4">
        <h2 className="text-lg lg:text-2xl font-bold text-gray-800 mb-6">All Orders</h2>

        {allOrders.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No orders available</p>
        ) : (
          <>
            <div className="grid grid-cols-6 font-semibold text-gray-700 border-b pb-3 mb-3">
              <p className="text-xs lg:text-lg">Name</p>
              <p className="text-xs lg:text-lg">Order ID</p>
              <p className="text-xs lg:text-lg">Product</p>
              <p className="text-xs lg:text-lg">Qty</p>
              <p className="text-xs lg:text-lg">Total Price</p>
              <p className="text-xs lg:text-lg">Status</p>
            </div>

            <ul className="space-y-3">
              {allOrders.map((order, idx) => {
                const productNames = order.items.map((i) => i.productId.name).join(", ");
                const quantities = order.items.map((i) => i.quantity).join(", ");

                return (
                  <li
                    key={idx}
                    className="grid grid-cols-6 cursor-pointer bg-gray-50 hover:bg-gray-100 border border-gray-300 rounded-xl p-3 text-gray-700"
                    onClick={() => openOrderModal(order)}
                  >
                    <p className="text-xs lg:text-lg">{order.user.fullName}</p>
                    <p className="truncate text-xs lg:text-lg">{order._id}</p>
                    <p className="text-xs lg:text-lg">{productNames}</p>
                    <p className="text-xs lg:text-lg">{quantities}</p>
                    <p className="text-xs lg:text-lg">₦{order.totalAmount}</p>
                    <p className={`text-xs lg:text-lg font-semibold ${order.orderStatus === "processing" ? "text-yellow-600" :
                        order.orderStatus === "completed" ? "text-green-600" : "text-gray-500"
                      }`}>
                      {order.orderStatus}
                    </p>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      {selectedOrder && (
        <ModalWrapper isOpen={!!selectedOrder} onClose={closeModal}>
        <OrderModal
          order={selectedOrder}
          isOpen={!!selectedOrder}
          onClose={closeModal}
          onUpdate={(updatedOrder) => setAllOrders(prev =>
            prev.map(o => o._id === updatedOrder._id ? updatedOrder : o)
          )}
          onDelete={(orderId) => setAllOrders(prev => prev.filter(o => o._id !== orderId))}
        />
        </ModalWrapper>
      )}
    </div>
  );
};

export default Pending;
