export function getAuthErrorMessage(error) {
  const msg = (error?.message || '').toLowerCase();

  if (msg.includes('rate limit') || msg.includes('email rate')) {
    return 'Too many emails sent. Wait about 1 hour, try a different email, or turn off "Confirm email" in Supabase (Authentication → Providers → Email).';
  }
  if (msg.includes('already registered') || msg.includes('already been registered')) {
    return 'This email is already registered. Try logging in instead.';
  }
  if (msg.includes('invalid login credentials')) {
    return 'Wrong email or password. If you just signed up, confirm your email or disable email confirmation in Supabase.';
  }
  if (msg.includes('email not confirmed')) {
    return 'Please confirm your email first, or disable "Confirm email" in Supabase for development.';
  }

  return error?.message || 'Authentication failed';
}
