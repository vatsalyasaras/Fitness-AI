const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    gender:{type:String, required:true},
    weight:Number,
    height:Number,
    goal:{type:String, enum:['muscle', 'fatloss', 'maintenance', 'strength', 'weight gain'], default:'maintenance'},
},
 {timestamps:true}
)
module.exports=mongoose.model("User", userSchema);