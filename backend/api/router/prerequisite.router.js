const express=require("express");
const { store, show, update, destroy } = require("../controller/prerequisite.controller");
const router=express.Router();
router.post("/",store);
router.get("/",show);
router.put("/:id",update);
router.delete("/:id",destroy);

module.exports=router;