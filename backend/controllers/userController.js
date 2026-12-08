
import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const userLogin = async (req, res) => {
    try {

        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        // Check whether email and password are provided
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
        return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
             });
        }

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Verify password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check whether the user is an admin
        if (user.role !== "admin") {
        return res.status(403).json({
        success: false,
        message: "Access denied. Admins only.",
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
        return res.status(500).json({
        success: false,
        message: "Server authentication configuration error",
            });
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

        // Send successful response
        return res.status(200).json({
            success: true,
            message: "User login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });

    } 
    
    catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
        success: false,
        message: "An internal server error occurred",
        });
        }
};
