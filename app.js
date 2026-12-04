
const express = require("express");
const dotenv = require("dotenv");

const connectdb = require("./config/db");

dotenv.config();

const app = express();

// Built-in Middleware
app.use(express.json());

// Database Connection
connectdb();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");

// Routes Middleware
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Hospital Management System API Running");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
