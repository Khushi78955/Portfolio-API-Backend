import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protect = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success: false,
                message: "Unauthorized. No token provided."
            })
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        const admin = await Admin.findById(decoded.id).select("-password -hashedRefreshToken");
        if(!admin){
            return res.status(401).json({
                success: false,
                message: "Admin Not Found"
            })
        }
        req.admin = admin;
        next();


    } catch(err){
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        })
    }
}