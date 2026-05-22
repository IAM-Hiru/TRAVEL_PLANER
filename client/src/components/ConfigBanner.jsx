import { AlertCircle } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

export default function ConfigBanner() {
  if (isSupabaseConfigured) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
      <AlertCircle className="mr-1 inline h-4 w-4" />
      Supabase not configured. Copy <code className="rounded bg-amber-100 px-1">client/.env.example</code> to{' '}
      <code className="rounded bg-amber-100 px-1">client/.env</code> and add your keys.
    </div>
  );
}
