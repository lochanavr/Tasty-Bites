const mongoose = require("mongoose");
const express = require("express");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/MyntraDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB not connected", err));

const PORT = 5000;

const categoryRoutes = require("./routes/categoryRoutes");
app.use("/api", categoryRoutes);

const productRoutes = require("./routes/productRoutes");
app.use("/api", productRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);

const authenticationRoutes = require("./routes/authentication");
app.use("/api", authenticationRoutes)

app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
