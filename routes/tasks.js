const express = require('express');
const router = express.Router();
const {
    getAllTasks, getTaskById, createTask, updateTask, deleteTask
} = require('../controllers/taskController');
const validateTask = require('../middleware/validate');

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', validateTask(), createTask);
router.put('/:id', validateTask({ partial: true }), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;