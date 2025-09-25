const mongoose=require('mongoose')
const env=require('dotenv')

env.config()
const url=process.env.URL
const db=async ()=>{
    try{
        const connect=await mongoose.connect(url,{dbName:"cashiq"})
        if(connect){
            console.log("Database Connected Successfully!!!")
        }
        else{
            console.log("Database is Disconnected")
        }
    }
    catch(err){
        console.log("Error is Occurred!!!")
        console.log(err)
    }
}
module.exports=db
