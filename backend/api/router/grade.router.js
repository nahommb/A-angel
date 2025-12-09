const express=require("express");
const { store, show } = require("../controller/grade.controller");
const { update } = require("../controller/course.controller");
// const { store, show, update, destroy } = require("../controller/department.controller");
const router=express.Router()
router.post("/",store);
router.get("/",show);
router.put("/:id",update);
// router.delete("/:id",destroy);
 module.exports=router;