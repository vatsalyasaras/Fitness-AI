const mongoose=require('mongoose');
const planSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    workout:Object,
    diet:Object,
    progress: Object,
    aiSuggestions: String 
},{timestamps:true});

module.exports=mongoose.model("Plan", planSchema)