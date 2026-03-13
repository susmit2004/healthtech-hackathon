const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Appointment"
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  diagnosis: {
    type: String,
    required: true
  },
  medicines: [{
    name: {
      type: String,
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    frequency: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      required: true
    }
  }],
  notes: String,
  status: {
    type: String,
    enum: ['pending', 'fulfilled', 'completed'],
    default: 'pending'
  },
  fulfilledAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Prescription", prescriptionSchema);