import dotenv from "dotenv";
import bcrypt from "bcrypt"
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

const SALT_ROUNDS = 10;

dotenv.config();

const seedAdmin = async () => {
    try{
        await connectDB();

        const existingAdmin = await Admin.findOne({
            email: process.env.ADMIN_EMAIL,
        })
        if(existingAdmin){
            console.log("Admin already exists..")
            await mongoose.connection.close();
            process.exit(0)
        }

        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, SALT_ROUNDS);
        await Admin.create({
            username: process.env.ADMIN_USERNAME,
            email: process.env.ADMIN_EMAIL,
            password: hashedPassword,
        })

        console.log("Admin created successfully..")
        await mongoose.connection.close();
        process.exit(0)
        
    } catch(err){
        console.error(err.message);
        process.exit(1);
    }
}


seedAdmin();