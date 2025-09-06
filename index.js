import express from "express"
import dotenv from "dotenv"
dotenv.config()
const app = express()

app.use(express.json())

const PORT = 3000

app.get("/",(req,res)=>{
    res.send("hello from node server")
})

app.get("/login",(req,res)=>{
    res.send("<h1>login successfull</h1>")
})

app.listen(process.env.PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})