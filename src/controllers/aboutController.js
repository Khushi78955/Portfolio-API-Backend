
import About from "../models/About.js";

export const getAbout = async (req, res) => {
    try{
        const about = await About.findOne();
        if(!about){
            return res.status(404).json({
                success: false,
                message: "About information not found.",
            })
        }
        return res.status(200).json({
            success: true,
            data: about
        })
    } catch(err){
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
};

export const updateAbout = async (req, res) => {
    try{
        const about = await About.findOneAndUpdate(
            {},
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
        if(!about){
            return res.status(404).json({
                success: false,
                message: "About information not found.",
            })
        }
        return res.status(200).json({
            success: true,
            message: "About updated successfully.",
            data: about,
        })


    } catch(err){
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}