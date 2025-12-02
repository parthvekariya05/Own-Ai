import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { getAllUsers, getUserDetails } from "../controllers/userController.js";

const router = express.Router();


router.get("/", verifyToken, getAllUsers);


router.get("/:id", verifyToken, getUserDetails);

export default router;
