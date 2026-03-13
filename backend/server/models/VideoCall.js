const mongoose = require("mongoose");

const videoCallSchema = new mongoose.Schema({
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Appointment",
    required: true
  },
  
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  
  roomId: {
    type: String,
    required: true
  },
  
  startTime: {
    type: Date,
    required: true
  },
  
  endTime: {
    type: Date
  },
  
  duration: {
    type: Number, // in seconds
    default: 0
  },
  
  status: {
    type: String,
    enum: ['ongoing', 'completed', 'cancelled'],
    default: 'ongoing'
  },
  
  participants: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    joinedAt: Date,
    leftAt: Date
  }],
  
  notes: String,
  
  prescription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Prescription"
  },
  
  recording: {
    available: {
      type: Boolean,
      default: false
    },
    url: String
  }
  
}, { timestamps: true });

module.exports = mongoose.model("VideoCall", videoCallSchema);
