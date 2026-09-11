import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";

import { db } from "./db";
import authRoutes from "./routes/auth";
import patientRoutes from "./routes/patients";
import aiRoutes from "./routes/ai";

export function createServer() {
  const app = express();

  console.log("Database ready:", !!db);

  app.use(cors());

  // Allow larger JSON requests for document uploads
  app.use(express.json({ limit: "20mb" }));

  // Allow doctors to open uploaded documents
  app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "uploads"))
  );

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      success: true,
      message: "MediKiosk backend is running!",
    });
  });

  // Authentication routes
  app.use("/api/auth", authRoutes);

  // Patient and kiosk routes
  app.use("/api/patients", patientRoutes);

  // Gemini AI routes
  app.use("/api/ai", aiRoutes);

  return app;
} 
 