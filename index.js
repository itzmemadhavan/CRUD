const express = require("express");
require("dotenv").config();
const users = require("./routes/users")


const app = express();
const PORT = process.env.PORT || 3000

app.get("/",(req,res)=>{
    res.json({message:"working fine..."})
})

//Routes
app.use("/api/users",users)

app.listen(PORT,()=>{
    console.log(`server running on PORT:http://localhost:${PORT}`)
})  