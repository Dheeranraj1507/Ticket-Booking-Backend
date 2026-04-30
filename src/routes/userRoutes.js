import express from "express";
import {registerUser,loginUser,getUserProfile,updateUserProfile,logoutUser} from "../controllers/userController.js" 
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/logout",logoutUser);

router.get("/profile",protect,getUserProfile);
router.patch("/profile",protect,updateUserProfile);

export default router;