import bcrypt from "bcrypt";
import Admin from "../models/Admin.js";
import { generateTokens } from "../utils/generateTokens.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            })
        }
        const admin = await Admin.findOne({email}).select("+password");
        if(!admin){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const {accessToken, refreshToken} = generateTokens({
            id: admin._id,
        })

        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        admin.hashedRefreshToken = hashedRefreshToken;
        await admin.save();

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Login successful..",
            accessToken
        })
    } catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}




export const refresh = async (req, res) => {
    try{
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(401).json({
                success: false,
                message: "Refresh token missing."
            })
        }

        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

        const admin = await Admin.findById(decoded.id)
        if(!admin || !admin.hashedRefreshToken){
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            })
        }

        const isMatch = await bcrypt.compare(refreshToken, admin.hashedRefreshToken);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Invalid refresh token"
            })
        }

        const tokens = generateTokens({
            id: admin._id
        })
        admin.hashedRefreshToken = await bcrypt.hash(tokens.refreshToken, 10);
        await admin.save();

        res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })

        return res.status(200).json({
            success: true,
            accessToken: tokens.accessToken
        })
    } catch(err){
        return res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token"
        })
    }
}






export const logout = async (req, res) => {
    try{
        const refreshToken = req.cookies.refreshToken;
        if(refreshToken){
            const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

            const admin = await Admin.findById(decoded.id);
            if(admin){
                admin.hashedRefreshToken = null;
                await admin.save();
            }

        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        })

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    } catch(err){
        res.clearCookie("refreshToken")
        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    }
}