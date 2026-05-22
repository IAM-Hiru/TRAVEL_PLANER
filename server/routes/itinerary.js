import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticate } from '../middleware/auth.js';
import { generateItineraryWithAI } from '../services/itineraryService.js';
import { getSupabaseAdmin } from '../config/supabase.js';

const router = Router();

router.post(
  '/generate',
  authenticate,
  [
    body('destination').trim().notEmpty(),
    body('days').isInt({ min: 1, max: 14 }),
    body('budget').isFloat({ min: 0 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const itinerary = await generateItineraryWithAI(req.body);

      if (req.body.tripId) {
        await getSupabaseAdmin()
          .from('trips')
          .update({ itinerary })
          .eq('id', req.body.tripId)
          .eq('user_id', req.user.id);
      }

      res.json({ itinerary });
    } catch {
      res.status(500).json({ error: 'Failed to generate itinerary' });
    }
  }
);

export default router;
