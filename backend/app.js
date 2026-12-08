import express from 'express';
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";

// Create Express application
const app = express();

//middle ware
app.use(express.json());
app.use(cors());

// User Routes
app.use("/api/admin", userRoutes);

// Export application
export default app;











