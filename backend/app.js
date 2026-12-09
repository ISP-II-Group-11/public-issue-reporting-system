
import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

// Authentication Routes
app.use("/api", authRoutes);

// User Routes
app.use("/api/admin", userRoutes);

export default app;
