const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(express.json());

app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
    });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});