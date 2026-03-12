exports.syncData = async(req,res)=>{

try{

const data = req.body;

console.log("Offline data synced:",data);

res.json({message:"Sync successful"});

}catch(error){

res.status(500).json(error.message);

}

};