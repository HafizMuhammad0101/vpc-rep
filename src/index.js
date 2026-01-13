import express from 'express';
import sequelize from './database.js';

const app = express();

app.get('/', (_req, res) => {
    res.send('Hello World!');
});

app.get('/db-test', async (_req, res) => {
    try {
        const [results] = await sequelize.query('SELECT 1 AS result');
        res.json({ dbResult: results[0].result });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'DB query failed' });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    try {
        await sequelize.authenticate();
        console.log('DB connected successfully!');
    } catch (err) {
        console.error('DB connection failed:', err);
    }
    console.log(`Server running on port ${PORT}`);
});
