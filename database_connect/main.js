const mysql = require('mysql2/promise')
const dotenv = require('dotenv').config()

async function displayAllUsers(){
    try{
    const db= await mysql.createConnection({
            host :process.env.DB_HOST,
            port: process.env.PORT,
            user : process.env.USER,
            password : process.env.PASSWORD,
            database : process.env.DATABASE
    })

    const [rows,cols] = await db.execute("select * from books")
    console.log(rows)
    console.log("------------------------------------------------")
    console.log(cols)
    await db.end()
}catch(err) {
    console.log("Error : ",err.message)
}
}
displayAllUsers()