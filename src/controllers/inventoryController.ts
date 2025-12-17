import type { Request, Response } from "express";

export type ProductInfo = [string, number, number];
export type Inventory = { [productName: string]: number };

export let inventory: Inventory = { "Books": 10, "Magazine": 5 };

export function updateStock(req: Request, res: Response): void {
    const productInfo: ProductInfo = req.body.productInfo;
    if (!Array.isArray(productInfo) || productInfo.length !== 3) {
        res.status(400).send("Invalid productInfo");
        return;
    }
    const [name, _price, quantityChange] = productInfo;
    if (inventory[name]) {
        inventory[name] += quantityChange;
    } else {
        inventory[name] = quantityChange;
    }
    res.json(inventory);
}
