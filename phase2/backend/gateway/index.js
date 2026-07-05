import express from 'express'
import dotenv from 'dotenv'
import proxy from 'express-http-proxy'
dotenv.config()


const app=express()
app.use(express.json())
app.get('/',(req,res)=>{
    res.json({msg:`Hello from gateway no ${process.env.GATEWAY_NAME}`})
})

app.use('/auth',proxy('http://auth-services:7001'))
app.use('/order',proxy('http://order-services:7002'))
app.use('/payment',proxy('http://payment-services:7003'))
app.listen(process.env.PORT,()=>{
    console.log(`Server started at port :${process.env.PORT}`)
})