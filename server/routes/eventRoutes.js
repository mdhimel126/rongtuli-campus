import express from "express";
import { createEvent,getAllEvents,getEventById,updateEvent, deleteEvent,registerForEvent, getMyEventRegistrations,cancelEventRegistration, getEventParticipants } from "../controllers/eventController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router=express.Router();

router.post("/",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),createEvent);
router.get("/",getAllEvents);
router.post("/register",authMiddleware,authorizeRoles("student"),registerForEvent);
router.get("/my-registrations",authMiddleware,authorizeRoles("student"),getMyEventRegistrations);
router.put("/registrations/:registrationId/cancel",authMiddleware,authorizeRoles("student"),cancelEventRegistration);
router.get("/:id",getEventById);
router.put("/:id",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),updateEvent);
router.delete("/:id",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),deleteEvent);
router.get("/:eventId/participants",authMiddleware,authorizeRoles("clubAdmin","superAdmin"),getEventParticipants);



export default router;