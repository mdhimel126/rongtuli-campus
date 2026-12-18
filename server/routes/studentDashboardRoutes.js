import express from "express";
import { getStudentDashboard } from "../controllers/studentDashboardController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router=express.Router();

router.get("/",authMiddleware,authorizeRoles("student"),getStudentDashboard);

export default router;