// In-memory "database"
let tasks = [
    {
        id: 1, title: 'Learn REST', priority: 'high', completed: false,
        createdAt: new Date().toISOString()
    }
];
let nextId = 2;

const findTask = (id) => tasks.find(t => t.id === Number(id));

// GET /tasks
const getAllTasks = (req, res) => {
    let result = tasks;
    if (req.query.completed !== undefined)
        result = result.filter(t => String(t.completed) === req.query.completed);
    res.status(200).json({ count: result.length, data: result });
};

// GET /tasks/:id
const getTaskById = (req, res) => {
    const task = findTask(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.status(200).json(task);
};

// POST /tasks
const createTask = (req, res) => {
    const task = {
        id: nextId++,
        title: req.body.title.trim(),
        priority: req.body.priority || 'medium',
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(task);
    res.status(201).json(task);
};

// PUT /tasks/:id
const updateTask = (req, res) => {
    const task = findTask(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (req.body.title !== undefined) task.title = req.body.title.trim();
    if (req.body.priority !== undefined) task.priority = req.body.priority;
    if (req.body.completed !== undefined) task.completed = req.body.completed;

    res.status(200).json(task);
};

// DELETE /tasks/:id
const deleteTask = (req, res) => {
    const index = tasks.findIndex(t => t.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Task not found' });
    tasks.splice(index, 1);
    res.status(204).send();
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };