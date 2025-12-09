const express = require("express");
const {
  store,
  show,
  update,
  destroy,
  getSpecificCourse,
  getCoursesByYear,
} = require("../controller/course.controller");

const {
  uploadExcel,
  excelUploadMiddleware,
} = require("../controller/course.upload.controller");

const router = express.Router();

router.post("/", store);
router.get("/", show);
router.put("/:id", update);
router.delete("/:id", destroy);
router.get("/:year/:semester", getSpecificCourse);
router.get("/:id", getCoursesByYear);

// Excel Upload Route
router.post("/upload", excelUploadMiddleware, uploadExcel);

module.exports = router;
