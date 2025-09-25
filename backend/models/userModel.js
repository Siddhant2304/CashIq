const mongoose=require('mongoose')
const userSchema=mongoose.Schema({
    u_name:{
        type:String,
        required:true,
    },
    u_email:{
        type:String,
        required:true,
        unique:true
    },
    u_password:{
        type:String,
        required:true,
    },
    u_phone:{
        type:String,
        maxLength:10,
        required:true
    },
    earnings:[
        {earn_name:{type:String},earn_amount:{type:Number},earn_date:{type:Date},earn_icon:{type:String}}
    ],
    expenses:[
        {exp_name:{type:String},exp_amount:{type:Number},exp_date:{type:Date},exp_icon:{type:String}}
    ]
})

const userModel=mongoose.model("users",userSchema)
module.exports=userModel