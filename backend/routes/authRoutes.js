import express from "express";
import { 
    adminLoginController, 
    adminLogoutController,
    startUserRegistrationController, 
    verifyRegistrationOTPController,
    userLoginController,
    userLogoutController
} from "../controllers/authController.js";
import { adminProtect, userProtect, OfficerProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/admin/login", adminLoginController);
router.post("/admin/logout", adminProtect, adminLogoutController);
router.post("/user/startRegistration", startUserRegistrationController);
router.post("/user/verifyRegisterOTP", verifyRegistrationOTPController);
router.post("/user/login", userLoginController);
router.post("/user/logout", userProtect, userLogoutController);


export default router;
