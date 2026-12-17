import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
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
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["admin", "officer", "user"],
        default: "admin",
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

export default mongoose.model("Admin", adminSchema);