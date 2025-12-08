import { Request, Response } from "express";
import { authService } from "./auth.service";

const signup = async (req: Request, res: Response) => {
    try {
        const result = await authService.signup(req.body);
        if (result.rowCount !== 1) {
            res.status(500).json({
                success: false,
                message: "Something wrong",
            });
        }
        delete result.rows[0].password;

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const signin = async (req: Request, res: Response) => {
    try {
        const result = await authService.signin(req.body);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const authController = { signin, signup };
