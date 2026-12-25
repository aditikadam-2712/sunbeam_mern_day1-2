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

app.get('/courses',async (req,res) => {
    const sql = 'select * from course'
    const [rows] = await db.execute(sql)
    if(rows.length > 0 )
        res.json(rows)
    else
        res.json(" No Course Found !! ")
})

app.get('/courses/id/:course_id', async (req,res) => {
    const sql = 'select * from course where course_id = ?'
    const [rows] = await db.execute(sql,[req.params.course_id])
    if(rows.length > 0)
        res.json(rows)
    else
        res.json(`Course with ID : ${course_id} is not found !!`)
})

app.post('/courses' , async(req,res) =>{
    const sql = 'insert into course values (?,?,?,?,?,?,?)'
   const {id,name,description,start_date,end_date,total_hours,status} = req.body
    const [rows] = await db.execute(sql,[id,name,description,start_date,end_date,total_hours,status])

    if(rows.affectedRows ===1){
    res.status(201).json({
            message: "New Course added!",
            affectedRows: rows.affectedRows
        });
}
else{
    res.json("Course not Added ")
    console.log("Course not Added ")
}
})

app.put('/courses/id/:course_id',async(req,res) =>{
    try{
        const id = req.params.course_id
    const sql = `
            UPDATE course 
            SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? 
            WHERE course_id = ?
        `;
        const { courseName, description, startDate, endDate, totalPlannedHours } = req.body;
        const [rows] = await db.execute(sql,[ courseName, description, startDate, endDate, totalPlannedHours,id])
    
        if(rows.affectedRows ===1){
        res.status(201).json({
            message: "Course updated!",
            affectedRows: rows.affectedRows
        });
    }
else{
    res.json("Course not  updated ")
    console.log("Course not  updated ")
}
}catch(err){
    res.json(err.message)
}
})

app.patch('/courses/id/:course_id', async (req, res) => {
    try {
        const new_status = req.body.status; 
        const sql = 'update course set status = ? where course_id = ?';
        const [rows] = await db.execute(sql, [new_status, req.params.course_id]);

        if (rows.affectedRows === 1) {
            res.status(200).json({
                message: "Course updated!",
                affectedRows: rows.affectedRows
            });
        } else {
            res.status(404).json("Course not updated");
            console.log("Course not updated");
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/courses/id/:course_id',async(req,res) =>{
    const sql = 'delete from course where course_id = ?'
    const [rows] = await db.execute(sql,[req.params.course_id])
    if (rows.affectedRows === 1) {
            res.status(200).json({
                message: "Course Deleted Successfully",
                affectedRows: rows.affectedRows
            });
        } else {
            res.status(404).json("Course not found to Delete");
            console.log("Course not found to Delete");
        }

})

app.listen(process.env.LOCALHOST_PORT,() =>{  
    console.log(`server started at port ${process.env.LOCALHOST_PORT}`)
})

