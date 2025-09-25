const mongoose = require("mongoose");
const express = require("express");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/TodoDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB not connected", err));

const PORT = 7000;

const taskRoutes = require("./routes/todoRoutes");
app.use("/api", taskRoutes);

console.log("Todo routes loaded");
app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
