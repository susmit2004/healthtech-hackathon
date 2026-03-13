const { RtcTokenBuilder, RtcRole } = require("agora-access-token");
const Appointment = require("../models/Appointment");
const VideoCall = require("../models/VideoCall");

// Generate Agora token for video call
exports.generateToken = async (req, res) => {
  try {
    const appID = process.env.AGORA_APP_ID;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE;

    const { channelName, uid } = req.body;

    if (!channelName) {
      return res.status(400).json({ message: "Channel name is required" });
    }

    const role = RtcRole.PUBLISHER;
    const expireTime = 3600; // 1 hour

    const token = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      channelName,
      uid || 0,
      role,
      Math.floor(Date.now() / 1000) + expireTime
    );

    res.json({ 
      token,
      appID,
      channelName,
      uid: uid || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create video room for appointment
exports.createRoom = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    if (!appointmentId) {
      return res.status(400).json({ message: "Appointment ID is required" });
    }

    // Get appointment details
    const appointment = await Appointment.findById(appointmentId)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Verify user is part of this appointment
    const userId = req.user.id;
    if (appointment.patient._id.toString() !== userId && 
        appointment.doctor._id.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized for this appointment" });
    }

    // Generate unique channel name
    const channelName = `appointment_${appointmentId}`;

    // Generate token
    const appID = process.env.AGORA_APP_ID;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE;
    const role = RtcRole.PUBLISHER;
    const expireTime = 3600;
    const uid = 0;

    const token = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      channelName,
      uid,
      role,
      Math.floor(Date.now() / 1000) + expireTime
    );

    // Create video call record
    const videoCall = new VideoCall({
      appointment: appointmentId,
      patient: appointment.patient._id,
      doctor: appointment.doctor._id,
      roomId: channelName,
      startTime: new Date(),
      status: 'ongoing',
      participants: [{
        user: userId,
        joinedAt: new Date()
      }]
    });

    await videoCall.save();

    res.json({
      roomId: channelName,
      token,
      appID,
      videoCallId: videoCall._id,
      appointment: {
        id: appointment._id,
        patient: appointment.patient,
        doctor: appointment.doctor,
        date: appointment.date,
        time: appointment.time
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Join existing video room
exports.joinRoom = async (req, res) => {
  try {
    const { roomId, appointmentId } = req.body;

    if (!roomId || !appointmentId) {
      return res.status(400).json({ message: "Room ID and Appointment ID are required" });
    }

    // Verify appointment exists
    const appointment = await Appointment.findById(appointmentId)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Verify user is part of this appointment
    const userId = req.user.id;
    if (appointment.patient._id.toString() !== userId && 
        appointment.doctor._id.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized for this appointment" });
    }

    // Generate token for joining
    const appID = process.env.AGORA_APP_ID;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE;
    const role = RtcRole.PUBLISHER;
    const expireTime = 3600;
    const uid = 0;

    const token = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      roomId,
      uid,
      role,
      Math.floor(Date.now() / 1000) + expireTime
    );

    // Update video call record with second participant
    const videoCall = await VideoCall.findOne({ 
      appointment: appointmentId,
      status: 'ongoing'
    });

    if (videoCall) {
      const existingParticipant = videoCall.participants.find(
        p => p.user.toString() === userId
      );

      if (!existingParticipant) {
        videoCall.participants.push({
          user: userId,
          joinedAt: new Date()
        });
        await videoCall.save();
      }
    }

    res.json({
      token,
      appID,
      roomId,
      videoCallId: videoCall?._id,
      appointment: {
        id: appointment._id,
        patient: appointment.patient,
        doctor: appointment.doctor,
        date: appointment.date,
        time: appointment.time
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// End video call
exports.endCall = async (req, res) => {
  try {
    const { appointmentId, videoCallId, duration } = req.body;

    if (!appointmentId) {
      return res.status(400).json({ message: "Appointment ID is required" });
    }

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Verify user is part of this appointment
    const userId = req.user.id;
    if (appointment.patient.toString() !== userId && 
        appointment.doctor.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized for this appointment" });
    }

    // Update video call record
    if (videoCallId) {
      const videoCall = await VideoCall.findById(videoCallId);
      if (videoCall) {
        videoCall.endTime = new Date();
        videoCall.duration = duration || Math.floor((videoCall.endTime - videoCall.startTime) / 1000);
        videoCall.status = 'completed';
        
        // Update participant left time
        const participant = videoCall.participants.find(
          p => p.user.toString() === userId
        );
        if (participant) {
          participant.leftAt = new Date();
        }
        
        await videoCall.save();
      }
    }

    // Update appointment status to completed (only if it has required fields)
    try {
      appointment.status = 'completed';
      await appointment.save();
    } catch (saveError) {
      console.log('Could not update appointment status:', saveError.message);
      // Continue anyway - the important part is saving the video call
    }

    res.json({ 
      message: "Call ended successfully",
      appointment,
      videoCallId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get call history for user
exports.getCallHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = {};
    if (userRole === 'patient') {
      query.patient = userId;
    } else if (userRole === 'doctor') {
      query.doctor = userId;
    }

    const videoCalls = await VideoCall.find(query)
      .populate('patient', 'name email')
      .populate('doctor', 'name email')
      .populate('appointment', 'date time type')
      .populate('prescription')
      .sort({ startTime: -1 })
      .limit(50);

    res.json(videoCalls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single video call details
exports.getCallDetails = async (req, res) => {
  try {
    const { callId } = req.params;
    const userId = req.user.id;

    const videoCall = await VideoCall.findById(callId)
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email specialization')
      .populate('appointment', 'date time type status')
      .populate('prescription')
      .populate('participants.user', 'name email');

    if (!videoCall) {
      return res.status(404).json({ message: "Video call not found" });
    }

    // Verify user is part of this call
    if (videoCall.patient._id.toString() !== userId && 
        videoCall.doctor._id.toString() !== userId) {
      return res.status(403).json({ message: "Not authorized to view this call" });
    }

    res.json(videoCall);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add notes to video call (doctor only)
exports.addCallNotes = async (req, res) => {
  try {
    const { callId } = req.params;
    const { notes } = req.body;
    const userId = req.user.id;

    const videoCall = await VideoCall.findById(callId);

    if (!videoCall) {
      return res.status(404).json({ message: "Video call not found" });
    }

    // Verify user is the doctor
    if (videoCall.doctor.toString() !== userId) {
      return res.status(403).json({ message: "Only doctor can add notes" });
    }

    videoCall.notes = notes;
    await videoCall.save();

    res.json(videoCall);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};