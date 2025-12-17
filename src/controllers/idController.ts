import type { Request, Response } from "express";

export function displayId(req: Request, res: Response): void {
    const { id } = req.body;
    if (typeof id === "string") {
        res.json({ result: id.toUpperCase() });
    } else if (typeof id === "number") {
        res.json({ result: id * 10 });
    } else {
        res.status(400).send("ID must be string or number");
    }
}
