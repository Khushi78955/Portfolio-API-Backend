import express from "express";

import { getAllProjects, createProject, updateProject, deleteProject, getProjectById, getMeta } from "../controllers/projectController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllProjects);
router.get("/meta", getMeta);
router.post("/", protect, createProject);
router.get("/:id", getProjectById)
router.put("/:id", protect, updateProject)
router.delete("/:id", protect, deleteProject)

export default router;