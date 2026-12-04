
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    disease: {
        type: String,
        required: true
    },
    doctorassigned: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
    },
    bloodgroup: {
        type: String,
        enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
    }
});

module.exports = mongoose.model("Patient", patientSchema);