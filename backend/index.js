const express=require('express')
const env=require('dotenv')
const cors=require('cors')
const helmet=require('helmet')
const db=require("./config/db.js")
const userRoute=require("./routes/userRoute")
db()
const app=express()
app.use(cors({
  origin: "http://localhost:5173",  
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"], 
  allowedHeaders: ["Content-Type", "Authorization"], 
}));

app.use(helmet())
env.config()
const PORT=process.env.PORT
app.use(express.json())

app.use("/user",userRoute)
app.listen(PORT,()=>{
    console.log(`Port number ${PORT} is starting.....`)
})