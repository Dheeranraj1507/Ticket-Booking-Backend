import express from "express";
import {createEvent,getAllEvents,getEventById,updateEvent,deleteEvent} from "../controllers/eventController.js"
import {protect,adminOnly} from "../middlewares/authMiddleware.js"

const router = express.Router();

router.get("/getAllEvents",getAllEvents);
router.get("/:id",getEventById);

router.post("/create",protect,adminOnly,createEvent);
router.patch("/update/:id",protect,adminOnly,updateEvent);
router.delete("/delete/:id",protect,adminOnly,deleteEvent);

export default router;