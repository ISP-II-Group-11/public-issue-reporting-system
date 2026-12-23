import express from "express";

import {
    createAdminController
} from "../controllers/adminController.js";

import {
    adminProtect, mainAdminProtect
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/createAdmin", adminProtect,  mainAdminProtect, createAdminController);

export default router;