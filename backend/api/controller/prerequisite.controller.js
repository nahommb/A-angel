const pool = require("../../config/db.config"); // Assuming this path is correct
require("dotenv").config();

const store = (req, res) => {
    // Keys from frontend payload: course_id, prerequisite_course_id, minimum_grade
    const { course_id, prerequisite_course_id, minimum_grade } = req.body;

    // --- Backend Validation ---
    if (course_id == null || prerequisite_course_id == null || !minimum_grade) {
        return res.status(400).json({ message: "Target Course ID, Prerequisite Course ID, and Minimum Grade are required." });
    }

    const numCourseId = parseInt(course_id, 10);
    const numPrerequisiteCourseId = parseInt(prerequisite_course_id, 10);

    if (isNaN(numCourseId) || isNaN(numPrerequisiteCourseId)) {
        return res.status(400).json({ message: "Invalid Course ID or Prerequisite Course ID. They must be numbers." });
    }

    if (numCourseId === numPrerequisiteCourseId) {
        return res.status(400).json({ message: "A course cannot be a prerequisite for itself." });
    }
    // --- End Backend Validation ---

    // DB column names from your schema: course_id, required_course_id, minimum_grade
    const sql = `INSERT INTO prerequisites(course_id, required_course_id, minimum_grade) VALUES (?, ?, ?)`;
    const values = [
        numCourseId,             // Use parsed integer
        numPrerequisiteCourseId, // Use parsed integer
        minimum_grade            // String is fine for grade
    ];

    pool.query(sql, values, (err, result) => {
        if (err) {
            console.error("DB Error adding prerequisite:", err);
            if (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_NO_REFERENCED_ROW') {
                return res.status(400).json({ message: "Invalid course ID(s) provided. Ensure courses exist.", error: err.sqlMessage });
            }
            if (err.code === 'ER_DUP_ENTRY') { // Assuming you might add a UNIQUE constraint (course_id, required_course_id) later
                return res.status(409).json({ message: "This prerequisite relationship already exists." });
            }
            return res.status(500).json({ error: err, message: "Error adding prerequisite" });
        }
        if (result.affectedRows === 0) {
            return res.status(400).json({ message: "Could not add prerequisite. Please check input."})
        }
        return res.status(201).json({ message: "Prerequisite added successfully", id: result.insertId });
    });
};

const show = (req, res) => {
    // Your show function looks correct based on the schema.
    const sql = `
      SELECT 
        p.prerequisite_id,
        c1.course_id AS course_id,
        c1.course_name AS course_name,
        c1.code AS course_code,  -- Changed from c1.code to c1.course_code if that's the column name
        d1.department_name AS course_department,
        c2.course_id AS actual_required_course_id, -- Renamed to avoid conflict with DB column name
        c2.course_name AS required_course_name,
        c2.code AS required_course_code, -- Changed from c2.code
        d2.department_name AS required_course_department,
        p.minimum_grade
      FROM 
        prerequisites p
      JOIN courses c1 ON p.course_id = c1.course_id
      JOIN departments d1 ON c1.department_id = d1.department_id
      JOIN courses c2 ON p.required_course_id = c2.course_id  -- This 'required_course_id' is the DB column
      JOIN departments d2 ON c2.department_id = d2.department_id
    `;
  
    pool.query(sql, (err, results) => {
      if (err) {
        console.log("Error fetching prerequisites:", err);
        return res.status(500).json({ error: err, message: "Error fetching prerequisites" });
      }
      return res.status(200).json(results);
    });
};
  
const update = (req, res) => {
    const prerequisiteIdToUpdate = parseInt(req.params.id, 10);
    const { course_id, prerequisite_course_id, minimum_grade } = req.body; // Keys from frontend

    // --- Backend Validation ---
    if (isNaN(prerequisiteIdToUpdate)) {
        return res.status(400).json({ message: "Invalid Prerequisite ID in URL." });
    }
    if (course_id == null || prerequisite_course_id == null || !minimum_grade) {
        return res.status(400).json({ message: "Target Course ID, Prerequisite Course ID, and Minimum Grade are required." });
    }

    const numCourseId = parseInt(course_id, 10);
    const numPrerequisiteCourseId = parseInt(prerequisite_course_id, 10);

    if (isNaN(numCourseId) || isNaN(numPrerequisiteCourseId)) {
        return res.status(400).json({ message: "Invalid Course ID or Prerequisite Course ID." });
    }
    if (numCourseId === numPrerequisiteCourseId) {
        return res.status(400).json({ message: "A course cannot be a prerequisite for itself." });
    }
    // --- End Backend Validation ---

    // DB column names from your schema: course_id, required_course_id, minimum_grade
    // SQL typo: prererqusities -> prerequisites
    // SQL syntax: minimum_grade WHERE -> minimum_grade = ? WHERE
    const sql = `UPDATE prerequisites SET course_id = ?, required_course_id = ?, minimum_grade = ? WHERE prerequisite_id = ?`;
    const values = [
        numCourseId,
        numPrerequisiteCourseId,
        minimum_grade,
        prerequisiteIdToUpdate
    ];

    pool.query(sql, values, (err, result) => {
        if (err) {
            console.log("DB Error updating prerequisite:", err);
            return res.status(500).json({ message: "Error updating prerequisite", error: err.sqlMessage });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Prerequisite not found or no changes made." });
        }
        return res.status(200).json({ message: "Prerequisite updated successfully" });
    });
};

const destroy = (req, res) => {
    const prerequisiteIdToDelete = parseInt(req.params.id, 10);

    if (isNaN(prerequisiteIdToDelete)) {
        return res.status(400).json({ message: "Invalid Prerequisite ID in URL." });
    }

    const sql = `DELETE FROM prerequisites WHERE prerequisite_id = ?`;
    pool.query(sql, [prerequisiteIdToDelete], (err, result) => {
        if (err) {
            console.log("DB Error deleting prerequisite:", err);
            return res.status(500).json({ message: "Error deleting prerequisite", error: err.sqlMessage });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Prerequisite not found." });
        }
        return res.status(200).json({ message: "Prerequisite deleted successfully" });
    });
};

module.exports = {
    store,
    show,
    update,
    destroy
};