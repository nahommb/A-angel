const pool=require("../../config/db.config");
require("dotenv").config();
const store=(req,res)=>{
    const sql =`INSERT INTO study_strategies(course_id,study_strategy,resources,submitted_by) VALUES (?,?,?,?)`;
    const values = [
        req.body.course_id,
        req.body.study_strategy,
        req.body.resource,
        req.body.submitted_by
    ];
     pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error adding study strategy"});
        }
        return res.status(200).json({message: "Study strategy added successfully"});
    });
}

//showing all study strategies suggested for courses and the users who suggested them
const show=(req,res)=>{
    //select strategy and join with course and user
    const sql =`SELECT study_strategies.*,courses.course_name,users.first_name,users.last_name FROM study_strategies JOIN courses ON study_strategies.course_id=courses.course_id JOIN users ON study_strategies.submitted_by=users.user_id`;
    pool.query(sql,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error fetching study strategies"});
        }
        return res.status(200).json(result);
    }
    );
}
//getting suggested resource for single course
const showForSingleCourse=(req,res)=>{
    const sql =`SELECT study_strategies.study_strategy,courses.course_name,users.first_name,users.last_name FROM study_strategies JOIN courses ON study_strategies.course_id=courses.course_id JOIN users ON study_strategies.submitted_by=users.user_id WHERE study_strategies.course_id=?`;
    pool.query(sql,[req.params.id],(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error fetching study strategies"});
        }
        return res.status(200).json(result);
    });
}
const update=(req,res)=>{
    const sql =`UPDATE study_strategies SET course_id=?,study_strategy=?,resources=?,submitted_by=? WHERE study_strategy_id=?`;
    const values = [
        req.body.course_id,
        req.body.study_strategy,
        req.body.resources,
        req.body.submitted_by,
        req.params.id
    ];
    pool.query(sql,values,(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error updating study strategy"});
        }
        return res.status(200).json({message: "Study strategy updated successfully"});
    });
}
const destroy=(req,res)=>{
    const sql =`DELETE FROM study_strategies WHERE study_strategy_id=?`;
    pool.query(sql,[req.params.id],(err,result)=>{
        if(err){
            console.log(err);
            return res.status(500).json({error: "Error deleting study strategy"});
        }
        return res.status(200).json({message: "Study strategy deleted successfully"});
    });
}
module.exports={
    store,
    show,
    update,
    destroy,
    showForSingleCourse
}