import express from "express"
const app = express()

const port = process.env.PORT || 3000

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("hello from node server")
})

app.get("/jokes",(req,res)=>{
    const jokes = [
        {
            id: 1,
            title: "A joke",
            cpntent: "first joke"
        },
        {
            id: 2,
            title: "Another joke",
            content: "This is another joke"
        },
        {
            id: 3,
            title: "Third joke",
            content: "This is third joke"
        },
        {
            id: 4,
            title: "Fourth joke",
            content: "This is fourth joke"
        }
    ]
    res.send(jokes)
})

app.get("/students",(req,res)=>{
    const students = [
        {
            id: 1,
            name: "shubham",
            email: "shubham@gmail.com"
        },
        {
            id: 2,
            name: "sagnik",
            email: "sagnik@gmail.com"
        }
    ]
    res.send(students)
})

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})