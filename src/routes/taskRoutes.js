const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");

const {getPaginatedTasks}=require("../controllers/taskController")

router.get("/", authMiddleware, taskController.getAllTasks);

router.delete("/:id", authMiddleware, taskController.deleteTasks);

router.post("/", authMiddleware, taskController.createTask);

//GET paginated tasks
router.get("/paginated",authMiddleware,getPaginatedTasks)
module.exports = router;
