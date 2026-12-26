const expess = require('express')
const db = require('../db')
const {success, error}= require('../util')

const router = expess.Router();

router.get('/',async (req,res) =>{
    const sql = 'select * from course'
    const[rows] = await db.execute(sql)
    res.json(rows)
})

router.get('/id/:course_id' ,async(req,res) =>{
    const sql = 'select * from course where course_id = ?'
    const[rows]= await db.execute(sql,[req.params.course_id])
    if(rows[0])
        res.json(success(rows))
    else 
        res.json(error(" Course with ID not Found "))
})

router.post('/' ,async(req,res) => {
    const { name, description, start, end, total_hours, status } = req.body;
        const sql = 'INSERT INTO course (course_name, description, start_date, end_date, total_planned_hours, status) VALUES (?, ?, ?, ?, ?, ?)';
        const [rows] = await db.execute(sql, [name, description, start, end, total_hours, status]);

        if (rows.affectedRows === 1) {
            res.json(success(rows));
        } else {
            res.json(error('The Course Not Added'));
        }
})

router.put('/id/:course_id',async (req,res) =>{
     const { name, description, start, end, total_hours, status } = req.body;
     const sql = `
    UPDATE course 
    SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?, status = ? 
    WHERE course_id = ?
`;
     const[rows] = await db.execute(sql,[ name, description, start, end, total_hours, status,req.params.course_id])

     if (rows.affectedRows === 1) {
            res.json(success(rows));
        } else {
            res.json(error('The Course Not Updated'));
            console.log(error('The Course Not Updated'))
        }
})


router.patch('/id/:course_id' ,async (req,res) => {
    const {status} = req.body
    const sql = 'update course set status = ? where course_id = ? '
    const [rows]  = await db.execute(sql,[status,req.params.course_id])
    if (rows.affectedRows === 1) {
            res.json(success(rows));
           
        } else {
            res.json(error('The Course Not Updated'));
            console.log(error('The Course Not Updated'))
        }
})


router.delete('/id/:course_id' , async(req,res) => {
    const sql = 'delete from course where course_id = ?'
    const [rows] = await db.execute(sql,[req.params.course_id])
    if (rows.affectedRows === 1) {
            res.json(success(rows));
        } else {
            res.json(error('The Course Not Updated'));
            console.log(error('The Course Not Updated'))
        }

})

module.exports = router; 