import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import auth_router from './Routes/auth_router.js'
import User_router from './Routes/UserRoute.js'
dotenv.config()

const app=express()
const port=process.env.PORT || 3500

//middleware
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: 'http://localhost:5173', // ✅ frontend exact

  credentials: true // ✅ très important pour permettre les cookies
}));
//Connect to teh MongoDB database
mongoose.connect(process.env.MongoDB_connection).then(() => console.log('connected to the database')).catch(err => console.log(err))

//Router
app.get('/',(req,res) => {
    res.send('API working')
})

app.use('/api/auth',auth_router)
app.use('/api/User',User_router)

app.listen(port,() => {
    console.log(`the server started at the port at ${port}`)
})


