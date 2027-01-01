import Admin from "../models/admin.js";
import Officer from "../models/officer.js";
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { sendAdminEmail, sendOfficerEmail } from "../utils/sendEmail.js";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PHONE_REGEX = /^(\+94|0)[0-9]{9}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,64}$/;

const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

export const createAdmin = async ({ 
    name, 
    email, 
    phoneNumber, 
    password
}= {}) => {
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

    let admin;
    try {
        admin = await Admin.create({
            name,
            email,
            phoneNumber,
            password: hashedPassword,
        });
    } catch (error) {
        if (error.code === 11000) {
            throw new Error("Email is already in use");
        }
        throw error;
    }
    
    try {
        await sendAdminEmail({
            to: email,
            subject: "Your CityPulse Admin Account has been Created",
            html: `
                <h2>Hello ${escapeHtml(name)}</h2>
                <p>The main administrator has created a CityPulse admin account for you. You can log in with these details:</p>
                <p>Email: ${escapeHtml(email)}</p>
                <p>Temporary Password: ${escapeHtml(password)}</p>
                <h3>Important: This password is for one-time use and was sent to you by email, so please log in and change it straight away from the change-password option in your account. Don't share it with anyone.</h3>
            `,
        });
    } catch (error) {
        await Admin.findByIdAndDelete(admin._id);
        throw new Error(
            "Account could not be created because the email failed to send"
        );
    }

    return {
        message: "Admin Account created Successfully",
    }
};

export const createOfficer = async ({ 
    name, 
    email, 
    phoneNumber,
    department, 
    password
} = {}) => {
    if (typeof name !== "string" || !name.trim()) {
        throw new Error("Name is required");
    }
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
        throw new Error("Phone Number is required");
    }
    if (typeof department !== "string" || !department.trim()) {
        throw new Error("Department is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }

    name = name.trim();
    email = email.toLowerCase().trim();
    phoneNumber = phoneNumber.trim();
    department = department.trim();
    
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

    let officer;
    try {
        officer = await Officer.create({
            name,
            email,
            phoneNumber,
            department,
            password: hashedPassword,
        });
    } catch (error) {
        if (error.code === 11000) {
            throw new Error("Email is already in use");
        }
        throw error;
    }
    
    try {
        await sendOfficerEmail({
            to: email,
            subject: "Your CityPulse Officer Account has been Created",
            html: `
                <h2>Hello ${escapeHtml(name)}</h2>
                <p>The administrator has created a CityPulse Officer account for you. You are assign to ${escapeHtml(department)} department. You can log in with these details using CityPulse Mobile App:</p>
                <p>Email: ${escapeHtml(email)}</p>
                <p>Temporary Password: ${escapeHtml(password)}</p>
                <h3>Important: This password is for one-time use and was sent to you by email, so please log in and change it straight away from the change-password option in your account. Don't share it with anyone.</h3>
            `,
        });
    } catch (error) {
        await Officer.findByIdAndDelete(officer._id);
        throw new Error(
            "Account could not be created because the email failed to send"
        );
    }

    return {
        message: "Officer Account created Successfully",
    }
};