const express = require('express')
const dotenv = require('dotenv').config()
const app = express()
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: "course" 
})
app.use(express.json())

app.get('/users', async (req, res) => {
    const sql = "select * from user";
    const [rows] = await db.execute(sql);
    if (rows.length > 0)
        res.json(rows); // Sends ALL users instead of just rows[0]
    else
        res.json("No Users Found");
});


app.get('/users/id/:user_id', async (req, res) => {
    console.log("Hit /users/id route with:", req.params.user_id);
    const sql = "select * from user where user_id= ?";
    const [rows] = await db.execute(sql, [req.params.user_id]);
    res.json(rows);
});

app.get('/users/email/:email',async(req,res) =>{
    const sql = "select * from user where email = ?"
    console.log("Searching for email:", req.params.email);
    const [rows] = await db.execute(sql,[req.params.email])
    if(rows[0])
        res.json(rows[0])
    else 
        res.json('No User Found!!')
})

app.post('/users', async(req,res) =>{
const sql = 'insert into user values (?,?,?,?,?,?,?,?)'
const {user_id,name,email,password,phone,designation,role,status}=req.body
const [row]=await db.execute(sql,[user_id,name,email,password,phone,designation,role,status])
if(row.affectedRows ===1){
    res.status(201).json({
            message: "New user added!",
            affectedRows: row.affectedRows
        });
}
else{
    res.json("User not Added ")
    console.log("User not Added ")
}
})


app.put('/users/id/:user_id',async(req,res) =>  {
    const {name,email,password,phone,designation,role,status} = req.body
    const sql = 'update user set name = ? ,email = ? , password = ? ,phone = ? ,designation = ? ,role = ? ,status = ?  where user_id = ?'

    const [row]= await db.execute(sql,[name,email,password,phone,designation,role,status,req.params.user_id])

    if(row.affectedRows ===1){
    res.status(201).json({
            message: "User Updated Successfully !",
            affectedRows: row.affectedRows
        });
}
else{
    res.json("User not Updated ")
    console.log("User not Updated ")
}
})

app.patch('/users/id/:user_id' ,async(req,res) => {
    const status = req.body.status
    const sql = 'update user set status = ? where user_id =  ?'

    const[row] = await db.execute(sql,[status,req.params.user_id])
    if(row.affectedRows ===1){
    res.status(201).json({
            message: "User Updated Successfully !",
            affectedRows: row.affectedRows
        });
}
else{
    res.json("User not Updated ")
    console.log("User not Updated ")
}

})

app.delete('/users/id/:user_id' ,async(req,res) => {
    const sql = 'delete from user where user_id = ?'
    const [row] = await db.execute(sql,[req.params.user_id])
    if(row.affectedRows ===1){
    res.status(201).json({
            message: "User Deleted Successfully !",
            affectedRows: row.affectedRows
        });
}
else{
    res.json("User not Deleted ")
    console.log("User not Deleted ")
}

})
app.listen(process.env.LOCALHOST_PORT,() =>{  
    console.log(`server started at port ${process.env.LOCALHOST_PORT}`)
})