import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import About from "../models/About.js";

dotenv.config();

const seedAbout = async () => {
    try {
        await connectDB();

        const existingAbout = await About.findOne();
        if (existingAbout) {
            console.log("About information already exists.");
            await mongoose.connection.close();
            process.exit(0);
        }

        await About.create({
            name: "Khushi",
            role: "Backend Developer",
            bio: "Computer Science student passionate about Backend Engineering.",
            skills: [
                "Node.js",
                "Express",
                "MongoDB",
                "JavaScript",
            ],
            github: "https://github.com/Khushi78955",
            linkedin: "https://www.linkedin.com/in/khushi-751223365",
            email: "admin@portfolio.com",
            location: "India",
        });

        console.log("About information seeded successfully.");

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

seedAbout();