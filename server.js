import express from 'express';
import { getTasks, addTask, markAsComplete, deleteTask, editTask } from './database.js';

const app = express();
app.use(express.json());
const port = 3000;


app.get('/:userId/tasks', async(req, res)=>{
    const userId = req.params.userId;
    const {status} = req.query;

    try{
        const tasks = await getTasks(userId, status);
        res.status(200).json({message: "Successfuly fetched tasks", tasks});

    } catch(err){
        console.error(err);
        res.status(500).json({error: "Internal Server Error"});
    }
});


app.post('/:userId/task', async(req, res)=>{
    const userId = req.params.userId;
    const {title, description, status} = req.body;

    if (typeof title !== 'string' || typeof description !== 'string' || typeof status !== 'string'){
        return res.status(400).json({error: "Bad Input Type"});
    }

    try{
        await addTask(userId, title, description, status)
        res.status(201).json({message: "Task successfuly created"});

    } catch (err){
        console.error(err);
        res.status(500).json({error: "Internal Server Error"});
    }
});


app.put('/:taskId/complete', async(req, res)=>{
    const taskId = req.params.taskId;

    try{
        await markAsComplete(taskId);
        res.status(200).json({message: "Task marked as complete"});

    } catch(err){
        if (err.message === "Task not Found"){
            res.status(404).json({error: err.message});

        } else {
            console.error(err);
            res.status(500).json({error: "Internal Server Error"});
        }
    }
});


app.delete('/:taskId', async(req, res)=>{
    const taskId = req.params.taskId;

    try{
        await deleteTask(taskId);
        res.status(204).end();

    } catch(err){

        if (err.message === "Task not Found"){
            res.status(404).json({error: err.message});

        } else{
            console.error(err);
            res.status(500).json({error: "Internal Server Error"});
        }
    }
});


app.put('/:taskId', async(req, res)=>{
    const taskId = req.params.taskId;
    const {title, description} = req.body;

    if (typeof title !== 'string' || typeof description !== 'string'){
        return res.status(400).json({error: "Bad Input Type"});
    }

    try{
        await editTask(taskId, title, description);
        res.status(200).json({message: "Task Edited Successfuly"});

    } catch(err){
        if (err.message === "Task not Found"){
            res.status(404).json({error: err.message});

        } else {
            console.error(err);
            res.status(500).json({error: "Internal Server Error"});
        }
    }
});


app.listen(port, ()=>{
    console.log(`Server running on http://localhost:${port}`);
})