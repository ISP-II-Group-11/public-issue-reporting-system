import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Admin from "../models/admin.js";
import bcrypt from "bcryptjs";

// Load environment variables from project root
dotenv.config();

const createAdmin = async () => {
    try {
        // Check required environment variables
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PHONE, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin email or password is missing in .env");
        }

        // Connect to MongoDB
        await connectDB();

        // Check whether admin already exists
        const existingAdmin = await Admin.findOne({
            email: ADMIN_EMAIL,
        });

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        // Create admin account
        await Admin.create({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            phoneNumber: ADMIN_PHONE,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
