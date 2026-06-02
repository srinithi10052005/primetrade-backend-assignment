const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/v1/authRoutes');
const taskRoutes = require('./routes/v1/taskRoutes');

const app = express();

// Universal Middlewares
app.use(cors());
app.use(express.json());

// Mount API Endpoints (v1 Versioned)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// Health Check
app.get('/', (req, res) => {
    res.status(200).json({ status: "success", message: "API is secure and operating." });
});

// 404 Fallback Guard
app.use((req, res, next) => {
    res.status(404).json({ error: "Requested route does not exist." });
});

// Centralized Error-Handling Pipeline
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: "error", error: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running smoothly on http://localhost:${PORT}`);
});