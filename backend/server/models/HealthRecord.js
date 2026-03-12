const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema({

patient:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

diagnosis:String,
reports:[String],
date:Date

});

module.exports = mongoose.model("HealthRecord",recordSchema);