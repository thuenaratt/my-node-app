const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint
app.get('/api/status', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT NOW() AS now');
        res.json({ status: 'OK', time: rows[0].now });
    } catch (err) {
        res.status(500).json({ status: 'ERROR', error: err.message });
    }
});

// Serve dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const port = process.env.PORT || 3003;
app.listen(port, () => console.log(`Server running on port ${port}`));
