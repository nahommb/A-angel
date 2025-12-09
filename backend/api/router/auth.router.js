const pool = require("../../config/db.config");
const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const { login, register, getAllUsers, updateUser, deleteUser } = require("../controller/auth.controller");
const authController = require('../controller/auth.controller');
const router = express.Router();
// bcrypt and jwt are used in controller, not directly here.

// Correctly define uploadDirectory. Assuming 'authrouter.js' is in 'backend/routes/',
// this path points to 'project_root/uploads/'.
const uploadDirectory = path.join(
    __dirname,
    "..", // up to 'backend/'
    "..", // up to 'project_root/'
    "uploads"
);

// Ensure the upload directory exists
fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDirectory);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now();
        // Replace spaces with underscores and ensure basic sanitization
        const safeFilename = file.originalname.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9._-]/g, '');
        cb(null, uniqueSuffix + "_" + safeFilename);
    }
});

const profileUpload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Not an image! Please upload an image.'), false);
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 } // Example: 5MB limit
});

router.post("/login", login);
// The 'profilePicture' string MUST match the key used in FormData on the frontend
router.post('/upload', profileUpload.single('profilePicture'), authController.uploadProfile);
router.post('/register', register); // No multer here, filename comes in body
router.get("/", getAllUsers);
router.get("/:id", authController.getUserById);
// 'profilePicture' for updates if a new image is sent
router.put("/:id", profileUpload.single('profilePicture'), authController.updateUser);
router.delete("/:id", deleteUser);

module.exports = router;