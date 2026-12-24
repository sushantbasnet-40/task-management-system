
const Task = require("../models/Task");

// GET: Display all tasks belonging to the logged-in user
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error.message);

    res.status(500).json({
      message: "Failed to retrieve tasks",
    });
  }
};

// POST: Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    if (
      dueDate &&
      (Number.isNaN(Date.parse(dueDate)) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dueDate))
    ) {
      return res.status(400).json({
        message: "Please provide a valid due date",
      });
    }

    const task = await Task.create({
      user: req.user._id,
      title: title.trim(),
      description: description || "",
      dueDate: dueDate || null,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error("Create task error:", error.message);

    res.status(500).json({
      message: "Failed to create task",
    });
  }
};

// PUT: Update task details
const updateTask = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required",
      });
    }

    if (
      dueDate &&
      (Number.isNaN(Date.parse(dueDate)) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dueDate))
    ) {
      return res.status(400).json({
        message: "Please provide a valid due date",
      });
    }

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.title = title.trim();
    task.description = description || "";
    task.dueDate = dueDate || null;

    await task.save();

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    console.error("Update task error:", error.message);

    res.status(500).json({
      message: "Failed to update task",
    });
  }
};

// PATCH: Change task completion status
const updateTaskCompletion = async (req, res) => {
  try {
    const { isCompleted } = req.body;

    if (typeof isCompleted !== "boolean") {
      return res.status(400).json({
        message: "isCompleted must be true or false",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        isCompleted,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task completion status updated",
      task,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    console.error("Update completion error:", error.message);

    res.status(500).json({
      message: "Failed to update task status",
    });
  }
};

// DELETE: Delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task ID",
      });
    }

    console.error("Delete task error:", error.message);

    res.status(500).json({
      message: "Failed to delete task",
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  updateTaskCompletion,
  deleteTask,
};
