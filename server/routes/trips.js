import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { getSupabaseAdmin } from '../config/supabase.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post(
  '/create',
  [
    body('destination').trim().notEmpty().withMessage('Destination is required'),
    body('days').isInt({ min: 1, max: 30 }),
    body('budget').isFloat({ min: 0 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        destination,
        starting_location,
        travel_date,
        days,
        budget,
        travelers,
        travel_type,
        interests,
        itinerary,
      } = req.body;

      const { data, error } = await getSupabaseAdmin()
        .from('trips')
        .insert({
          user_id: req.user.id,
          destination,
          starting_location: starting_location || null,
          travel_date: travel_date || null,
          days: parseInt(days),
          budget: parseFloat(budget),
          travelers: parseInt(travelers) || 1,
          travel_type: travel_type || 'Solo',
          interests: Array.isArray(interests) ? interests : [interests].filter(Boolean),
          itinerary: itinerary || null,
        })
        .select()
        .single();

      if (error) return res.status(400).json({ error: error.message });
      res.status(201).json({ trip: data });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create trip' });
    }
  }
);

router.get('/', async (req, res) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from('trips')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ error: error.message });
    res.json({ trips: data || [] });
  } catch {
    res.status(500).json({ error: 'Failed to fetch trips' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from('trips')
      .select('*')
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .single();

    if (error || !data) return res.status(404).json({ error: 'Trip not found' });
    res.json({ trip: data });
  } catch {
    res.status(500).json({ error: 'Failed to fetch trip' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const allowed = ['destination', 'starting_location', 'travel_date', 'days', 'budget', 'travelers', 'travel_type', 'interests', 'itinerary'];
    const updates = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    const { data, error } = await getSupabaseAdmin()
      .from('trips')
      .update(updates)
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error || !data) return res.status(404).json({ error: 'Trip not found' });
    res.json({ trip: data });
  } catch {
    res.status(500).json({ error: 'Failed to update trip' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { error } = await getSupabaseAdmin()
      .from('trips')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: 'Trip deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete trip' });
  }
});

export default router;
