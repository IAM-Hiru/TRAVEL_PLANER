import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { getSupabaseAdmin } from '../config/supabase.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const VALID_CATEGORIES = ['Food', 'Travel', 'Hotel', 'Shopping', 'Other'];

router.use(authenticate);

router.post(
  '/',
  [
    body('trip_id').notEmpty(),
    body('category').isIn(VALID_CATEGORIES),
    body('amount').isFloat({ min: 0.01 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { trip_id, category, amount, note } = req.body;

      const { data: trip } = await getSupabaseAdmin()
        .from('trips')
        .select('id')
        .eq('id', trip_id)
        .eq('user_id', req.user.id)
        .single();

      if (!trip) return res.status(404).json({ error: 'Trip not found' });

      const { data, error } = await getSupabaseAdmin()
        .from('expenses')
        .insert({
          user_id: req.user.id,
          trip_id,
          category,
          amount: parseFloat(amount),
          note: note || null,
        })
        .select()
        .single();

      if (error) return res.status(400).json({ error: error.message });
      res.status(201).json({ expense: data });
    } catch {
      res.status(500).json({ error: 'Failed to add expense' });
    }
  }
);

router.get('/:tripId', async (req, res) => {
  try {
    const { data: trip } = await getSupabaseAdmin()
      .from('trips')
      .select('id, budget')
      .eq('id', req.params.tripId)
      .eq('user_id', req.user.id)
      .single();

    if (!trip) return res.status(404).json({ error: 'Trip not found' });

    const { data, error } = await getSupabaseAdmin()
      .from('expenses')
      .select('*')
      .eq('trip_id', req.params.tripId)
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ error: error.message });

    const total = (data || []).reduce((sum, e) => sum + parseFloat(e.amount), 0);

    res.json({
      expenses: data || [],
      total,
      budget: parseFloat(trip.budget),
      remaining: parseFloat(trip.budget) - total,
      overBudget: total > parseFloat(trip.budget),
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { error } = await getSupabaseAdmin()
      .from('expenses')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: 'Expense deleted' });
  } catch {
    res.status(500).json({ error: 'Failed to delete expense' });
  }
});

export default router;
