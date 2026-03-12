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
const videoRoutes = require("./server/routes/videoRoutes");   // ✅ add this
const symptomRoutes = require("./server/routes/symptomRoutes");
const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/symptoms", symptomRoutes);

// Comment unfinished routes
//app.use("/api/doctors", doctorRoutes);
// app.use("/api/patients", patientRoutes);
// app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/video", videoRoutes);

app.get("/", (req,res)=>{
res.send("Telemedicine API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`);
});