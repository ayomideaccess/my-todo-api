import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectDB from "./src/config/db.js";
import todoRoutes from "./src/route/route.js";

const app = express();
app.use(express.json());

const port = process.env.PORT || 8000;
const startServer = async () => {
  try {
    await connectDB();
    console.log("Connected to the database successfully.");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
};

startServer();

app.use('/my-todo-api', todoRoutes);