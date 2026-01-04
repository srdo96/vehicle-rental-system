import { Request, Response } from "express";
import { bookingService } from "./booking.service";

const create_booking = async (req: Request, res: Response) => {
    try {
        const result = await bookingService.create_booking(req.body);

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: result,
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            data: null,
        });
    }
};

const get_all_booking = async (req: Request, res: Response) => {
    try {
        const result = await bookingService.get_all_booking(req.user);
        res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            data: null,
        });
    }
};

const update_booking_by_id = async (req: Request, res: Response) => {
    try {
        const result = await bookingService.update_booking_by_id(
            req.params.bookingId as string,
            req.body,
            req.user
        );
        if (result?.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "Booking not found",
                data: null,
            });
        } else {
            res.status(200).json({
                success: true,
                message:
                    req.user?.role === "customer"
                        ? "Booking cancelled successfully"
                        : "Booking marked as returned. Vehicle is now available",
            });
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            data: null,
        });
    }
};

export const bookingController = {
    create_booking,
    get_all_booking,
    update_booking_by_id,
};
