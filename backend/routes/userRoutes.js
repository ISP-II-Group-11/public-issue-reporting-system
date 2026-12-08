
import express from "express";
import { userLogin } from "../controllers/userController.js";
import { protectUser, protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// User Login Route
router.post("/login", userLogin);

// Protected User Route
router.get("/profile", protectUser, protectAdmin, (req, res) => {
    res.status(200).json({
        success: true,
        message: "User profile accessed successfully",
        user: req.user,
    });
});

export default router;
