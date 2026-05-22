import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getWeather } from '../services/weatherService.js';

const router = Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const destination = req.query.destination || req.query.city;
    if (!destination) {
      return res.status(400).json({ error: 'Destination query parameter is required' });
    }

    const weather = await getWeather(destination);
    res.json({ weather });
  } catch {
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

export default router;
