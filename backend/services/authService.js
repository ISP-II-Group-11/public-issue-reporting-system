import Admin from "../models/admin.js";
//import User from "../models/user.js";
import bcrypt from "bcryptjs";
import { generateAdminAccessToken } from "../utils/generateAccessToken.js";
import { generateAdminRefreshToken } from "../utils/generateRefreshToken.js";

export const loginAdmin = async ({ email, password }) => {
    email = email.toLowerCase().trim();

    const admin = await Admin.findOne({ email });

    if (!admin) {
        throw new Error("Invalid email or password");
    }

    if (admin.status === "suspended") {
        throw new Error("Account has been suspended");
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
            phoneNumber: admin.phoneNumber,
            role: admin.role,
        },
    };

};

/*export const loginUser = async ({ email, password }) => {
    email = email.toLowerCase().trim();

    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid Email or password");
    }

    if (user.status === "suspended") {
        throw new Error("Account has been suspended");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    
};*/