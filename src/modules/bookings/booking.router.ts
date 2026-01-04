import { Router } from "express";
import auth from "../middleware/auth";
import { bookingController } from "./booking.controller";

const router = Router();

router.post("/", auth("admin", "customer"), bookingController.create_booking);
router.get("/", auth("admin", "customer"), bookingController.get_all_booking);
router.put(
    "/:bookingId",
    auth("admin", "customer"),
    bookingController.update_booking_by_id
);

export const bookingRouter = router;
