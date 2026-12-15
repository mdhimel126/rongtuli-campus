import express from "express";

import { sendJoinRequest,getClubMembershipRequests,updateMembershipStatus,getMyMemberships,getClubMembers } from "../controllers/membershipController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router=express.Router();

router.post("/join",authMiddleware,authorizeRoles("student"),sendJoinRequest);
router.get("/club/:clubId/requests",authMiddleware,authorizeRoles("clubAdmin"),getClubMembershipRequests);
router.put("/:membershipId/status",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),updateMembershipStatus);
router.get("/my-memberships",authMiddleware,authorizeRoles("student"),getMyMemberships);
router.get("/club/:clubId/members",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),getClubMembers);

export default router;