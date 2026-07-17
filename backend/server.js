import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import matchRoutes from "./routes/match.js";
import playerRoutes from "./routes/player.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/match", matchRoutes);
app.use("/api/player", playerRoutes);

/* SAFE MONGO CONNECT */
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  console.log("❌ MONGO_URI is undefined. Check your .env file.");
  process.exit(1);
}

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

app.listen(process.env.PORT || 5000, () =>
  console.log("🚀 Backend running on 5000")
);
