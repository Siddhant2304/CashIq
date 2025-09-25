const express=require('express')
const jwt=require('jsonwebtoken')

const isUser=(req,res,next)=>{
    try{
    const header=req.headers["authorization"]
    // console.log(header)
    const split_data=header.split(" ")
    const token=split_data[1]
    // console.log(token)
    if(!token){
        res.status(400).send({
            result:"fail",
            message:"Please Login"
        })
    }
    const verified=jwt.verify(token,process.env.SECRETJWTKEY)
    req.user=verified
    next() 

}
catch(err){
    console.log("Error is Occurred")
    console.log(err)
}
}

module.exports=isUser