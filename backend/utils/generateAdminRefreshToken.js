import jwt from "jsonwebtoken";

export const generateAdminRefreshToken = (admin) => {
    return jwt.sign(
        {
            adminId: admin._id,
        },
        process.env.ADMIN_REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" },
    );
};