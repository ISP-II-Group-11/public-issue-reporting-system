import { 
    adminLogin, 
    adminLogout,
    sendAdminResetOTP,
    verifyAdminResetOTP,
    resetAdminPassword,

    startUserRegistration,
    verifyUserRegistrationOTP,
    resendUserRegistrationOTP,
    userLogin,
    userLogout,
    sendUserResetOTP,
    verifyUserResetOTP,
    resetUserPassword,

    officerLogin,
    officerLogout,
    sendOfficerResetOTP,
    verifyOfficerResetOTP,
    resetOfficerPassword,
} from "../services/authService.js";

//admin auth
export const adminLoginController = async (req, res) => {
    try {
        const data = await adminLogin(req.body);

        res.status(200).json({
            message: "admin logged successfully",
            data,
        });
    } catch (error) {
        res.status(401).json({
            message: error.message,
        });
    }
};

export const adminLogoutController = async (req, res) => {
    try {
        await adminLogout(req.admin.adminId);

        res.status(200).json({
            message: "Admin Logged out successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const sendAdminResetOTPController = async (req, res) => {
    try {
        const result = await sendAdminResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const verifyAdminResetOTPController = async (req, res) => {
    try {
        const result = await verifyAdminResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const resetAdminPasswordController = async (req, res) => {
    try {
        const result = await resetAdminPassword(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
//user auth
export const startUserRegistrationController = async (req, res) => {
    try {
        const result = await startUserRegistration(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const verifyUserRegistrationOTPController = async (req, res) => {
    try {
        const result = await verifyUserRegistrationOTP(req.body);

        res.status(201).json({
            success: true,
            message: result.message,
            data: result.data,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const resendUserRegistrationOTPController = async (req, res) => {
    try {
        const result = await resendUserRegistrationOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const userLoginController = async (req, res) => {
    try {
        const data = await userLogin(req.body);

        res.status(200).json({
            message: "User logged successfully",
            data,
        });
        
    } catch (error) {
        res.status(401).json({
            message: error.message,
        });
    }
};

export const userLogoutController = async (req, res) => {
    try {
        await userLogout(req.user.userId);

        res.status(200).json({
            message: "User Logged out successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const sendUserResetOTPController = async (req, res) => {
    try {
        const result = await sendUserResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const verifyUserResetOTPController = async (req, res) => {
    try {
        const result = await verifyUserResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const resetUserPasswordController = async (req, res) => {
    try {
        const result = await resetUserPassword(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

//officer auth
export const officerLoginController = async (req, res) => {
    try {
        const data = await officerLogin(req.body);

        res.status(200).json({
            message: "User logged successfully",
            data,
        });
        
    } catch (error) {
        res.status(401).json({
            message: error.message,
        });
    }
};

export const officerLogoutController = async (req, res) => {
    try {
        await officerLogout(req.officer.officerId);

        res.status(200).json({
            message: "User Logged out successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const sendOfficerResetOTPController = async (req, res) => {
    try {
        const result = await sendOfficerResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const verifyOfficerResetOTPController = async (req, res) => {
    try {
        const result = await verifyOfficerResetOTP(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

export const resetOfficerPasswordController = async (req, res) => {
    try {
        const result = await resetOfficerPassword(req.body);

        res.status(200).json({
            success: true,
            message: result.message,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};