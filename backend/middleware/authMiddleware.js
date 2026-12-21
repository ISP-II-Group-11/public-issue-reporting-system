import jwt from "jsonwebtoken";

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