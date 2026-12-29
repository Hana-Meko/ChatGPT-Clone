import "dotenv/config.js";
import express from "express";
import db from "./db/db.config.js";
import cors from "cors";
import { errorHandler } from "./src/middleware/error-handler.js";
import mainRouter from "./src/api/chat/main.routes.js";

const app = express();

// Allow requests from local and deployed frontends
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://chatgpt-clone.fe.hanamekonnen.com",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/api", mainRouter);

// Final middleware for error handling
app.use(errorHandler);

async function startServer() {
  try {
    const connection = await db.getConnection();
    connection.release();

    app.listen(3888, (err) => {
      if (err) {
        throw err;
      }

      console.log("Server is running on port http://localhost:3888");
    });
  } catch (error) {
    console.error("Error starting server:", error.message);
  }
}

startServer();
