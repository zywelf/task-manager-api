import { Router } from "express";
import {
    getTasks,
    createTasks,
    updateTask,
    deleteTask,
} from "../controllers/taskController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getTasks);
router.post("/", createTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
