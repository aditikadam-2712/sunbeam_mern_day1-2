const expess = require('express')
const db = require('../db')
const {success, error}= require('../util')

const router = expess.Router();

router.get('/', async (req,res) => {

    const sql = 'select * from course '
    const [rows]= await db.execute(sql)
    res.json(success(rows))
})

router.get('/id/:user_id',async(req,res) =>{
    const sql = 'select * from user where user_id = ?'
    const [rows] = await db.execute(sql,[req.params.user_id])
    if(rows[0])
        res.json(success(rows))
    else 
        res.json(error("User Not Found for given userId"))
})

router.post('/',async(req,res) => {
    const{name, email, password, phone, designation, role, status} = req.body
    const sql = 'INSERT INTO user (name, email, password, phone, designation, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)';
    const rows= await db.execute(sql, [name, email, password, phone, designation, role, status]);
     if(rows)
        res.json(success(rows))
    else 
        res.json(error("User Not Added"))


})
module.exports = module.exports = router;
