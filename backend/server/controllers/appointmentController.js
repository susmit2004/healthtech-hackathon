const Appointment = require("../models/Appointment");

exports.bookAppointment = async(req,res)=>{

try{

const {patient,doctor,date} = req.body;

const appointment = await Appointment.create({
patient,
doctor,
date
});

res.json(appointment);

}catch(error){

res.status(500).json(error.message);

}

};

exports.getAppointments = async(req,res)=>{

try{

const appointments = await Appointment
.find()
.populate("patient")
.populate("doctor");

res.json(appointments);

}catch(error){

res.status(500).json(error.message);

}

};