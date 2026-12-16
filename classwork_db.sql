-- create database mern;
-- use mern;

create table students (rollno int , 
name varchar(20),
email varchar(50),
city varchar(15
-- CRUD OPerations on students table
-- SELECT (DQL)
select * from students;
-- INSERT (DML)
INSERT INTO students(rollno, name,email, city) VALUES(1,"Anil","anil@gmail.com","mumbai");
INSERT INTO students(rollno, name,email, city) VALUES(2,"Mukesh","mukesh@gmail.com","pune");

-- Update (DML)
update student set city = "Mumbai" where rollno = 2;
update student set city = "Pune" where rollno = 1;

-- DELETE (DML)
delete from student where rollno = 1;

-- Create a table products
CREATE TABLE products(
    pid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20),
    price DECIMAL(7,2)
);

INSERT INTO products(name,price) VALUES("Pen",20);
INSERT INTO products(name,price) VALUES("Pencil",5);
INSERT INTO products(name,price) VALUES("Book",50);

select * from products;

CREATE DATABASE dkte_classwork_db;
USE dkte_classwork_db;

SOURCE <path to the .sql file>

-- DQL OPERATIONS
-- display all employees
select * from emp ;

-- Projection
-- display only the empno, ename and sal
SELECT empno,ename,sal FROM emp;

-- computed columns 
select empno,ename,sal,sal*0.1 from emp;
select empno,ename,sal,sal*0.1 as tax from emp;

-- ORDER BY
-- display all the emps in asc order of their names
SELECT empno,ename,sal FROM emp;
SELECT empno,ename,sal FROM emp ORDER BY ename;
-- display all emps in desc order of salary
SELECT empno,ename,sal FROM emp ORDER BY sal;
SELECT empno,ename,sal FROM emp ORDER BY sal DESC;

-- LIMIT
-- display only first 5 employees
SELECT * FROM emp LIMIT 5;

-- skip first 3 and display next 5 employees
SELECT * FROM emp LIMIT 3,5;

-- display emp with highest salary
SELECT * FROM emp ORDER BY sal DESC;
SELECT * FROM emp ORDER BY sal DESC LIMIT 1;

-- display emp with second highest salary
SELECT * FROM emp ORDER BY sal DESC LIMIT 1,1;

-- Conditions
-- display all emps working as manager
SELECT * FROM emp WHERE job = "MANAGER";

-- display all the clerks from dept 20
SELECT * FROM emp WHERE job="CLERK" AND deptno=20;

-- display empno,ename,sal,job,dname,dloc
SELECT empno,ename,sal,job FROM emp;
SELECT dname,loc FROM dept;

SELECT empno,ename,sal,job, dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;

-- in the above query also show the deptno
SELECT empno,ename,sal,job,dept.deptno,dname,loc FROM emp
INNER JOIN dept ON emp.deptno = dept.deptno;

SELECT e.empno,e.ename,e.sal,e.job,d.deptno,d.dname,d.loc FROM emp e
INNER JOIN dept d ON e.deptno = d.deptno;

-- display ename,sal,job,deptno,dname for all employees sorted on deptno
SELECT e.ename,e.sal,e.job,d.deptno,d.dname FROM emp e 
INNER JOIN dept d ON e.deptno = d.deptno ORDER BY e.deptno;