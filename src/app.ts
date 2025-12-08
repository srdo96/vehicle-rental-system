import express, { Request, Response } from "express";
import initDB from "./config/db";
import { authRouter } from "./modules/auth/auth.routers";
import { vehiclesController } from "./modules/vehicles/vehicles.controller";
import { vehiclesRouter } from "./modules/vehicles/vehicles.routers";

const app = express();
app.use(express.json());
initDB();

app.get("/", (_req: Request, res: Response) => {
    res.send("Welcome to the Vehicle Rental System");
});

app.use("/api/v1/auth/", authRouter);
app.use("/api/v1/vehicles/", vehiclesRouter);

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found!",
        path: req.path,
    });
});
export default app;
