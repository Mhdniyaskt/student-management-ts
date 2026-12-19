import dotenv from "dotenv";
import app from "./app";
import connectDB from "./config/db";

// Load environment variables from .env file into process.env
dotenv.config();

const PORT: number = Number(process.env.PORT) || 5000;

const startServer = async (): Promise<void> => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
