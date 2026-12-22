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

export const generateUserRefreshToken = (user) => {
    return jwt.sign(
        {
            userId: user._id,
        },
        process.env.USER_REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" },
    );
};

export const generateOfficerRefreshToken = (Officer) => {
    return jwt.sign(
        {
            OfficerId: Officer._id,
        },
        process.env.OFFICER_REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" },
    );
};