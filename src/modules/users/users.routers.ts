import { Router } from "express";
import auth from "../middleware/auth";
import { users_controller } from "./users.controller";

const router = Router();

router.get("/", auth("admin"), users_controller.get_all_users);
router.put(
    "/:userId",
    auth("admin", "customer"),
    users_controller.update_user_by_id
);
router.delete("/:userId", auth("admin"), users_controller.delete_user_by_id);

export const usersRoute = router;
