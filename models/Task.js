const { getDatabaseConnection } = require('../config/db');

const Task = {
    // Regular users see only their tasks
    findAllByUser: async (userId) => {
        const db = await getDatabaseConnection();
        return await db.all('SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    },

    // Admins have absolute visibility across the system
    findAllGlobal: async () => {
        const db = await getDatabaseConnection();
        return await db.all('SELECT tasks.*, users.name as owner_name FROM tasks JOIN users ON tasks.user_id = users.id ORDER BY tasks.created_at DESC');
    },

    findById: async (id) => {
        const db = await getDatabaseConnection();
        return await db.get('SELECT * FROM tasks WHERE id = ?', [id]);
    },

    create: async (userId, title, description) => {
        const db = await getDatabaseConnection();
        const result = await db.run(
            'INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)',
            [userId, title, description]
        );
        return result.lastID;
    },

    update: async (id, title, description, status) => {
        const db = await getDatabaseConnection();
        await db.run(
            'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
            [title, description, status, id]
        );
    },

    delete: async (id) => {
        const db = await getDatabaseConnection();
        await db.run('DELETE FROM tasks WHERE id = ?', [id]);
    }
};

module.exports = Task;