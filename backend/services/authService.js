import Admin from "../models/admin.js";
import User from "../models/user.js";
import PendingRegistration from "../models/pendingRegistration.js";
import bcrypt from "bcryptjs";
import { generateAdminAccessToken, generateUserAccessToken, generateOfficerAccessToken } from "../utils/generateAccessToken.js";
import { generateAdminRefreshToken, generateUserRefreshToken, generateOfficerRefreshToken } from "../utils/generateRefreshToken.js";
import { generateOTP } from "../utils/generateOTP.js";
import { sendEmail } from "../utils/sendEmail.js";

export const adminLogin = async ({ email, password }) => {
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

export const adminLogout = async (adminId) => {
    return await Admin.findByIdAndUpdate(
        adminId,
        { refreshToken: null },
        { returnDocument: "after" }
    );
};

export const startUserRegistration = async ({
    name,
    email,
    password,
    confirmPassword,
}) => {
    if (typeof name !== "string" || !name.trim()) {
        throw new Error("Name is required");
    }
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }
    if (typeof confirmPassword !== "string" || !confirmPassword) {
        throw new Error("Confirm password is required");
    }

    name = name.trim();
    email = email.toLowerCase().trim();

    if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
    }

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,64}$/;

    if (!passwordRegex.test(password)) {
        throw new Error(
            "Password must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, and one number"
        );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("User already exists");
    }

    const otp = generateOTP();

    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedOTP = await bcrypt.hash(otp, 10);

    await PendingRegistration.findOneAndUpdate(
        { email },
        {
            name,
            email,
            password: hashedPassword,
            otp: hashedOTP,
            expiresAt,
        },
        {
            upsert: true,
            returnDocument: "after",
            runValidators: true,
            setDefaultsOnInsert: true,
        }
    );

    await sendEmail({
        to: email,
        subject: "CityPulse Email Verification",
        html: `
            <h2>Verify Your Email</h2>
            <p>Your verification code is:</p>
            <h1>${otp}</h1>
            <p>This code will expire in 2 minutes.</p>
        `,
    });

    return {
        message: "Verification code sent successfully",
    };
};

export const verifyUserRegistrationOTP = async ({ email, otp }) => {
    email = email.toLowerCase().trim();
    
    const pendingRegistration = await PendingRegistration.findOne({ email });

    if (!pendingRegistration) {
        throw new Error("Registration request not found");
    }

    if (pendingRegistration.expiresAt < new Date()) {
        throw new Error("OTP has expired");
    }

    const otpIsMatch = await bcrypt.compare(otp, pendingRegistration.otp);

    if (!otpIsMatch) {
        throw new Error("Invalid OTP");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("User already exists");
    }

    const user = await User.create({
        name: pendingRegistration.name,
        email: pendingRegistration.email,
        password: pendingRegistration.password,
    });
    
    await PendingRegistration.deleteOne({ email });

    return {
        message: "Account created successfully",
        user,
    };
    
};

export const userLogin = async ({ email, password }) => {
    email = email.toLowerCase().trim();
    
        const user = await User.findOne({ email });

        if (!user) {
            throw new Error("Invalid email or password");
        }

        if (user.status === "suspended") {
            throw new Error("Account has been suspended");
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new Error("Invalid email or password");
        }

        const userAccessToken = generateUserAccessToken(user);
        const userRefreshToken = generateUserRefreshToken(user);

        user.refreshToken = userRefreshToken;

        await user.save();

        return {
            userAccessToken,
            userRefreshToken,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
};

export const userLogout = async (userId) => {
    return await User.findByIdAndUpdate(
        userId,
        { refreshToken: null },
        { returnDocument: "after" }
    );
};

