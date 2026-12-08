
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/user.js";

// Load environment variables from project root
dotenv.config({ path: "../.env" });

const seedAdmin = async () => {
    try {
        // Check required environment variables
        const { ADMIN_NAME,ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin email or password is missing in .env");
        }

        // Connect to MongoDB
        await connectDB();

        // Check whether admin already exists
        const existingAdmin = await User.findOne({
            email: ADMIN_EMAIL,
        });

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        // Create admin account
        await User.create({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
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

seedAdmin();
