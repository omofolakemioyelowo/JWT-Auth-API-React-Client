const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const mongoose = require("mongooose");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000/"],
    methods: ["GET", "POST"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(5000, () => {
  console.log("server running on port 5000");
});

mongoose.connect("mongodb://localhost:27017/jwt");
