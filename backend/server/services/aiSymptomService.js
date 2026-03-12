exports.checkSymptoms = async (symptoms) => {

symptoms = symptoms.toLowerCase();

if(symptoms.includes("fever") && symptoms.includes("headache")){
return "Possible viral infection or flu. Drink fluids and consult a doctor if symptoms persist.";
}

if(symptoms.includes("cough") && symptoms.includes("fever")){
return "Possible respiratory infection. Consider medical consultation.";
}

if(symptoms.includes("stomach") || symptoms.includes("vomit")){
return "Possible food poisoning or digestive issue.";
}

return "Symptoms unclear. Please consult a doctor for proper diagnosis.";

};