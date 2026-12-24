const mysql = require('mysql2/promise')
const dotenv = require('dotenv').config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: "course" 
})

async function  getAllCourse() {
    try{
        const [rows,cols]= await db.execute("select *  from course")
        console.log(rows)
        console.log(cols)

    }catch(err){
        console.log(" Error : ",err.message);
        
    }
}

async function  getCourseByID(id) {
    try{
        const getID = await db.execute("select * from course where course_id = ? ",[id])
        console.log(getID)
        
    }catch(err){
        console.log(" Error : ",err.message);
        
    }
}

async function createCourse(id, name, desc, startDate, endDate, hours, status) {
    try{
    const [insert] = await db.execute(" insert into course values (?,?,?,?,?,?,?)",[id, name, desc, startDate, endDate, hours, status])
    console.log(" New Course Added !! ",insert.affectedRows)
    }catch(err){
        console.log(" Error : ",err.message);
        
    }
}

async function updateCourseStatus(id,new_status) {
    try{
        const update = db.execute("update course set status = ? where course_id = ? ",[new_status,id])
        console.log(` Cousre with Id = ${id} Status Updated = ${new_status}`)
    }catch(err){
        console.log(" Error : ",err.message);
        
    }
    
}
async function deleteCourse(id) {
    try{

        const [remove] = await db.execute("delete from course where course_id = ?",[id])
        console.log(`Course with ID =  ${id} is deleted ${remove.affectedRows}`)
    }catch(err){
        console.log(" Error : ",err.message);
        
    }
    
}
 async function main(){
    getAllCourse()
   //  getCourseByID(103)
/*  createCourse(
     107,
     "DevOps & CI/CD Pipelines",
     "Covers Docker, GitHub Actions, Kubernetes basics, and automated deployments.",
     "2027-04-01",
     "2027-05-20",
     55.50,
     "Upcoming"
 );*/ 


// updateCourseStatus(107,'Ongoing')
// deleteCourse(105)
 }
 main()