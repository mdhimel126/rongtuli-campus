import express from "express";

import { createClub,getAllClubs,getClubById } from "../controllers/clubController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorixeRoles from "../middleware/roleMiddleware.js";

const router=express.Router();

router.post("/",authMiddleware,authorixeRoles("superAdmin"),createClub);
router.get("/",getAllClubs);
router.get("/:id",getClubById);

export default router;