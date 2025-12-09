// controller/course.upload.controller.js
const multer = require("multer");
const xlsx = require("xlsx");
const db = require("../../config/db.config"); // adjust path as needed

// Multer storage config
const storage = multer.memoryStorage();
const upload = multer({ storage });

const uploadExcel = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded." });

    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    const insertPromises = rows.map(row => {
      const { courseName, code, credit, departmentId, year, semester } = row;

      if (!courseName || !code || !credit || !departmentId || !year || !semester) {
        return Promise.resolve(); // skip if required data is missing
      }

      return db.query(
        "INSERT INTO courses (courseName, code, credit, departmentId, year, semester) VALUES (?, ?, ?, ?, ?, ?)",
        [courseName, code, credit, departmentId, year, semester]
      );
    });

    await Promise.all(insertPromises);
    res.json({ message: "Courses uploaded successfully!" });

  } catch (error) {
    console.error("Excel Upload Error:", error);
    res.status(500).json({ message: "Internal server error during Excel upload." });
  }
};

// Export both controller and multer middleware
module.exports = {
  uploadExcel,
  excelUploadMiddleware: upload.single("excel"),
};
