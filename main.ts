import express from "express"
import dotenv from "dotenv"

dotenv.config()
const app = express()

app.get("/",(req,res)=>{
    res.send("Hello world")
})

app.listen(4569,()=>{
    console.log("SERVER IS RUNNING")
})