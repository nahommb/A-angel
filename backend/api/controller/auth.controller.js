const pool = require("../../config/db.config");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path"); // For path manipulation
const fs = require("fs"); // For file system operations like deleting old files
require("dotenv").config();

// --- Multer Configuration is now handled in authrouter.js ---
// Remove storage, fileFilter, and upload definitions from here.

// Handler for the /auth/upload route
const uploadProfile = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded." });
    }
    // Send back only the filename. The full path for DB will be /uploads/filename
    res.status(200).json(req.file.filename);
};

const register = async (req, res) => {
    // Destructure based on how frontend sends data
    const { formData, uploadedFileName } = req.body;

    if (!formData) {
        return res.status(400).json({ message: "Form data is missing." });
    }

    const { firstName, lastName, idNumber, password, currentDepartment, currentSemester, role = 'user' } = formData;
    let photoUrl = null;

    if (uploadedFileName) {
        // Construct the URL path. Static serving will handle '/uploads' route.
        photoUrl = `${uploadedFileName}`;
    }

    // Validate required fields
    if (!firstName || !lastName || !idNumber || !password || !currentDepartment) {
        return res.status(400).json({ message: "All fields (firstName, lastName, idNumber, password, currentDepartment, currentSemester) are required." });
    }


    const selectSql = `SELECT * FROM users WHERE id_number = ?`;
    pool.query(selectSql, [idNumber], (err, result) => {
        if (err) {
            console.error("Error checking user existence:", err);
            return res.status(500).json({ message: "Error checking user existence" });
        }
        if (result.length > 0) {
            return res.status(400).json({ message: "User with this ID number already exists" });
        }

        const saltRounds = 10;
        bcrypt.hash(password, saltRounds, (hashErr, hashedPassword) => {
            if (hashErr) {
                console.error("Error hashing password:", hashErr);
                return res.status(500).json({ message: "Error processing registration" });
            }

            const insertSql = `INSERT INTO users(first_name, last_name, id_number, password_hash, current_department, current_semester, photo_url, role) VALUES (?,?,?,?,?,?,?,?)`;
            const values = [
                firstName,
                lastName,
                idNumber,
                hashedPassword,
                currentDepartment,
                currentSemester,
                photoUrl,
                role
            ];

            pool.query(insertSql, values, (insertErr, insertResult) => {
                if (insertErr) {
                    console.error("Error adding user:", insertErr);
                    // If DB insert fails and a file was uploaded (though for register, it's separate),
                    // you might consider deleting the uploaded file if `uploadedFileName` exists.
                    // For now, this is simpler.
                    return res.status(500).json({ 
                        error:insertErr,
                        message: "Error adding user" });
                }
                return res.status(201).json({ message: "User registered successfully" });
            });
        });
    });
};

const login = async (req, res) => {
    const sql = `SELECT * FROM users WHERE id_number = ?`;
    const values = [req.body.idNumber];

    pool.query(sql, values, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: err, message: "Error fetching user" });
        }
        if (result.length === 0) {
            return res.status(400).json({ message: "User does not exist" });
        }
        const user = result[0];
        bcrypt.compare(req.body.password, user.password_hash, (compareErr, isMatch) => {
            if (compareErr) {
                console.log(compareErr);
                return res.status(500).json({ message: "Error during login" });
            }
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }
            const payload = {
                userId: user.user_id,
                firstName: user.first_name,
                lastName: user.last_name,
                idNumber: user.id_number,
                department: user.current_department,
                role: user.role,
                currentSemester: user.current_semester,
                photoUrl: user.photo_url
            };
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
            res.status(200).json({ message: "Login successful", token: token, user: payload });
        });
    });
};

const updateUser = async (req, res) => {
    const userIdToUpdate = req.params.id;
    const { firstName, lastName, idNumber, currentDepartment, currentSemester, role, existingPhotoUrl } = req.body;
    let newPhotoUrl = existingPhotoUrl || null; // Keep existing if no new file and existingPhotoUrl is provided

    // Path to the root 'uploads' directory (sibling of 'backend')
    // __dirname for controller is 'project_root/backend/controller/'
    const baseUploadsDir = path.join(__dirname, '..', '..', 'uploads');

    if (req.file) { // A new file was uploaded
        newPhotoUrl = `/uploads/${req.file.filename}`;

        // Try to delete the old photo if it exists and is different from a potential default
        if (existingPhotoUrl && existingPhotoUrl !== newPhotoUrl) {
            const oldFilename = existingPhotoUrl.substring("/uploads/".length);
            const oldPhotoPath = path.join(baseUploadsDir, oldFilename);
            fs.unlink(oldPhotoPath, (unlinkErr) => {
                if (unlinkErr && unlinkErr.code !== 'ENOENT') {
                    console.error("Error deleting old profile picture:", unlinkErr);
                } else if (!unlinkErr) {
                    console.log("Old profile picture deleted successfully:", oldPhotoPath);
                }
            });
        }
    }

    const updateSql = `
        UPDATE users SET 
            first_name = ?, 
            last_name = ?, 
            id_number = ?, 
            current_department = ?, 
            current_semester = ?, 
            role = ?,
            photo_url = ? 
        WHERE user_id = ?`;
    const values = [
        firstName, lastName, idNumber, currentDepartment, currentSemester, role,
        newPhotoUrl,
        userIdToUpdate
    ];

    pool.query(updateSql, values, (err, result) => {
        if (err) {
            console.log(err);
            if (req.file && req.file.path) { // If new file was uploaded but DB failed, delete new file
                fs.unlink(req.file.path, (unlinkErr) => {
                    if (unlinkErr) console.error("Error deleting orphaned uploaded file:", unlinkErr);
                });
            }
            return res.status(500).json({ error: err, message: "Error updating user" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found or no data changed" });
        }

        const fetchUpdatedUserSql = `SELECT user_id, first_name, last_name, id_number, current_department, current_semester, role, photo_url FROM users WHERE user_id = ?`;
        pool.query(fetchUpdatedUserSql, [userIdToUpdate], (fetchErr, updatedUserResult) => {
            if (fetchErr || updatedUserResult.length === 0) {
                 return res.status(200).json({ message: "User updated successfully, but failed to fetch updated details." });
            }
            return res.status(200).json({ message: "User updated successfully", user: updatedUserResult[0] });
        });
    });
};


const deleteUser = async (req, res) => {
    const userIdToDelete = req.params.id;

    // Optional: Fetch user to delete their photo
    const selectUserSql = `SELECT photo_url FROM users WHERE user_id = ?`;
    pool.query(selectUserSql, [userIdToDelete], (selectErr, userResult) => {
        if (selectErr) {
            console.error("Error fetching user for deletion:", selectErr);
            // Proceed with deletion anyway or return error? For now, proceed.
        }

        const sql = `DELETE FROM users WHERE user_id = ?`;
        pool.query(sql, [userIdToDelete], (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: err, message: "Error deleting user" });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "User not found" });
            }

            // If user had a photo, delete it
            if (!selectErr && userResult.length > 0 && userResult[0].photo_url) {
                const photoUrl = userResult[0].photo_url;
                const filename = photoUrl.substring("/uploads/".length);
                const baseUploadsDir = path.join(__dirname, '..', '..', 'uploads');
                const photoPath = path.join(baseUploadsDir, filename);

                fs.unlink(photoPath, (unlinkErr) => {
                    if (unlinkErr && unlinkErr.code !== 'ENOENT') {
                        console.error("Error deleting user's profile picture:", unlinkErr);
                    } else if (!unlinkErr) {
                        console.log("User's profile picture deleted successfully:", photoPath);
                    }
                });
            }
            return res.status(200).json({ message: "User deleted successfully" });
        });
    });
};

const getAllUsers = async (req, res) => {
    const sql = `SELECT user_id, first_name, last_name, id_number, current_department, current_semester, role, photo_url, created_at FROM users`;
    pool.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: err, message: "Error fetching users" });
        }
        return res.status(200).json(result);
    });
};

const getUserById = async (req, res) => {
    const sql = `SELECT user_id, first_name, last_name, id_number, current_department, current_semester, role, photo_url, created_at FROM users WHERE user_id = ?`;
    pool.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: err, message: "Error fetching user" });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json(result[0]);
    });
};

module.exports = {
    register,
    login,
    updateUser,
    deleteUser,
    getAllUsers,
    getUserById,
    uploadProfile // Exported handler for /auth/upload
};