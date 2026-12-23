import express from "express";

import {
    createAdminController,
    createOfficerController
} from "../controllers/adminController.js";

import {
    adminProtect, mainAdminProtect
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/createAdmin", adminProtect,  mainAdminProtect, createAdminController);
router.post("/createOfficer", adminProtect, createOfficerController);

export default router;