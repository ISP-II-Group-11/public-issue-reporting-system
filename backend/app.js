import express from 'express';
import cors from "cors";

// Create Express application
const app = express();

//middle ware
app.use(express.json());
app.use(cors());

// Export application
export default app;