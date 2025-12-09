const mysql = require("mysql2");
require("dotenv").config();
const bcrypt = require("bcrypt");
const ADMINFIRSTNAME = process.env.ADMINFIRSTNAME;
const ADMINLASTNAME = process.env.ADMINLASTNAME;
const IDNUMBER = process.env.IDNUMBER;
const ROLE="Admin";
const PASSWORD = process.env.PASSWORD;
const CURRENTSEMESTER = process.env.CURRENTSEMESTER;
const CURRENTDEPARTMENT = process.env.CURRENTDEPARTMENT;
const PHOTOURL = process.env.PHOTOURL;



// Pool connection
// const pool = mysql.createPool({
//   host: process.env.HOST,
//   user: process.env.USER,
//   database: process.env.DB,
//   password: process.env.PASSWORD,
//   connectionLimit: 10,
// });

// pool.getConnection((err) => {
//   if (err) {
//     console.error("❌ Error connecting: " + err.stack);
//     return;
//   }
//   console.log("✅ Database connected successfully");
// });


//❌❌❌❌❌❌❌❌❌❌❌for railway
const pool = mysql.createConnection(process.env.MYSQL_URL);
pool.connect((err) => {
  if (err) {
      console.error("Database connection error:", err);
      return;
  }
  console.log("Connected to Railway MySQL!");
});
//❌❌❌❌❌❌❌❌❌❌❌
const queries = [
  {
    name: "users",
    query: `CREATE TABLE IF NOT EXISTS users (
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      id_number VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      current_department VARCHAR(255) NOT NULL,
      photo_url VARCHAR(255),
      current_semester int,
      role VARCHAR(255) DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  },

  {
    name: "departments",
    query: `CREATE TABLE IF NOT EXISTS departments (
      department_id INT AUTO_INCREMENT PRIMARY KEY,
      department_name VARCHAR(100) NOT NULL,
      department_code VARCHAR(20) UNIQUE NOT NULL,
      department_description TEXT,
      required_skills TEXT,
      career_prospects TEXT
    )`
  },

  {
    name: "courses",
    query: `CREATE TABLE IF NOT EXISTS courses (
      course_id INT AUTO_INCREMENT PRIMARY KEY,
      course_name VARCHAR(255) NOT NULL,
      code VARCHAR(20) UNIQUE NOT NULL,
      credits INT NOT NULL,
      department_id INT NOT NULL,
      year_offered INT NOT NULL,
      semester_offered VARCHAR(20) NOT NULL,
      description TEXT,
      FOREIGN KEY (department_id) REFERENCES departments(department_id) ON DELETE CASCADE ON UPDATE CASCADE
    )`
  },

  {
    name: "prerequisites",
    query: `CREATE TABLE IF NOT EXISTS prerequisites (
      prerequisite_id INT AUTO_INCREMENT PRIMARY KEY,
      course_id INT NOT NULL,
      required_course_id INT NOT NULL,
      minimum_grade VARCHAR(2),
      FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE ON UPDATE CASCADE,
      FOREIGN KEY (required_course_id) REFERENCES courses(course_id) ON DELETE CASCADE ON UPDATE CASCADE
    )`
  },

  {
    name: "study_strategies",
    query: `CREATE TABLE IF NOT EXISTS study_strategies (
      strategy_id INT AUTO_INCREMENT PRIMARY KEY,
      course_id INT NOT NULL,
      study_strategy VARCHAR(255), 
      resources VARCHAR(255),
      submitted_by INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE ON UPDATE CASCADE,
      FOREIGN KEY (submitted_by) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
    )`
  },
  {
    name:"grades",
    query:`CREATE TABLE IF NOT EXISTS grades (
  grade_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  semester VARCHAR(50) NOT NULL,     -- e.g., '1', '2' or 'Fall', 'Spring'
  grade_letter VARCHAR(2) NOT NULL,
  grade_point DECIMAL(3,2) NOT NULL,
  academic_year VARCHAR(10) NOT NULL, -- e.g., '1', '2', '3' or '2023/2024'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE ON UPDATE CASCADE,
  -- CORRECTED UNIQUE CONSTRAINT
  UNIQUE(user_id, course_id, academic_year, semester) 
);
`
  },
  {
    name:"gpas",
    query:`CREATE TABLE IF NOT EXISTS gpas (
  gpa_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  semester VARCHAR(50) NOT NULL,      -- e.g., '1', '2' or 'Fall', 'Spring'
  academic_year VARCHAR(10) NOT NULL, -- e.g., '1', '2', '3' or '2023/2024'
  gpa DECIMAL(3,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  -- CORRECTED UNIQUE CONSTRAINT
  UNIQUE(user_id, academic_year, semester) 
);
`
  }
];

// Execute table creation with logging
queries.forEach(({ name, query }) => {
  pool.query(query, (err, results) => {
    if (err) {
      console.error(`Failed to create '${name}' table:`, err.message);
    } else {
      console.log(`'${name}' table created or already exists.`);
    }
  });
});

module.exports = pool;
