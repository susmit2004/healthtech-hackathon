require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./server/config/db");

const authRoutes = require("./server/routes/authRoutes");
const appointmentRoutes = require("./server/routes/appointmentRoutes");
const doctorRoutes = require("./server/routes/doctorRoutes");
const patientRoutes = require("./server/routes/patientRoutes");
const medicineRoutes = require("./server/routes/medicineRoutes");
const prescriptionRoutes = require("./server/routes/prescriptionRoutes");
const videoRoutes = require("./server/routes/videoRoutes");
const symptomRoutes = require("./server/routes/symptomRoutes");
const adminRoutes = require("./server/routes/adminRoutes");
const healthRecordRoutes = require("./server/routes/healthRecordRoutes");
const pharmacyRoutes = require("./server/routes/pharmacyRoutes");
const messageRoutes = require("./server/routes/messageRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Serve static files from public directory
app.use(express.static('public'));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/video", videoRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/health-records", healthRecordRoutes);
app.use("/api/pharmacies", pharmacyRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req,res)=>{
  res.send("Telemedicine API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
  console.log(`Server running on port ${PORT}`);
});