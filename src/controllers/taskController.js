const Task = require("../models/Task");


//getting paginated tasks 
exports.getPaginatedTasks=async(req,res)=>{

    //page and limit from quert,default to 1 &5 

    const page=parseInt(req.query.page) || 1; //current page number
    const limit =parseInt(req.query.limit) || 5//how many per page

    const skip=(page-1) * limit

    try {
        const tasks=await Task.find({owner: req.user.name})
        .skip(skip)
        .limit(limit)

        res.status(200).json({
            page,
            limit,
            tasks,
        })
    } catch (error) {
        res.status(500).json({message:"Error fetching paginated tasks",error})
    }
}

// Create new task
exports.createTask = async (req, res) => {
    const { title, description } = req.body;
    try {
        const newTask = new Task({
            title,
            description,
            owner: req.user.name
        });
        await newTask.save();
        res.status(201).json({
            success: true,
            message: "Task added successfully",
            data: { task: newTask }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error creating task",
            error: err.message
        });
    }
};

// Get all tasks
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ owner: req.user.name });
        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: { tasks }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error fetching tasks",
            error: err.message
        });
    }
};

// Delete task
exports.deleteTasks = async (req, res) => {
    const { id } = req.params;
    try {
        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }
        if (task.owner !== req.user.name) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to delete this task"
            });
        }
        await Task.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Error deleting task",
            error: err.message
        });
    }
    
    //to update the titles or decription of a task
    exports.updateTask=async(req,res)=>{
        const {id}=req.params
        const {title,description,completed}=req.body
        
        try {
            const task=await Task.findByIdAndUpdate(id,{title,description})
            if(!task){
                return res.status(404).json({
                    message:"Task not found"
                })
                res.status(200).json(task)
            }
        } catch (err) {
            
            res.status(500).json({
                message: "Error updating task",
                error: err
        })
    }
}
}