const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Pharmacy = require('../models/Pharmacy')
const Appointment = require('../models/Appointment')
const User = require('../models/User')

/* =========================
   GET ADMIN DASHBOARD STATS
========================= */
const getAdminStats = async (req, res) => {
  try {
    const totalDoctors = await Doctor.countDocuments()
    const totalPatients = await Patient.countDocuments()
    const totalPharmacies = await Pharmacy.countDocuments()
    const totalAppointments = await Appointment.countDocuments()

    res.status(200).json({
      success: true,
      stats: {
        totalDoctors,
        totalPatients,
        totalPharmacies,
        totalAppointments
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin stats"
    })
  }
}

/* =========================
   SYSTEM OVERVIEW
========================= */
const getSystemOverview = async (req, res) => {
  try {
    const users = await User.countDocuments()
    const doctors = await Doctor.countDocuments()
    const patients = await Patient.countDocuments()
    const appointments = await Appointment.countDocuments()

    res.json({
      success: true,
      overview: {
        users,
        doctors,
        patients,
        appointments
      }
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch system overview" })
  }
}

/* =========================
   GET ALL USERS
========================= */
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password")

    res.json({
      success: true,
      users
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" })
  }
}

/* =========================
   GET USER BY ID
========================= */
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" })
  }
}

/* =========================
   UPDATE USER
========================= */
const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select("-password")

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to update user" })
  }
}

/* =========================
   DELETE USER
========================= */
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id)

    res.json({
      success: true,
      message: "User deleted successfully"
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" })
  }
}

/* =========================
   UPDATE DOCTOR STATUS
========================= */
const updateDoctorStatus = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId)

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" })
    }

    doctor.status = req.body.status
    await doctor.save()

    res.json({
      success: true,
      doctor
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to update doctor status" })
  }
}

/* =========================
   GET ALL APPOINTMENTS
========================= */
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()

    res.json({
      success: true,
      appointments
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" })
  }
}

/* =========================
   UPDATE APPOINTMENT STATUS
========================= */
const updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId)

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" })
    }

    appointment.status = req.body.status
    await appointment.save()

    res.json({
      success: true,
      appointment
    })
  } catch (error) {
    res.status(500).json({ message: "Failed to update appointment status" })
  }
}

/* =========================
   EXPORTS
========================= */
module.exports = {
  getAdminStats,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getSystemOverview,
  updateDoctorStatus,
  getAllAppointments,
  updateAppointmentStatus
}