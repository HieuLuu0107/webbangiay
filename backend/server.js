const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

/* JSON */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
/* ROUTES */

const testRoutes = require("./routes/testRoutes");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const chatRoutes = require("./routes/chatRoutes");
const colorRoutes = require("./routes/colorRoutes");
const momoRoutes = require("./routes/momoRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const manufacturerRoutes = require("./routes/manufacturerRoutes");
const otpRoutes = require("./routes/otpRoutes");

app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/upload", uploadRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/colors", colorRoutes);
app.use("/api/momo", momoRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/manufacturers", manufacturerRoutes);
app.use("/api/otp", otpRoutes);
/* CONNECT MONGODB */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log(error);
  });

/* TEST */

app.get("/", (req, res) => {
  res.send("Backend Running");
});

/* SERVER */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
