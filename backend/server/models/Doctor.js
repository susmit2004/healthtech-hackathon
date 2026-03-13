const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required: true
},

specialization:{
type: String,
required: true
},

experience:{
type: Number,
default: 0
},

hospital:String,

languages:{
type: [String],
default: ['Hindi', 'English']
},

rating:{
type: Number,
default: 4.5,
min: 0,
max: 5
},

availableSlots:{
type: Number,
default: 6
},

available:{
type: Boolean,
default: true
}

}, {timestamps: true});

module.exports = mongoose.model("Doctor",doctorSchema);