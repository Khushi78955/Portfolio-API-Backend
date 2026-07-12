import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        role: {
            type: String,
            required: true,
            trim: true,
        },

        bio: {
            type: String,
            required: true,
            trim: true,
        },

        skills: {
            type: [String],
            default: [],
        },

        github: {
            type: String,
            default: "",
        },

        linkedin: {
            type: String,
            default: "",
        },

        portfolio: {
            type: String,
            default: "",
        },

        email: {
            type: String,
            default: "",
        },

        location: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const About = mongoose.model("About", aboutSchema);

export default About;