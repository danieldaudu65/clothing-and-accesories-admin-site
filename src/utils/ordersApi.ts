// utils/ordersApi.ts
import { apiRequest } from "./apiRequest";

export const getAllOrders = async () => {
    return apiRequest("/orders/get-all-orders");
};

export const getUserOrder = async () => {
    return apiRequest("/orders/get-one-order", { token: localStorage.getItem("auth-token") });
};

export const createOrder = async (orderItems: any[]) => {
    return apiRequest("/orders/create-order", {
        method: "POST",
        body: { orderItems },
        token: localStorage.getItem("auth-token"),
    });
};

export const updateOrderStatus = async () => {
    return apiRequest("/orders/update-order", {
        method: "PUT",
        token: localStorage.getItem("auth-token"),
    });
};

export const deleteOrder = async (orderId: string) => {
    return apiRequest("/orders/delete-order", {
        method: "DELETE",
        body: { orderId },
        token: localStorage.getItem("auth-token"),
    });
};

export const getTotalSales = async () => {
    return apiRequest("/orders/get-total-sale");
};

export const getTotalOrderCount = async () => {
    return apiRequest("/orders/get-total-order-count");
};