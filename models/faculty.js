import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        department: {
            type: String,
            enum: ["IT","MD","FD"],
            default: "IT",
            required: true,
            trim: true,
        },

        role: {
            type: String,
            enum: ["emp"],
            default: "emp",
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;