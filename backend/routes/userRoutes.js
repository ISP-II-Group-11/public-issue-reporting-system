
import express from "express";

import {
    protectUser,
    protectAdmin
} from "../middleware/authMiddleware.js";

import {
    getUserProfile
} from "../controllers/userController.js";

const router = express.Router();

// Admin Profile Route
router.get(
    "/profile",
    protectUser,
    protectAdmin,
    getUserProfile
);

export default router;
