
import User from "../models/user.js";

// Get User Profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "User profile accessed successfully",
            user,
        });

    } catch (error) {
        console.error("Get User Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "An internal server error occurred",
        });
    }
};
