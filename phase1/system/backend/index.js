import express from 'express'
import dotenv from 'dotenv'
dotenv.config()


const app=express()
app.use(express.json())
app.get('/',(req,res)=>{
    res.json({msg:`Hello from server ${process.env.SERVER_NAME}`})
})

app.listen(process.env.PORT,()=>{
    console.log(`Server started at port :${process.env.PORT}`)
})