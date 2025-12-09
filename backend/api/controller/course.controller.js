const pool=require("../../config/db.config")
require("dotenv").config();
const store=(req,res)=>{
    const sql =`INSERT INTO courses(course_name,code,credits,department_id,year_offered,semester_offered) VALUES (?,?,?,?,?,?)`;
    const values = [
        req.body.courseName,
        req.body.code,
        req.body.credit,
        req.body.departmentId,
        req.body.year,
        req.body.semester
    ];
    pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: err,message:"error adding course"});
        }
        return res.status(200).json({message: "Course added successfully"});
    });
}
const show = (req, res) => {
    const sql = `
      SELECT 
        courses.*, 
        departments.department_name 
      FROM 
        courses
      JOIN 
        departments ON courses.department_id = departments.department_id
    `;
  
    pool.query(sql, (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Error fetching courses with department" });
      }
      return res.status(200).json(result);
    });
  };
  
const update=(req,res)=>{
    const sql =`UPDATE courses SET course_name=?,code=?,credits=?,department=?,year_offered=? WHERE course_id=?`;
    const values = [
        req.body.courseName,
        req.body.code,
        req.body.credit,
        req.body.department,
        req.body.year,
        req.params.id
    ];
    pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error updating course"});
        }
        return res.status(200).json({message: "Course updated successfully"});
    });
}

const destroy=(req,res)=>{
    const sql =`DELETE FROM courses WHERE course_id=?`;
    pool.query(sql,[req.params.id],(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error deleting course"});
        }
        return res.status(200).json({message: "Course deleted successfully"});
    });
}


const getSpecificCourse=(req,res)=>{
    const departmentId = parseInt(req.query.departmentId);
const year = parseInt(req.params.year);
const semester = parseInt(req.params.semester);

let sql;
let values;

if (departmentId === 3) {
  // Freshman: Only get freshman courses (department_id = 3)
  sql = `SELECT * FROM courses WHERE year_offered = ? AND semester_offered = ? AND department_id = ?`;
  values = [year, semester, 3];
} else {
  // Other departments: Get their own + freshman courses
  sql = `SELECT * FROM courses WHERE year_offered = ? AND semester_offered = ? AND department_id IN (?, ?)`;
  values = [year, semester, departmentId, 3];
}

pool.query(sql, values, (err, result) => {
  if (err) {
    console.log(err);
    return res.status(500).json({
      error: err,
      message: "Error fetching courses"
    });
  }
  res.status(200).json(result);
});

}
const getCoursesByYear=(req,res)=>{
    const sql = `SELECT * FROM courses where department_id=?`
    const departmentId = req.params.id;
    pool.query(sql,departmentId,(err,result)=>{
        if(err){
         return res.status(500).json({
            error:err,
            message:"error in selecting course"
         })
        }
        return res.status(200).json(result)
    })
}
const bulkUploadCourses = (req, res) => {
  try {
    const filePath = req.file.path;
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    const sql = `INSERT INTO courses (course_name, code, credits, department_id, year_offered, semester_offered) VALUES ?`;

    const values = sheetData.map(row => [
      row.courseName,
      row.code,
      row.credit,
      row.departmentId,
      row.year,
      row.semester
    ]);

    pool.query(sql, [values], (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Error inserting courses", error: err });
      }
      return res.status(200).json({ message: "Courses uploaded successfully", count: result.affectedRows });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error processing file", error: err });
  }
};
module.exports={
    store,
    show,
    update,
    destroy,
    getSpecificCourse,
    getCoursesByYear
}