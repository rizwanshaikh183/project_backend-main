const mongoose=require("mongoose")
const pschema=new mongoose.Schema({
    id:Number,
    title:String,
    r_price:Number,
    description:String,
    category:String,
    image:String,
    availability: { type: Boolean, default: true },
})
module.exports=mongoose.model("car",pschema);