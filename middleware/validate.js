const PRIORITIES = ['low', 'medium', 'high'];

const validateTask = ({ partial = false } = {}) => (req, res, next) => {
    const body = req.body || {};
    const errors = [];

    if (!partial || body.title !== undefined) {
        if (typeof body.title !== 'string') errors.push('title must be a string');
        else if (body.title.trim().length < 3 || body.title.length > 100)
            errors.push('title must be between 3 and 100 characters');
    }
    if (body.priority !== undefined && !PRIORITIES.includes(body.priority))
        errors.push(`priority must be one of: ${PRIORITIES.join(', ')}`);
    if (body.completed !== undefined && typeof body.completed !== 'boolean')
        errors.push('completed must be true or false');

    if (errors.length)
        return res.status(400).json({ error: 'Validation failed', details: errors });

    next();
};

module.exports = validateTask;