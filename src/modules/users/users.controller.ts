import { Request, Response } from "express";
import { users_services } from "./users.service";

const get_all_users = async (req: Request, res: Response) => {
    try {
        const result = await users_services.get_all_users();
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: result.rows,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const update_user_by_id = async (req: Request, res: Response) => {
    const user_id = req.params.userId;
    try {
        const result = await users_services.update_user_by_id(
            req.body,
            user_id as string
        );

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
                data: null,
            });
        } else {
            delete result.rows[0].password;
            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: result.rows[0],
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const delete_user_by_id = async (req: Request, res: Response) => {
    try {
        const result = await users_services.delete_user_by_id(
            req.params.userId as string
        );
        if (result.rowCount === 0) {
            res.status(404).json({ success: false, message: "User not found" });
        } else {
            res.status(200).json({
                success: true,
                message: "User deleted successfully",
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const users_controller = {
    get_all_users,
    update_user_by_id,
    delete_user_by_id,
};
