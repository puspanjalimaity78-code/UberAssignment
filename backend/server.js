const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api", require("./routes/rideroutes"));

app.get("/", (req, res) => {
  res.send("Ola Uber Booking System...");
});

const PORT = process.env.PORT || 6500;

app.listen(PORT,()=>console.log("server is running port 6500"));
