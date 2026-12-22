import Admin from "../models/admin.js";
import Officer from "../models/officer.js";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PHONE_REGEX = /^(\+94|0)[0-9]{9}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,64}$/;

export const createAdmin = async ({ 
    name, 
    email, 
    phoneNumber, 
    password
}) => {
    if (typeof name !== "string" || !name.trim()) {
        throw new Error("Name is required");
    }
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
        throw new Error("Phone Number is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }

    name = name.trim();
    email = email.toLowerCase().trim();
    phoneNumber = phoneNumber.trim();
    
    if (!EMAIL_REGEX.test(email)) {
        throw new Error(
            "Enter valid email"
        );
    }
    if (!PHONE_REGEX.test(phoneNumber)) {
        throw new Error(
            "Enter valid phone number"
        );
    }
    if (!PASSWORD_REGEX.test(password)) {
        throw new Error(
            "Password must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, and one number"
        );
    }

    const [existingAdmin, existingOfficer, existingUser] = await Promise.all([
        Admin.findOne({ email }),
        Officer.findOne({ email }),
        User.findOne({ email }),
    ]);

    if (existingAdmin || existingOfficer || existingUser) {
        throw new Error("Email is already in use");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
        name,
        email,
        phoneNumber,
        password: hashedPassword,
    });

    return {
        message: "Account created Successfully",
        admin,
    }
};