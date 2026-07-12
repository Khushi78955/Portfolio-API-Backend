import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorMiddleware.js";
import projectRoutes from "./routes/projectRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import aboutRoutes from "./routes/aboutRoutes.js"

const app = express();

app.use(morgan("dev"))
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser())

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        name: "Portfolio CMS API",
        version: "1.0.0",
        status: "Running"
    })
})
app.use("/projects", projectRoutes)
app.use("/auth", authRoutes)
app.use("/about", aboutRoutes)

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    })
})

app.use(errorHandler)
export default app;