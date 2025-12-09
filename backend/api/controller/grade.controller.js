const pool = require("../../config/db.config");
require("dotenv").config();

const store = (req, res) => {
    const { user_id, course_id, semester, grade_letter, grade_point, academic_year } = req.body;

    if (!user_id || !course_id || !semester || !grade_letter || !academic_year) { // academic_year is now strictly required
        return res.status(400).json({
            error: "Missing required fields",
            message: "Please provide all required grade information including academic_year"
        });
    }

    const calculatedPoint = grade_point || getGradePoint(grade_letter);

    const sql = `INSERT INTO grades (user_id, course_id, semester, grade_letter, grade_point, academic_year) VALUES (?, ?, ?, ?, ?, ?)`;

    const values = [
        user_id,
        course_id,
        semester, // e.g., '1' or 'Fall'
        grade_letter,
        calculatedPoint,
        academic_year // e.g., '3' or '2023/2024'
    ];

    pool.query(sql, values, (err, result) => {
        if (err) {
            console.error("Database error inserting grade:", err);
            // Check for duplicate entry specifically for the grades table
            if (err.code === 'ER_DUP_ENTRY') {
                 return res.status(409).json({ error: "Duplicate grade entry", message: "This grade for this student, course, semester, and academic year already exists." });
            }
            return res.status(500).json({ error: err, message: "Error saving grade" });
        }

        // After successful grade insert, calculate GPA for the specific academic_year and semester
        const gpaSql = `
            SELECT g.grade_point, c.credits
            FROM grades g
            JOIN courses c ON g.course_id = c.course_id
            WHERE g.user_id = ? AND g.academic_year = ? AND g.semester = ? 
        `; // CORRECTED: Added academic_year to WHERE clause

        // Use academic_year from the request for GPA calculation
        pool.query(gpaSql, [user_id, academic_year, semester], (gpaErr, grades) => {
            if (gpaErr) {
                console.error("Error fetching grades for GPA calculation:", gpaErr);
                // Even if GPA calc fails, the grade was saved. Decide on response.
                // Maybe return success for grade but warning for GPA.
                return res.status(500).json({ 
                    message: "Grade saved, but GPA calculation failed when fetching grades.",
                    gradeId: result.insertId, 
                    error: gpaErr 
                });
            }

            let totalPoints = 0;
            let totalCredits = 0;

            grades.forEach(({ grade_point, credits }) => {
                totalPoints += grade_point * credits;
                totalCredits += credits;
            });

            const calculatedGpa = (totalCredits === 0) ? 0.0 : parseFloat((totalPoints / totalCredits).toFixed(2));

            const upsertGpaSql = `
                INSERT INTO gpas (user_id, academic_year, semester, gpa) 
                VALUES (?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE gpa = VALUES(gpa)
            `; // CORRECTED: Added academic_year to INSERT and UNIQUE key context

            pool.query(upsertGpaSql, [user_id, academic_year, semester, calculatedGpa], (upsertErr) => {
                if (upsertErr) {
                    console.error("Error saving/updating GPA in gpas table:", upsertErr);
                     return res.status(500).json({ 
                        message: "Grade saved, but updating GPA record failed.",
                        gradeId: result.insertId, 
                        error: upsertErr
                    });
                }

                return res.status(200).json({
                    message: "Grade and GPA saved/updated successfully",
                    gradeId: result.insertId,
                    gpa: calculatedGpa
                });
            });
        });
    });
};

// Helper function to calculate grade points if not provided
function getGradePoint(gradeLetter) {
    const gradeMap = {
        'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0,
        'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'D': 1.0, 'F': 0.0
    };
    return gradeMap[gradeLetter.toUpperCase()] || 0.0; // Added toUpperCase for robustness
}

const show = (req, res) => {
    // Consider adding filtering options here, e.g., by user_id, academic_year, semester
    const sql = `SELECT * FROM grades`;
    pool.query(sql, (err, result) => {
        if (err) {
            console.error("Error fetching grades:", err);
            return res.status(500).json({
                error: "Error fetching grades",
                details: err.message
            });
        }
        return res.status(200).json(result);
    });
};

const update = (req, res) => {
    // IMPORTANT: When updating a grade, you might also need to recalculate and update the GPA
    // for the affected semester and academic year. This is not implemented here for brevity
    // but is a crucial consideration for a complete system.

    const { grade_id, user_id, course_id, semester, grade_letter, academic_year } = req.body;
    
    if (!grade_id) {
        return res.status(400).json({ error: "Missing grade_id" });
    }
    if (!user_id || !course_id || !semester || !grade_letter || !academic_year) {
        return res.status(400).json({ error: "Missing required fields for update" });
    }


    const sql = `UPDATE grades SET 
        user_id = ?, 
        course_id = ?, 
        semester = ?, 
        grade_letter = ?, 
        grade_point = ?,
        academic_year = ? 
        WHERE grade_id = ?`;
    
    const values = [
        user_id,
        course_id,
        semester,
        grade_letter,
        getGradePoint(grade_letter),
        academic_year,
        grade_id
    ];

    pool.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error updating grade:", err);
             if (err.code === 'ER_DUP_ENTRY') { // Check for duplicates on update too
                 return res.status(409).json({ error: "Duplicate entry on update", message: "Updating this grade would create a duplicate record based on student, course, semester, and academic year." });
            }
            return res.status(500).json({
                error: "Error updating grade",
                details: err.message
            });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Grade not found or no change made." });
        }

        // TODO: Add GPA recalculation logic here after successful grade update
        // Similar to the logic in the `store` function, fetch grades for
        // user_id, academic_year, semester and update the gpas table.

        return res.status(200).json({
            message: "Grade updated successfully. GPA recalculation might be needed.",
            affectedRows: result.affectedRows
        });
    });
};


module.exports = {
    show,
    store,
    update
};