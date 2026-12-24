import { 
    createAdmin,
    createOfficer 
} from "../services/adminService.js";

export const createAdminController = async (req, res) => {
    try {
        const result = await createAdmin(req.body);

        res.status(201).json({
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

export const createOfficerController = async (req, res) => {
    try {
        const result = await createOfficer(req.body);

        res.status(201).json({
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