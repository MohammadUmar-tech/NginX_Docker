import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
dotenv.config()

mongoose.connect('mongodb://127.0.0.1:27017/docker_1').then(()=>{
    console.log('DataBase connected successfully')
}).catch((error)=>{
    console.log("Some error occur while connectiong to the database",error)
})
const app=express()
app.use(express.json())
app.get('/',(req,res)=>{
    res.json({msg:`Hello from Payment`})
})

app.listen(process.env.PORT,()=>{
    console.log(`Server started at port :${process.env.PORT}`)
})