const { checkSymptoms } = require("../services/aiSymptomService");

exports.symptomCheck = async (req,res)=>{

try{

const { symptoms } = req.body;

const result = await checkSymptoms(symptoms);

res.json({
analysis: result
});

}catch(error){

res.status(500).json({
message: error.message
});

}

};