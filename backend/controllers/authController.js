import { loginAdmin } from "../services/authService.js";

export const adminLogin = async (req, res) => {
    try {
        const data = await loginAdmin(req.body);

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