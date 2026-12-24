import jwt from "jsonwebtoken";
import Admin from "../models/admin.js";

export const adminProtect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token available" });
    }

    const adminToken = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(adminToken, process.env.ADMIN_ACCESS_TOKEN_SECRET);
        req.admin = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

export const mainAdminProtect = async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.admin.adminId);

        if (!admin || admin.role !== "mainAdmin" || admin.status !== "active") {
            return res.status(403).json({ message: "Only the main admin can do this" });
        }

        next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const userProtect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token available" });
    }

    const userToken = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(userToken, process.env.USER_ACCESS_TOKEN_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

export const OfficerProtect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token available" });
    }

    const OfficerToken = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(OfficerToken, process.env.OFFICER_ACCESS_TOKEN_SECRET);
        req.Officer = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token" });
    }
};