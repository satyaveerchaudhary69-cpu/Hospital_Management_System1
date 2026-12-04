
const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// Add Doctor
router.post("/", async (req, res) => {
    try {
        const doctor = await Doctor.create(req.body);

        res.status(201).json({
            message: "Doctor added successfully",
            doctor
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Doctors
router.get("/", async (req, res) => {
    try {
        const doctors = await Doctor.find();

        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Doctor By ID
router.get("/:id", async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.json(doctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Doctor
router.put("/:id", async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.json({
            message: "Doctor updated successfully",
            doctor
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Doctor
router.delete("/:id", async (req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.json({ message: "Doctor deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;