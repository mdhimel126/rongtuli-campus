import express from "express";

import { createClub,getAllClubs,getClubById,updateClub,deleteClub } from "../controllers/clubController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router=express.Router();

router.post("/",authMiddleware,authorizeRoles("superAdmin"),createClub);
router.get("/",getAllClubs);
router.get("/:id",getClubById);
router.put("/:id",authMiddleware,authorizeRoles("superAdmin"),updateClub);
router.delete("/:id",authMiddleware,authorizeRoles("superAdmin"),deleteClub);

export default router;