const express = require("express");
const router = express.Router();
const gpaController = require("../controller/gpa.controller");

// Get all GPA records for a user
router.get("/:user_id", gpaController.getGpaByUser);

// Optionally, get GPA for a specific semester
router.get("/:user_id/:semester", gpaController.getGpaByUserAndSemester);

module.exports = router;
