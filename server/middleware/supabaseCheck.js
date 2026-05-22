import { isSupabaseConfigured } from '../config/supabase.js';

export function requireSupabase(req, res, next) {
  if (!isSupabaseConfigured) {
    return res.status(503).json({
      error: 'Server not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in server/.env',
    });
  }
  next();
}
