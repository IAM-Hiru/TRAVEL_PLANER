import { getSupabaseAdmin, isSupabaseConfigured } from '../config/supabase.js';

export async function authenticate(req, res, next) {
  try {
    if (!isSupabaseConfigured) {
      return res.status(503).json({
        error: 'Server not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in server/.env',
      });
    }

    const supabase = getSupabaseAdmin();
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization token' });
    }

    const token = authHeader.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.user = user;
    req.accessToken = token;
    next();
  } catch (err) {
    res.status(500).json({ error: 'Authentication failed' });
  }
}
