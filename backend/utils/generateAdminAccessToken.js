import jwt from "jsonwebtoken";

export const generateAdminAccessToken = (admin) => {
    if (!admin || !admin._id) {
        throw new Error("Invalid user data for Generate Access Token");
    }

    if (!process.env.ADMIN_ACCESS_TOKEN_SECRET) {
        throw new Error("ADMIN_ACCESS_TOKEN_SECRET is not defined");
    }

    return jwt.sign(
        {
            adminId: admin._id,
            role: admin.role,
        },
        process.env.ADMIN_ACCESS_TOKEN_SECRET,
        { expiresIn: "30m" },
    );
};