import "dotenv/config"
import express from "express"
import router from "./routes/auth.js"


const app = express()
app.use(express.json())

//routes
app.use("/api",router)


app.listen(4569,()=>{
    console.log("SERVER IS RUNNING")
})