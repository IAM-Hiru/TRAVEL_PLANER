import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getNearbyPlaces, getHotels } from '../services/placesService.js';

const router = Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const { destination, category, type } = req.query;
    if (!destination) {
      return res.status(400).json({ error: 'Destination is required' });
    }

    if (type === 'hotels') {
      const hotels = await getHotels(destination, req.query.budget);
      return res.json({ hotels });
    }

    const places = await getNearbyPlaces(destination, category);
    res.json({ places });
  } catch {
    res.status(500).json({ error: 'Failed to fetch places' });
  }
});

export default router;
