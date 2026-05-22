import { useState, useEffect } from 'react';
import { User, Mail, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Profile() {
  const { user, profile, updateProfile, loading: authLoading } = useAuth();
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFullName(profile?.full_name || '');
  }, [profile?.full_name]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ full_name: fullName });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (authLoading) return <LoadingSpinner className="py-20" />;

  return (
    <div className="animate-fade-in max-w-xl space-y-6">
      <div>
        <h1 className="page-title">Profile</h1>
        <p className="mt-1 text-gray-600">Manage your account details</p>
      </div>

      <div className="card">
        <div className="flex items-center gap-4 border-b pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-travel-gradient text-2xl font-bold text-white">
            {(profile?.full_name || user?.email || 'U')[0].toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold">{profile?.full_name || 'Traveler'}</h2>
            <p className="text-gray-500">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div>
            <label className="label">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input className="input-field pl-11" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input className="input-field pl-11 bg-gray-100" value={user?.email || ''} disabled />
            </div>
          </div>
          <div>
            <label className="label">Member Since</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                className="input-field pl-11 bg-gray-100"
                value={profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'}
                disabled
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
