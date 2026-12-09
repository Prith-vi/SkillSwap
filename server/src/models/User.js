import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true,
    },

    level:{
        type: String,
        enum: ['beginner' , 'intermediate', 'advanced'],
        default: "beginner",
    },
});

const userSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        email:{
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },
        avatar:{
            type: String,
            default: "",
        },
        bio:{
            type: String,
            maxlength: 500,
            default: "",
        },

        department:{
            type: String,
            trim: true,
            default: "",
        },

        skillsOffered: {
            type: [skillSchema],
            default: [],
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);
export default User;