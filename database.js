import {Pool} from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASS,
    database: process.env.DB_DATABASE
});


export const getTasks = async(userId, status)=>{
    let query = 'select taskid, title, description, status from tasks where userid = $1';
    const params = [userId];

    if (status){
        query += ' and status = $2;'
        params.push(status);
    }

    try{
        const result = await pool.query(query, params);
        return result.rows;
        
    } catch(err){
        console.error(err);
        throw err;
    }
};


export const addTask = async(userId, title, description, status)=>{
    const query = 'insert into tasks(userid, title, description, status) values($1, $2, $3, $4);';

    try{
        await pool.query(query, [userId, title, description, status]);

    } catch(err){
        console.error(err);
        throw err;
    }
};


export const markAsComplete = async(taskId)=>{
    const query = "update tasks set status='completed' where taskid=$1;";

    try{
        const result = await pool.query(query, [taskId]);
        
        if (result.rowCount === 0){
            throw new Error("Task not Found"); 
        } 

    } catch(err){

        if (err.message === "Task not Found"){
            throw err;

        } else{
            console.error(err);
            throw err;
        }
    }
};


export const deleteTask = async(taskId)=>{
    const query = 'delete from tasks where taskid=$1;';

    try{
        const result = await pool.query(query, [taskId]);

        if (result.rowCount === 0){
            throw new Error("Task not Found");
        }

    } catch(err){
        
        if (err.message === "Task not Found"){
            throw err;
        } else {
            console.error(err);
            throw err;
        }
    }
};


export const editTask = async(taskId, newTitle, newDescription)=>{
    const query = 'update tasks set title=$1, description=$2 where taskid = $3;';

    try{
        const result = await pool.query(query, [newTitle, newDescription, taskId]);

        if(result.rowCount === 0){
            throw new Error("Task not Found");
        }
    } catch (err){

        if (err.message === "Task not Found"){
            throw err

        } else {
            console.error(err);
            throw err;
        }
    }
};