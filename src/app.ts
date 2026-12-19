import express, { Application, Request, Response } from "express";
import studentRoutes from "./routes/student.routes";

const app: Application = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Basic test endpoint to verify the API is working
app.get("/api/test", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Student Management API is running",
  });
});

// Student API routes
app.use("/api/students", studentRoutes);

export default app;
