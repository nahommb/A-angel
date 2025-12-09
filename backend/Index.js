const mysql =require("mysql2");
require ("dotenv").config();
const pool = require("./config/db.config");
const express = require("express");
const path = require('path');
const cors = require("cors");
const app = express();
const courseRouter = require("./api/router/course.router");
const departmentRouter = require("./api/router/department.router");
const prerequisiteRouter = require("./api/router/prerequisite.router");
const authRouter = require("./api/router/auth.router");
const studyStrategyRouter = require("./api/router/studystrategy.router");
const gradeRouter=require("./api/router/grade.router")
const mlRouter = require("./api/router/ml.router")
const bodyParser = require("body-parser");
const gpaRouter=require("./api/router/gpa.router")
app.use(express.json())
app.use(cors({
    origin: ["http://localhost:5173", "https://a-plus-angel.vercel.app"],
    credentials: true
  }));
app.use('/uploads', express.static(path.join(process.cwd(), '../backend/uploads')));
app.use(bodyParser.urlencoded({extended:true}));
app.use("/api/course",courseRouter);
app.use("/api/department",departmentRouter);
app.use("/api/prerequisite",prerequisiteRouter);
app.use("/api/auth",authRouter);
app.use("/api/grade",gradeRouter);
app.use("/api/studystrategy",studyStrategyRouter);
app.use("/api/ml", mlRouter);
app.use('/api/gpa',gpaRouter)
app.listen(process.env.PORT,()=>{
    console.log(`listening to port ${process.env.PORT}`);
    })

  app.use(cors({
    origin: ["http://localhost:5173", "https://a-plus-angel.vercel.app"],
  }))