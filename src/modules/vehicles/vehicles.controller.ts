import { Request, Response } from "express";
import { vehicles_service } from "./vehicles.service";

const add_new_vehicles = async (req: Request, res: Response) => {
    try {
        const result = await vehicles_service.add_new_vehicles(req.body);
        res.status(201).json({
            success: true,
            message: "Vehicle created successfully",
            data: result.rows,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

const get_vehicles = async (req: Request, res: Response) => {
    try {
        const result = await vehicles_service.get_vehicles();
        res.status(200).json({
            success: true,
            message: "Vehicles retrieved successfully",
            data: result.rows,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
const get_vehicles_by_id = async (req: Request, res: Response) => {
    try {
        const result = await vehicles_service.get_vehicles_by_id(
            req.params.vehicleId as string
        );
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "No vehicles Found",
                data: null,
            });
        } else {
            res.status(200).json({
                success: true,
                message: "Vehicles fetched successfully",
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

const update_vehicle_by_id = async (req: Request, res: Response) => {
    const vehicleId = req.params.vehicleId;

    try {
        const result = await vehicles_service.update_vehicle_by_id(
            { ...req.body },
            vehicleId as string
        );
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "No vehicles Found",
                data: null,
            });
        } else {
            res.status(200).json({
                success: true,
                message: "Vehicles fetched successfully",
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

const delete_vehicle_by_id = async (req: Request, res: Response) => {
    try {
        const result = await vehicles_service.delete_vehicle_by_id(
            req.params.vehicleId as string
        );
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "Vehicle not found",
            });
        } else {
            res.status(200).json({
                success: true,
                message: "Vehicle delete successfully",
            });
        }
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const vehiclesController = {
    add_new_vehicles,
    get_vehicles,
    get_vehicles_by_id,
    update_vehicle_by_id,
    delete_vehicle_by_id,
};
