import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import db, { initializeDatabase } from './db.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, '../dist')));

app.get('/api/items', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM items ORDER BY id');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Помилка отримання маршрутів' });
    }
});

app.post('/api/items', async (req, res) => {
    const {
        routeNumber,
        startStop,
        startDate,
        travelTime,
        transportType,
        weekend
    } = req.body;

    if (
        typeof routeNumber !== 'string' ||
        typeof startStop !== 'string' ||
        typeof startDate !== 'string' ||
        typeof transportType !== 'string' ||
        !routeNumber.trim() ||
        !startStop.trim() ||
        !startDate.trim() ||
        !transportType.trim() ||
        !travelTime ||
        typeof weekend !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Заповніть усі поля правильно'
        });
    }

    if (
        routeNumber.length > 100 ||
        startStop.length > 100 ||
        transportType.length > 100
    ) {
        return res.status(400).json({
            error: 'Текстове поле не може містити більше 100 символів'
        });
    }

    if (
        [routeNumber, startStop, transportType].some(
            value => value.includes('<') || value.includes('>')
        )
    ) {
        return res.status(400).json({
            error: 'HTML-теги заборонені'
        });
    }

    if (!Number.isFinite(Number(travelTime)) || Number(travelTime) <= 0) {
        return res.status(400).json({
            error: 'Некоректний час поїздки'
        });
    }

    try {
        const result = await db.query(
            `INSERT INTO items (
                "routeNumber", "startStop", "startDate",
                "travelTime", "transportType", weekend
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                routeNumber.trim(),
                startStop.trim(),
                startDate,
                Number(travelTime),
                transportType.trim(),
                weekend
            ]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: 'Помилка додавання маршруту' });
    }
});

app.delete('/api/items/:id', async (req, res) => {
    try {
        const result = await db.query(
            'DELETE FROM items WHERE id = $1',
            [Number(req.params.id)]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: 'Маршрут не знайдено'
            });
        }

        res.json({ ok: true });
    } catch (error) {
        res.status(500).json({ error: 'Помилка видалення маршруту' });
    }
});

app.get('/api/search', async (req, res) => {
    try {
        const q = req.query.q || '';

        const result = await db.query(
            'SELECT * FROM items WHERE "routeNumber" ILIKE $1 ORDER BY id',
            [`%${q}%`]
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Помилка пошуку' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get(/.*/, (req, res, next) => {
    if (req.path.startsWith('/api/')) {
        return next();
    }

    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await initializeDatabase();

        app.listen(PORT, () => {
            console.log(`Сервер запущено на порті ${PORT}`);
        });
    } catch (error) {
        console.error('Помилка запуску сервера:', error);
        process.exit(1);
    }
}

startServer();
