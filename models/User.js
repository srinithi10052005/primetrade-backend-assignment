const { getDatabaseConnection } = require('../config/db');

const User = {
    findByEmail: async (email) => {
        const db = await getDatabaseConnection();
        return await db.get('SELECT * FROM users WHERE email = ?', [email]);
    },

    create: async (name, email, hashedPassword, role = 'user') => {
        const db = await getDatabaseConnection();
        const result = await db.run(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role]
        );
        return result.lastID;
    }
};

module.exports = User;