const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express()
app.use(express.json())

const userRouter = require('./userRouter/userRoutes')
app.use('/users' ,userRouter )

const courseRouter = require('./courseRouter/courseRoutes')
app.use('/course' ,courseRouter)

app.listen(process.env.LOCALHOST_PORT , (err) =>{
    console.log(`Server started at port ${process.env.LOCALHOST_PORT}`)
})