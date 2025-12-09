const pool = require("../../config/db.config");

const getGpaByUser = (req, res) => {
    const userId = req.params.user_id;

    const sql = `SELECT semester, academic_year, gpa FROM gpas WHERE user_id = ? ORDER BY academic_year, semester`;

    pool.query(sql, [userId], (err, results) => {
        if (err) {
            console.error("Error fetching GPA:", err);
            return res.status(500).json({
                error: err,
                message: "Failed to fetch GPA records"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "No GPA records found for this user"
            });
        }

        return res.status(200).json({
            user_id: userId,
            gpa_records: results
        });
    });
};

// Optionally, fetch GPA for a specific semester
const getGpaByUserAndSemester = (req, res) => {
    const { user_id, semester } = req.params;

    const sql = `SELECT semester, academic_year, gpa FROM gpas WHERE user_id = ? AND semester = ?`;

    pool.query(sql, [user_id, semester], (err, results) => {
        if (err) {
            console.error("Error fetching GPA for semester:", err);
            return res.status(500).json({
                error: err,
                message: "Failed to fetch GPA for semester"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "No GPA found for this semester"
            });
        }

        return res.status(200).json({
            user_id,
            semester,
            gpa: results[0]
        });
    });
};

module.exports = {
    getGpaByUser,
    getGpaByUserAndSemester
};
