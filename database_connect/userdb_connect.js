require('dotenv').config();
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.PORT,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: "course" 
})

async function getAllUsers() {
    try {
        const [rows, cols] = await db.execute("SELECT * FROM user");
        console.log(rows);
        console.log("=================================");
        console.log(cols);
    } catch (err) {
       
     console.log("Error :", err.message);
    }
   //  await db.end()
}

// getAllUsers();

async function getUserByID(id){
    try{

        const [rows]=await db.execute("select * from user where user_id = ?",[id])
        console.log(" Find User BY Id : ",id)
        console.log(rows)

    }catch(err){
        console.log("Error : ",err.message)
    }
      //   await db.end()
}
// getUserByID(1)


async function getUserByEmail(email){
    try{

        const [rows]=await db.execute("select * from user where email = ?",[email])
        console.log(" Find User BY Email : ",email)
        console.log(rows)

    }catch(err){
        console.log("Error : ",err.message)
    }
        //await db.end()
}
// getUserByEmail("rohan.joshi@example.com")

async function createUser(id, name, email, passwd, phone, design, role, status) {
    try {
        const [res] = await db.execute(
            'INSERT INTO user VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, name, email, passwd, phone, design, role, status]
        );

        console.log("New User Added! Affected rows:", res.affectedRows);
    } catch (err) {
        console.log('Error :', err.message);
    } finally {
       //  await db.end();
    }
}

/*createUser(
    6,
    "Ananya Deshpande",
    "ananya.deshpande@example.com",
    "hashed_pw_106",
    "9850112233",
    "UI/UX Designer",
    "Staff",
    "Active"
);*/ 

// Comment out createUser so it doesn't duplicate ID 6
// createUser(6, ...);

async function updateUser(id, newDesign, newStatus) {
    try {
        const [res] = await db.execute(
            'UPDATE user SET designation = ?, status = ? WHERE user_id = ?',
            [newDesign, newStatus, id] // newStatus MUST be 'Active' or 'Not Active'
        );

        console.log("User updated! Affected rows:", res.affectedRows);
    } catch (err) {
        console.log("Error :", err.message);
    } finally {
        // await db.end();
    }
}

// updateUser(6, "Senior UI/UX Designer", "Not Active");

async function updateStatus(id,new_status) {
    try{
    const [result] =await db.execute("update user set status =  ? where user_id = ? ",[new_status,id ])
    console.log("User updated! Affected rows:", result.affectedRows);
    console.log("Id = ",id," Status = ",new_status)
    }catch(err){
        console.log("Error :", err.message);
    }       
}
// updateStatus(3,"Active")


async function deleteUser(id) {
    try{

        const [del] = await db.execute(" delete from user where user_id = ? ",[id])
        console.log( `User whose Id = ${id} is delete  ${del.affectedRows}` )
    }catch(err){
        console.log(" Error : ",err.message)
    }
}
// deleteUser(3)