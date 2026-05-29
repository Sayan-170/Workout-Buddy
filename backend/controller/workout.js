const workoutmodel=require('../models/workoutmodel')
const mongoose =require('mongoose')
// get all workout
exports.getdata=async(req,res)=>{
    const workouts=await workoutmodel.find({}).sort({createdAt: -1})

    if(!workouts){
        return res.status(400).json({
            error:"no data"
        })
    }
    res.status(200).json(workouts)
}

// get by id
exports.getdatabyid=async(req,res)=>{
    const {id}=req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
         return res.status(400).json({
            error:"no such workout"
        })
    }

    const workout =await workoutmodel.findById(id);
    if(!workout){
        return res.status(400).json({
            error:"no data"
        })
    }
}


// create a new wrkout
exports.createwrkout= async (req,res)=>{
    const {title,load,reps}=req.body;
    // error handling
    let empty=[]

    if(!title){
        empty.push('title')
    }
     if(!load){
        empty.push('load')
    }
    if(!reps){
        empty.push('reps')
    }

    if(empty.length>0){
        return res.status(400).json({
            error: 'Please fill out all the fields!',
            empty
        })
    }

    try{
        const workout= await workoutmodel.create({ title, load,reps})
         res.status(200).json(workout)
    }catch(err){
        res.json({
        err:err.message
    })
    }
    
}

// delete wrkout
exports.deletedata=async(req,res)=>{
    const {id}=req.params;
     if(!mongoose.Types.ObjectId.isValid(id)){
         return res.status(400).json({
            error:"no such workout"
        })
    }

    const workout =await workoutmodel.findOneAndDelete({_id:id});
    if(!workout){
        return res.status(400).json({
            error:"no data found"
        })
    }
     res.status(200).json({
        "status":"Data is deleted",
        "data":await workoutmodel.find()
     })
}

// update
exports.updatedata=async(req,res)=>{
    const {id}=req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
         return res.status(400).json({
            error:"no such workout"
        })
    }
    const workout =await workoutmodel.findOneAndUpdate({_id:id},{...req.body},{new:true});
    if(!workout){
        return res.status(400).json({
            error:"no data found"
        })
    }
     res.status(200).json({
        "status":"Data is updated",
        "data":await workoutmodel.find()
     })

}