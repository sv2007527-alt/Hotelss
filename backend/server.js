import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./Routes/user.routes.js";
import connectDB from "./config/db.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import bodyParser from "body-parser";

dotenv.config();
const app = express();

app.use(cors());

// ✅ Normal API requests → JSON parser
app.use(express.json());

// ✅ Clerk middleware (for authentication on protected routes)
app.use(clerkMiddleware());

// ✅ Clerk webhook needs raw body for signature verification
app.post(
  "/api/clerk",
  bodyParser.raw({ type: "application/json" }),
  clerkWebhooks
);

// ✅ Your API routes
app.use("/api/v1", router);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
