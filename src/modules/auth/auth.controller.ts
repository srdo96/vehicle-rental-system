import { Request, Response } from "express";
import { authService } from "./auth.service";

const signup = async (req: Request, res: Response) => {
    console.log("Signup....");
    try {
        const result = await authService.signup(req.body);
        if (result.rowCount !== 1) {
            res.status(500).json({
                success: false,
                message: "Something wrong",
                data: result,
            });
        }
        res.status(201).json({
            success: true,
            message: "Signup successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const signin = (req: Request, res: Response) => {};

export const authController = { signin, signup };
