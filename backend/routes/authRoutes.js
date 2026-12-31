import express from "express";
import { 
    adminLoginController, 
    adminLogoutController,
    sendAdminResetOTPController,
    verifyAdminResetOTPController,
    resetAdminPasswordController,
    
    startUserRegistrationController, 
    verifyUserRegistrationOTPController,
    resendUserRegistrationOTPController,
    userLoginController,
    userLogoutController,
    sendUserResetOTPController,
    verifyUserResetOTPController,
    resetUserPasswordController,

    officerLoginController,
    officerLogoutController,
    sendOfficerResetOTPController,
    verifyOfficerResetOTPController,
    resetOfficerPasswordController,
} from "../controllers/authController.js";
import { adminProtect, userProtect, OfficerProtect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/admin/login", adminLoginController);
router.post("/admin/logout", adminProtect, adminLogoutController);
router.post("/admin/sendResetOTP", sendAdminResetOTPController);
router.post("/admin/verifyResetOTP", verifyAdminResetOTPController);
router.post("/admin/resendResetOTP", sendAdminResetOTPController);
router.post("/admin/resetPassword", resetAdminPasswordController);

router.post("/user/startRegistration", startUserRegistrationController);
router.post("/user/verifyRegisterOTP", verifyUserRegistrationOTPController);
router.post("/user/resendRegisterOTP", resendUserRegistrationOTPController);
router.post("/user/login", userLoginController);
router.post("/user/logout", userProtect, userLogoutController);
router.post("/user/sendResetOTP", sendUserResetOTPController);
router.post("/user/verifyResetOTP", verifyUserResetOTPController);
router.post("/user/resendResetOTP", sendUserResetOTPController);
router.post("/user/resetPassword", resetUserPasswordController);

router.post("/officer/login", officerLoginController);
router.post("/officer/logout", OfficerProtect, officerLogoutController);
router.post("/officer/sendResetOTP", sendOfficerResetOTPController);
router.post("/officer/verifyResetOTP", verifyOfficerResetOTPController);
router.post("/officer/resendResetOTP", sendOfficerResetOTPController);
router.post("/officer/resetPassword", resetOfficerPasswordController);

export default router;
