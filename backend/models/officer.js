import mongoose from "mongoose";

const officerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    phoneNumber: {
        type: String,
        required: true,
        trim: true,
        match: [/^(\+94|0)[0-9]{9}$/, "Please enter a valid Sri Lankan phone number"],
    },
    department: {
        type: String,
        required: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        default: "officer",
    },
    status: {
        type: String,
        enum: ["active", "suspended"],
        default: "active",
    },
    profileImage: {
        type: String,
        default: null,
    },
    refreshToken: {
        type: String,
    },
},
{
    timestamps: true,
});

export default mongoose.model("Officer", officerSchema);