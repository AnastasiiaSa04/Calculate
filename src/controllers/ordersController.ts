import type { Request, Response } from "express";

export type OrderStatus = "pending" | "shipped" | "delivered";

export type Order = {
    orderId: string;
    amount: number;
    status: OrderStatus;
};

export const orders: Order[] = [
    { orderId: "A1", amount: 130, status: "pending" },
    { orderId: "B2", amount: 250, status: "shipped" },
    { orderId: "C3", amount: 50, status: "pending" },
    { orderId: "D4", amount: 20, status: "delivered" }
];

interface StatusParams {
    status: OrderStatus;
}

export function filterOrdersByStatus(
    req: Request<StatusParams>,
    res: Response
): void {
    const { status } = req.params;

    const filtered = orders.filter(order => order.status === status);
    res.json(filtered);
}

