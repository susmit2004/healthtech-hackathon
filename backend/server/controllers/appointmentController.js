const Appointment = require("../models/Appointment");
const User = require("../models/User");

// Book appointment
exports.bookAppointment = async(req,res)=>{
  try{
    const {patientId, doctorId, date, time, type, notes} = req.body;

    // Validate required fields
    if (!patientId || !doctorId || !date || !time) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      date,
      time,
      type: type || 'consultation',
      notes,
      status: 'pending'
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    res.status(201).json(populatedAppointment);

  }catch(error){
    res.status(500).json({ message: error.message });
  }
};

// Get all appointments
exports.getAppointments = async(req,res)=>{
  try{
    const { userId, role } = req.query;

    let query = {};
    if (userId && role === 'patient') {
      query.patient = userId;
    } else if (userId && role === 'doctor') {
      query.doctor = userId;
    }

    const appointments = await Appointment
      .find(query)
      .populate("patient", "name email")
      .populate("doctor", "name email")
      .sort({ date: -1 });

    res.json(appointments);

  }catch(error){
    res.status(500).json({ message: error.message });
  }
};

// Get appointment by ID
exports.getAppointmentById = async(req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update appointment
exports.updateAppointment = async(req, res) => {
  try {
    const { status, notes, date, time } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, notes, date, time },
      { new: true }
    ).populate('patient', 'name email')
     .populate('doctor', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel appointment
exports.cancelAppointment = async(req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment cancelled successfully", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete appointment
exports.deleteAppointment = async(req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};