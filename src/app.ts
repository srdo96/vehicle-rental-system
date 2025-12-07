import express, { Request, Response } from "express";
import initDB from "./config/db";

const app = express();
app.use(express.json());
initDB();

app.get("/", (_req: Request, res: Response) => {
    res.send("Welcome to the Vehicle Rental System");
});

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found!",
        path: req.path,
    });
});
export default app;
