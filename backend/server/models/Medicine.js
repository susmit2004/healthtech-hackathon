const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({

name:String,

stock:Number,

price:Number,

pharmacy:{
type:mongoose.Schema.Types.ObjectId,
ref:"Pharmacy"
}

});

module.exports = mongoose.model("Medicine",medicineSchema);