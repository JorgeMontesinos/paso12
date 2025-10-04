import "dotenv/config"
import express from "express"

const PORT= process.env.PORT || 8000

const app=express()

app.get("/",(req,res)=>
{
    res.status(200).json({ msg:"pm2 5500 nos ayuda :hola a todos"})
})

app.listen(PORT,()=>console.log("server on PORT "+PORT))