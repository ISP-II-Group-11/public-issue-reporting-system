import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Admin from "../models/admin.js";
import bcrypt from "bcryptjs";

// Load environment variables from project root
dotenv.config();

const createMainAdmin = async () => {
    try {
        // Check required environment variables
        const { MAIN_ADMIN_NAME, MAIN_ADMIN_EMAIL, MAIN_ADMIN_PHONE, MAIN_ADMIN_PASSWORD } = process.env;

        if (!MAIN_ADMIN_NAME || !MAIN_ADMIN_EMAIL || !MAIN_ADMIN_PHONE || !MAIN_ADMIN_PASSWORD) {
            throw new Error("Admin credentials is missing in .env");
        }

        // Connect to MongoDB
        await connectDB();

        // Check whether admin already exists
        const existingAdmin = await Admin.findOne({
            email: MAIN_ADMIN_EMAIL,
        });

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.MAIN_ADMIN_PASSWORD,
            10
        );

        // Create admin account
        await Admin.create({
            name: MAIN_ADMIN_NAME,
            email: MAIN_ADMIN_EMAIL,
            phoneNumber: MAIN_ADMIN_PHONE,
            password: hashedPassword,
            role: "mainAdmin",
        });

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createMainAdmin();
