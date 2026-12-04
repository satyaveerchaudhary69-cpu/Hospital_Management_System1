
const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

// Add Patient
router.post("/", async (req, res) => {
    try {
        const patient = await Patient.create(req.body);

        res.status(201).json({
            message: "Patient added successfully",
            patient
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Patients
router.get("/", async (req, res) => {
    try {
        const patients = await Patient.find()
            .populate("doctorassigned", "name specialization");

        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Patient By ID
router.get("/:id", async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id)
            .populate("doctorassigned");

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Patient
router.put("/:id", async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({
            message: "Patient updated successfully",
            patient
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Patient
router.delete("/:id", async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);

        if (!patient) {
            return res.status(404).json({
                message: "Patient not found"
            });
        }

        res.json({ message: "Patient deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;