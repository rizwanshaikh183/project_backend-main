const mongoose=require("mongoose")
const register=new mongoose.Schema({
    name:String,
    license_no:String,
    pass:String,
    email:String,
    mobile:String,
})
module.exports=mongoose.model("register",register);