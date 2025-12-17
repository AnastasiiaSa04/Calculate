import type { Request, Response } from "express";

export function calculateTotal(req: Request, res: Response): void {
    const { price, quantity, discount } = req.body;
    if (typeof price !== "number" || typeof quantity !== "number") {
        res.status(400).send("Price and quantity must be numbers");
        return;
    }
    const total = price * quantity * (1 - (discount ?? 0));
    res.json({ total });
}
