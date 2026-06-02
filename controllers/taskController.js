const Task = require('../models/Task');

exports.getAllTasks = async (req, res, next) => {
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.findAllGlobal(); // Admin looks globally
        } else {
            tasks = await Task.findAllByUser(req.user.id); // User looks scoped
        }
        return res.status(200).json({ status: "success", data: tasks });
    } catch (error) {
        next(error);
    }
};

exports.createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ status: "fail", message: "Task title is required." });
        }

        const taskId = await Task.create(req.user.id, title, description);
        return res.status(201).json({ status: "success", message: "Task added.", data: { taskId, title, description } });
    } catch (error) {
        next(error);
    }
};

exports.updateTask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ status: "fail", message: "Task not found." });
        }

        // Security check: Verify resource ownership (Admins can bypass ownership validation)
        if (task.user_id !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ status: "fail", message: "Forbidden: Access denied." });
        }

        await Task.update(
            req.params.id,
            title || task.title,
            description || task.description,
            status || task.status
        );

        return res.status(200).json({ status: "success", message: "Task modified successfully." });
    } catch (error) {
        next(error);
    }
};

exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ status: "fail", message: "Task not found." });
        }

        // Only system admins are authorized to execute hard deletions
        await Task.delete(req.params.id);
        return res.status(200).json({ status: "success", message: "Task deleted by admin authority." });
    } catch (error) {
        next(error);
    }
};