const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ name: 'Task API', endpoints: ['/tasks', '/tasks/:id', '/health'] });
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/tasks', taskRoutes);   // every route in tasks.js starts with /tasks

app.use(notFound);        // after all routes
app.use(errorHandler);    // must be last

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));