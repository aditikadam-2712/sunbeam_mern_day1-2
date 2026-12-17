create database mern_web_db;
-- Table 1 : Departments 
create table departments (
department_id int primary key auto_increment,
department_name varchar(50) unique not null,
location varchar(50) not null );

-- table 2 : Users 
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('admin', 'staff') DEFAULT 'staff',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);

-- Insert records into tables 

insert into departments values (1,'IT','Pune');
insert into departments (department_name , location) values ('HR','Mumbai');
insert into departments (department_name , location) values ('Finance','Nashik');
insert into departments (department_name , location) values ('Marketing','Nagpur');
insert into departments (department_name , location) values ('Sales','Kolhapur');


INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'admin', 1);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'staff', 2);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'staff', 1);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'staff', 3);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'admin', 2);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'staff', 1);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'staff', 4);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'staff', 5);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'staff', 1);
INSERT INTO users (first_name, last_name, email, phone, city, role, department_id) VALUES ('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'admin', 2);


-- ***********************************************************************

-- Q3
select * from users ;
select * from departments ;

-- Q4 
select first_name,last_name,email,phone from users ;
-- Q5
select * from users where city = 'Pune';
-- Q6
select * from users where is_active = true and city = 'pune';
-- Q7
select * from users where city in ('Mumbai','Nashik');
-- Q8
select * from users order by first_name asc;
-- Q9
select * from users order by created_at asc,id asc limit 5;
-- Q10
select u.first_name , u.last_name ,d.department_name from users u 
inner join departments d on u.department_id = d.department_id;

-- Q11
select u.first_name , u.last_name ,u.email from users u 
inner join departments d on u.department_id = d.department_id where department_name = 'IT';

-- Q12
select u.first_name , u.last_name ,d.location from users u 
inner join departments d on u.department_id = d.department_id where location = 'Mumbai';

-- Q13
select u.first_name , u.last_name ,d.department_name from users u 
inner join departments d on u.department_id = d.department_id where u.role = 'Admin';

-- Q14

select u.first_name , u.last_name ,u.city,d.department_name from users u 
inner join departments d on u.department_id = d.department_id where u.city='Pune';

-- Q15  

select u.first_name , u.last_name ,d.department_name from users u 
inner join departments d on u.department_id = d.department_id order by d.department_name asc;