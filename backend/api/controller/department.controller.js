const pool=require("../../config/db.config")
require("dotenv").config();
const store=(req,res)=>{
    const sql =`INSERT INTO departments(department_name,department_code,department_description,required_skills,career_prospects) VALUES (?,?,?,?,?)`;
    const values = [
        req.body.departmentName,
        req.body.departmentCode,
        req.body.description,
        req.body.requiredSkills,
        req.body.careerProspects
          ];
    pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error:err,message:"Error adding department"});
        }
        return res.status(200).json({message: "Department added successfully"});
    });
}
const show=(req,res)=>{
    const sql =`SELECT * FROM departments`;
    pool.query(sql,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error:err,message:"Error fetching departments"});
        }
        return res.status(200).json(result);
    });
}
const update=(req,res)=>{
    const sql =`UPDATE departments SET department_name=?,department_code=?,department_description,required_skills WHERE department_id=?`;
    const values = [
        req.body.department_name,
        req.body.code,
        req.params.id
    ];
    pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error updating department"});
        }
        return res.status(200).json({message: "Department updated successfully"});
    });
}
const destroy=(req,res)=>{
    const sql =`DELETE FROM departments WHERE department_id=?`;
    pool.query(sql,[req.params.id],(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error deleting department"});
        }
        return res.status(200).json({message: "Department deleted successfully"});
    });
}
module.exports={
    store,
    show,
    update,
    destroy
}