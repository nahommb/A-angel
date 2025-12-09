const express = require("express");
const { spawn } = require("child_process");
const path = require("path");
const router = express.Router();

router.post("/department-recommendation", (req, res) => {
    const scriptPath = path.join(__dirname, "../../../ml-models/department-recommender.py");
  
    const pythonExecutable = "C:\\Users\\ousman\\AppData\\Local\\Programs\\Python\\Python313\\python.exe";
    const pythonProcess = spawn(pythonExecutable, [scriptPath]);
  
    pythonProcess.stdin.write(JSON.stringify(req.body));
    pythonProcess.stdin.end();
  
    let result = "";
    let errorOutput = "";
  
    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });
  
    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
      console.error("Python error:", data.toString());
    });
  
    pythonProcess.on("close", (code) => {
      if (code === 0) {
        res.json({ recommendation: result.trim() });
      } else {
        res.status(500).json({ error: "Python script failed", details: errorOutput.trim() });
      }
    });
  
    pythonProcess.on("error", (err) => {
      console.error("Failed to start subprocess:", err);
      res.status(500).json({ error: "Failed to start Python process", details: err.message });
    });
  });

  router.post("/resource-recommendation", (req, res) => {
    const scriptPath = path.join(__dirname, "../../../ml-models/resource_recommender.py");
  
    const pythonExecutable = "C:\\Users\\ousman\\AppData\\Local\\Programs\\Python\\Python313\\python.exe";
    const pythonProcess = spawn(pythonExecutable, [scriptPath]);
  
    pythonProcess.stdin.write(JSON.stringify(req.body));
    pythonProcess.stdin.end();
  
    let result = "";
    let errorOutput = "";
  
    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });
  
    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
      console.error("Python error:", data.toString());
    });
  
    pythonProcess.on("close", (code) => {
      if (code === 0) {
        try {
          const jsonResult = JSON.parse(result);
          res.json(jsonResult);
        } catch (err) {
          res.status(500).json({ error: "Invalid JSON returned from Python script", details: result });
        }
      } else {
        res.status(500).json({ error: "Python script failed", details: errorOutput.trim() });
      }
    });
  
    pythonProcess.on("error", (err) => {
      console.error("Failed to start subprocess:", err);
      res.status(500).json({ error: "Failed to start Python process", details: err.message });
    });
  });
  router.get("/available-courses", (req, res) => {
  const scriptPath = path.join(__dirname, "../../../ml-models/resource_recommender.py");

  const pythonExecutable = "C:\\Users\\ousman\\AppData\\Local\\Programs\\Python\\Python313\\python.exe";
  const pythonProcess = spawn(pythonExecutable, [scriptPath, "--list-courses"]);

  let result = "";
  let errorOutput = "";

  pythonProcess.stdout.on("data", (data) => {
    result += data.toString();
  });

  pythonProcess.stderr.on("data", (data) => {
    errorOutput += data.toString();
    console.error("Python error:", data.toString());
  });

  pythonProcess.on("close", (code) => {
    if (code === 0) {
      try {
        const jsonResult = JSON.parse(result);
        res.json(jsonResult);
      } catch (err) {
        res.status(500).json({ error: "Invalid JSON returned from Python script", details: result });
      }
    } else {
      res.status(500).json({ error: "Python script failed", details: errorOutput.trim() });
    }
  });

  pythonProcess.on("error", (err) => {
    console.error("Failed to start subprocess:", err);
    res.status(500).json({ error: "Failed to start Python process", details: err.message });
  });
});

module.exports = router;
