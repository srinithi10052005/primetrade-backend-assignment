const express = require('express');
const router = express.Router();
const taskController = require('../../controllers/taskController');
const { verifyToken, checkRole } = require('../../middleware/authMiddleware');

// All task operations require a validated authentication handshake
router.use(verifyToken);

router.get('/', taskController.getAllTasks);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);

// Role Protection: Only admins can perform deletions
router.delete('/:id', checkRole(['admin']), taskController.deleteTask);

module.exports = router;