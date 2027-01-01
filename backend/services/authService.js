import Admin from "../models/admin.js";
import User from "../models/user.js";
import Officer from "../models/officer.js";
import ResetPassword from "../models/resetPassword.js";
import PendingRegistration from "../models/pendingRegistration.js";
import bcrypt from "bcryptjs";
import { generateAdminAccessToken, generateUserAccessToken, generateOfficerAccessToken } from "../utils/generateAccessToken.js";
import { generateAdminRefreshToken, generateUserRefreshToken, generateOfficerRefreshToken } from "../utils/generateRefreshToken.js";
import { generateOTP } from "../utils/generateOTP.js";
import { sendOTP } from "../utils/sendEmail.js";
import resetPassword from "../models/resetPassword.js";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,64}$/;

//admin auth
export const adminLogin = async ({ email, password } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }
    
    email = email.toLowerCase().trim();

    const admin = await Admin.findOne({ email });

    if (!admin) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    if (admin.status === "suspended") {
        throw new Error("Account has been suspended");
    }

    const adminAccessToken = generateAdminAccessToken(admin);
    const adminRefreshToken = generateAdminRefreshToken(admin);

    admin.refreshToken = adminRefreshToken;

    await admin.save();

    return {
        adminAccessToken,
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

export const sendAdminResetOTP = async ({ email } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }

    email = email.toLowerCase().trim();

    const RESET_REQUEST_MESSAGE = "If an account with that email exists, a verification code has been sent.";
    
    const existingAdmin = await Admin.findOne({ email });
    
    if (!existingAdmin || existingAdmin.status !== "active") {
        return{ message: RESET_REQUEST_MESSAGE };
    }
    
    const otp = generateOTP();
    
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const hashedOTP = await bcrypt.hash(otp, 10);

    await ResetPassword.findOneAndUpdate(
        { email },
        {
            email,
            accountType: "admin",
            otp: hashedOTP,
            verified: false,
            expiresAt,
        },
        {
            upsert: true,
            returnDocument: "after",
        },
    );

    try {
        await sendOTP({
            to: email,
            subject: "CityPulse Password Reset",
            html: `
                <h2>Password Reset Verification</h2>
                <p>Your verification code for Password Reset is:</p>
                <h1>${otp}</h1>
                <p>This code will expire in 2 minutes.</p>
            `,
        });
    } catch (error) {
        console.error("Reset email failed:", error.message);
    }
    return {
        message: RESET_REQUEST_MESSAGE,
    };
};

export const verifyAdminResetOTP = async ({ email, otp } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof otp !== "string" || !otp.trim()) {
        throw new Error("OTP is required");
    }

    email = email.toLowerCase().trim();
    otp = otp.trim();

    const verification = await resetPassword.findOne({ 
        email,
        accountType: "admin", 
    });

    if (!verification) {
        throw new Error("Registration request not found");
    }

    if (verification.verified) {
        throw new Error("OTP is already verified");
    }

    if (verification.expiresAt < new Date()) {
        throw new Error("OTP has expired");
    }

    const otpIsMatch = await bcrypt.compare(otp, verification.otp);

    if (!otpIsMatch) {
        throw new Error("Invalid OTP");
    }

    verification.verified = true;

    await verification.save();

    return {
        message: "Reset OTP verified successfully"
    };
};

export const resetAdminPassword = async ({ email, newPassword, confirmPassword } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof newPassword !== "string" || !newPassword.trim()) {
        throw new Error("New Password is required");
    }
    if (typeof confirmPassword !== "string" || !confirmPassword.trim()) {
        throw new Error("Confirm Password is required");
    }

    email = email.toLowerCase().trim();
    newPassword = newPassword.trim();
    confirmPassword = confirmPassword.trim();

    const resetRecord = await resetPassword.findOne({
        email,
        accountType: "admin",
    });

    if (!resetRecord) {
        throw new Error("Password reset Request doesnot found");
    }

    if (!resetRecord.verified) {
        throw new Error("Please verify the reset OTP first");
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
        throw new Error("Password must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, and one number");
    }

    if (newPassword !== confirmPassword) {
        throw new Error("Password doesnot match");
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
        throw new Error("Admin not found");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    admin.password = hashedPassword;
    admin.refreshToken = null;

    await admin.save();
    await resetPassword.deleteOne({ email });

    return {
        message: "Password reset successfully",
    };
    
};

//user auth
export const startUserRegistration = async ({
    name,
    email,
    password,
    confirmPassword,
} = {}) => {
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

    if (!EMAIL_REGEX.test(email)) {
        throw new Error ("Enter Valid Email");
    }

    if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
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

    await sendOTP({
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

export const verifyUserRegistrationOTP = async ({ email, otp } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof otp !== "string" || !otp.trim()) {
        throw new Error("OTP is required");
    }
    
    email = email.toLowerCase().trim();
    otp = otp.trim();
    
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

    let user;
    try {
        user = await User.create({
            name: pendingRegistration.name,
            email: pendingRegistration.email,
            password: pendingRegistration.password,
        });
    } catch (error) {
        if (error.code === 11000) {
            throw new Error("Email is already in use");
        }
        throw error;
    }
        
    await PendingRegistration.deleteOne({ email });
    
    const session = await createUserSession(user);
    
    return {
        message: "Account created successfully",
        data: session,
    };
    
};

export const resendUserRegistrationOTP = async ({ email } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }

    email = email.toLowerCase().trim();

    if (!EMAIL_REGEX.test(email)) {
        throw new Error ("Enter valid email");
    }

    const [existingAdmin, existingOfficer, existingUser] = await Promise.all([
        Admin.findOne({ email }),
        Officer.findOne({ email }),
        User.findOne({ email }),
    ]);

    if (existingAdmin || existingOfficer || existingUser) {
        throw new Error("Email is already in use");
    }

    const pendingRegistration = await PendingRegistration.findOne({ email });

    if (!pendingRegistration) {
        throw new Error("Registration request not found");
    }

    const otp = generateOTP();

    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const hashedOTP = await bcrypt.hash(otp,10);

    pendingRegistration.otp = hashedOTP;
    pendingRegistration.expiresAt = expiresAt;

    await pendingRegistration.save();

    await sendOTP({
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
        message: "Verification code resent successfully",
    };
};

// Creates the tokens, saves the refresh token, and returns only safe fields
const createUserSession = async (user) => {
    const userAccessToken = generateUserAccessToken(user);
    const userRefreshToken = generateUserRefreshToken(user);

    // Update only the refresh token instead of re-validating the whole record
    await User.updateOne(
        { _id: user._id },
        { refreshToken: userRefreshToken }
    );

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

export const userLogin = async ({ email, password } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }

    email = email.toLowerCase().trim();
    
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    if (user.status === "suspended") {
        throw new Error("Account has been suspended");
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

export const sendUserResetOTP = async ({ email } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }

    email = email.toLowerCase().trim();

    const RESET_REQUEST_MESSAGE = "If an account with that email exists, a verification code has been sent.";
    
    const existingUser = await User.findOne({ email });
    
    if (!existingUser || existingUser.status !== "active") {
        return{ message: RESET_REQUEST_MESSAGE };
    }
    
    const otp = generateOTP();
    
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const hashedOTP = await bcrypt.hash(otp, 10);

    await ResetPassword.findOneAndUpdate(
        { email },
        {
            email,
            accountType: "user",
            otp: hashedOTP,
            verified: false,
            expiresAt,
        },
        {
            upsert: true,
            returnDocument: "after",
        },
    );

    try {
        await sendOTP({
            to: email,
            subject: "CityPulse Password Reset",
            html: `
                <h2>Password Reset Verification</h2>
                <p>Your verification code for Password Reset is:</p>
                <h1>${otp}</h1>
                <p>This code will expire in 2 minutes.</p>
            `,
        });
    } catch (error) {
        console.error("Reset email failed:", error.message);
    }
    return {
        message: RESET_REQUEST_MESSAGE,
    };
};

export const verifyUserResetOTP = async ({ email, otp } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof otp !== "string" || !otp.trim()) {
        throw new Error("OTP is required");
    }

    email = email.toLowerCase().trim();
    otp = otp.trim();

    const verification = await resetPassword.findOne({ 
        email,
        accountType: "user", 
    });

    if (!verification) {
        throw new Error("Registration request not found");
    }

    if (verification.verified) {
        throw new Error("OTP is already verified");
    }

    if (verification.expiresAt < new Date()) {
        throw new Error("OTP has expired");
    }

    const otpIsMatch = await bcrypt.compare(otp, verification.otp);

    if (!otpIsMatch) {
        throw new Error("Invalid OTP");
    }

    verification.verified = true;

    await verification.save();

    return {
        message: "Reset OTP verified successfully"
    };
};

export const resetUserPassword = async ({ email, newPassword, confirmPassword } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof newPassword !== "string" || !newPassword.trim()) {
        throw new Error("New Password is required");
    }
    if (typeof confirmPassword !== "string" || !confirmPassword.trim()) {
        throw new Error("Confirm Password is required");
    }

    email = email.toLowerCase().trim();
    newPassword = newPassword.trim();
    confirmPassword = confirmPassword.trim();

    const resetRecord = await resetPassword.findOne({
        email,
        accountType: "user",
    });

    if (!resetRecord) {
        throw new Error("Password reset Request doesnot found");
    }

    if (!resetRecord.verified) {
        throw new Error("Please verify the reset OTP first");
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
        throw new Error("Password must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, and one number");
    }

    if (newPassword !== confirmPassword) {
        throw new Error("Password doesnot match");
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new Error("Admin not found");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.refreshToken = null;

    await user.save();
    await resetPassword.deleteOne({ email });

    return {
        message: "Password reset successfully",
    };
    
};

//officer auth
export const officerLogin = async ({ email, password } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof password !== "string" || !password) {
        throw new Error("Password is required");
    }

    email = email.toLowerCase().trim();
    
    const officer = await Officer.findOne({ email });

    if (!officer) {
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, officer.password);

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    if (officer.status === "suspended") {
        throw new Error("Account has been suspended");
    }

    const officerAccessToken = generateOfficerAccessToken(officer);
    const officerRefreshToken = generateOfficerRefreshToken(officer);

    officer.refreshToken = officerRefreshToken;

    await officer.save();

    return {
        officerAccessToken,
        officerRefreshToken,
        officer: {
            id: officer._id,
            name: officer.name,
            email: officer.email,
            role: officer.role,
        },
    };
};

export const officerLogout = async (officerId) => {
    return await Officer.findByIdAndUpdate(
        officerId,
        { refreshToken: null },
        { returnDocument: "after" }
    );
};

export const sendOfficerResetOTP = async ({ email } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }

    email = email.toLowerCase().trim();

    const RESET_REQUEST_MESSAGE = "If an account with that email exists, a verification code has been sent.";
    
    const existingOfficer = await Officer.findOne({ email });
    
    if (!existingOfficer || existingOfficer.status !== "active") {
        return{ message: RESET_REQUEST_MESSAGE };
    }
    
    const otp = generateOTP();
    
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const hashedOTP = await bcrypt.hash(otp, 10);

    await ResetPassword.findOneAndUpdate(
        { email },
        {
            email,
            accountType: "officer",
            otp: hashedOTP,
            verified: false,
            expiresAt,
        },
        {
            upsert: true,
            returnDocument: "after",
        },
    );

    try {
        await sendOTP({
            to: email,
            subject: "CityPulse Password Reset",
            html: `
                <h2>Password Reset Verification</h2>
                <p>Your verification code for Password Reset is:</p>
                <h1>${otp}</h1>
                <p>This code will expire in 2 minutes.</p>
            `,
        });
    } catch (error) {
        console.error("Reset email failed:", error.message);
    }
    return {
        message: RESET_REQUEST_MESSAGE,
    };
};

export const verifyOfficerResetOTP = async ({ email, otp } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof otp !== "string" || !otp.trim()) {
        throw new Error("OTP is required");
    }

    email = email.toLowerCase().trim();
    otp = otp.trim();

    const verification = await resetPassword.findOne({ 
        email,
        accountType: "officer", 
    });

    if (!verification) {
        throw new Error("Registration request not found");
    }

    if (verification.verified) {
        throw new Error("OTP is already verified");
    }

    if (verification.expiresAt < new Date()) {
        throw new Error("OTP has expired");
    }

    const otpIsMatch = await bcrypt.compare(otp, verification.otp);

    if (!otpIsMatch) {
        throw new Error("Invalid OTP");
    }

    verification.verified = true;

    await verification.save();

    return {
        message: "Reset OTP verified successfully"
    };
};

export const resetOfficerPassword = async ({ email, newPassword, confirmPassword } = {}) => {
    if (typeof email !== "string" || !email.trim()) {
        throw new Error("Email is required");
    }
    if (typeof newPassword !== "string" || !newPassword.trim()) {
        throw new Error("New Password is required");
    }
    if (typeof confirmPassword !== "string" || !confirmPassword.trim()) {
        throw new Error("Confirm Password is required");
    }

    email = email.toLowerCase().trim();
    newPassword = newPassword.trim();
    confirmPassword = confirmPassword.trim();

    const resetRecord = await resetPassword.findOne({
        email,
        accountType: "officer",
    });

    if (!resetRecord) {
        throw new Error("Password reset Request doesnot found");
    }

    if (!resetRecord.verified) {
        throw new Error("Please verify the reset OTP first");
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
        throw new Error("Password must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, and one number");
    }

    if (newPassword !== confirmPassword) {
        throw new Error("Password doesnot match");
    }

    const officer = await Officer.findOne({ email });

    if (!officer) {
        throw new Error("Admin not found");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    officer.password = hashedPassword;
    officer.refreshToken = null;

    await officer.save();
    await resetPassword.deleteOne({ email });

    return {
        message: "Password reset successfully",
    };
    
};