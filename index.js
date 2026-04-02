import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Kết nối MongoDB thành công"))
  .catch((err) => console.log(err));

app.use("/users", userRoutes);
app.use("/posts", postRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server chạy tại cổng ${process.env.PORT}`);
});