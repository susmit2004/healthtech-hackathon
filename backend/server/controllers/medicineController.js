const Medicine = require("../models/Medicine");

exports.addMedicine = async(req,res)=>{

try{

const medicine = await Medicine.create(req.body);

res.json(medicine);

}catch(error){

res.status(500).json(error.message);

}

};

exports.searchMedicine = async(req,res)=>{

try{

const name = req.query.name;

const medicines = await Medicine.find({
name: { $regex: name, $options: "i" }
}).populate("pharmacy");

res.json(medicines);

}catch(error){

res.status(500).json(error.message);

}

};