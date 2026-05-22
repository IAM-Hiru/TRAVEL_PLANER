import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import tripsRouter from './routes/trips.js';
import itineraryRouter from './routes/itinerary.js';
import weatherRouter from './routes/weather.js';
import placesRouter from './routes/places.js';
import expensesRouter from './routes/expenses.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', service: 'Smart Travel Planner API' });
});

app.use('/api/trips', tripsRouter);
app.use('/api/itinerary', itineraryRouter);
app.use('/api/weather', weatherRouter);
app.use('/api/places', placesRouter);
app.use('/api/expenses', expensesRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
