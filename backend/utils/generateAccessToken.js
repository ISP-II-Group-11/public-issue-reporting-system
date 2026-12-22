import jwt from "jsonwebtoken";

export const generateAdminAccessToken = (admin) => {
    if (!admin || !admin._id) {
        throw new Error("Invalid admin data for Generate Access Token");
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

export const generateUserAccessToken = (user) => {
    if (!user || !user._id) {
        throw new Error("Invalid user data for Generate Access Token");
    }

    if (!process.env.USER_ACCESS_TOKEN_SECRET) {
        throw new Error("USER_ACCESS_TOKEN_SECRET is not defined");
    }

    return jwt.sign(
        {
            userId: user._id,
            role: user.role,
        },
        process.env.USER_ACCESS_TOKEN_SECRET,
        { expiresIn: "30m" },
    );
};

export const generateOfficerAccessToken = (officer) => {
    if (!officer || !officer._id) {
        throw new Error("Invalid officer data for Generate Access Token");
    }

    if (!process.env.OFFICER_ACCESS_TOKEN_SECRET) {
        throw new Error("OFFICER_ACCESS_TOKEN_SECRET is not defined");
    }

    return jwt.sign(
        {
            officerId: officer._id,
            role: officer.role,
        },
        process.env.OFFICER_ACCESS_TOKEN_SECRET,
        { expiresIn: "30m" },
    );
};