import express from "express";

import {
    createAdminController
} from "../controllers/adminController.js";

const router = express.Router();

router.post("/createAdmin", createAdminController);

export default router;