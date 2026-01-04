import { Router } from "express";
import { vehiclesController } from "./vehicles.controller";
import auth from "../middleware/auth";

const router = Router();

router.post("/", auth("admin"), vehiclesController.add_new_vehicles);
router.get("/", vehiclesController.get_vehicles);
router.get("/:vehicleId", vehiclesController.get_vehicles_by_id);
router.put(
    "/:vehicleId",
    auth("admin"),
    vehiclesController.update_vehicle_by_id
);
router.delete(
    "/:vehicleId",
    auth("admin"),
    vehiclesController.delete_vehicle_by_id
);

export const vehiclesRouter = router;
