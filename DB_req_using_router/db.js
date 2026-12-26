const mysql= require('mysql2/promise')
const dotenv = require('dotenv').config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.PORT || 3306,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
})

module.exports=db

