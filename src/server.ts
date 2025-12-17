import express from "express";
import calculateRoutes from "./routes/calculateRoutes.js";
import idRoutes from "./routes/idRoutes.js";
import ordersRoutes from "./routes/ordersRoutes.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";

const app = express();
app.use(express.json());


app.use("/api", calculateRoutes);
app.use("/api", idRoutes);
app.use("/api", ordersRoutes);
app.use("/api", inventoryRoutes);


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
