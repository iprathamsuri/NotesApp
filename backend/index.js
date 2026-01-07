import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import noteRoutes from "./routes/note.route.js";
import cors from 'cors'

dotenv.config();

const app = express();
const port = process.env.PORT || 4002;

app.use(express.json());

app.use(cors());

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });



// ROUTING MIDDLEWARE
app.use("/api/v1/noteapp", noteRoutes);
