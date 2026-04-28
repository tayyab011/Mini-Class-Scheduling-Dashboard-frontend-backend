import express from "express";
import * as taskController from "../controllers/taskController.js";

const router = express.Router();

router.post("/slots", taskController.createTask);
router.get("/slots", taskController.getAllSlots);
router.get("/slots/available", taskController.getAvailableSlots);
router.get("/slots/:id", taskController.getTaskById);
router.patch("/slots/:id/book", taskController.updateTask);
router.delete("/slots/:id", taskController.deleteTask);

export default router;
