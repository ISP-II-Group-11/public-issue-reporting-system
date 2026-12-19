import User from "../models/user.js";
import Admin from "../models/admin.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { generateAdminAccessToken } from "../utils/generateAdminAccessToken.js";
import { generateAdminRefreshToken } from "../utils/generateAdminRefreshToken.js";

export const loginAdmin = async ({ email, password }) => {
    email = email.toLowerCase().trim();

    const admin = await Admin.findOne({ email });

    if (!admin) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const adminAcessToken = generateAdminAccessToken(admin);
    const adminRefreshToken = generateAdminRefreshToken(admin);

    admin.refreshToken = adminRefreshToken;

    await admin.save();

    return {
        adminAcessToken,
        adminRefreshToken,
        admin: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
        },
    };

};

export const loginUser = async (email, password) => {

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Check admin role
    if (user.role !== "admin") {
        const error = new Error("Access denied. Admins only.");
        error.statusCode = 403;
        throw error;
    }

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
        const error = new Error("Server authentication configuration error");
        error.statusCode = 500;
        throw error;
    }

    // Generate JWT token
    const token = jwt.sign(
        {
            id: user._id,
            role: user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    // Return login data
    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};
