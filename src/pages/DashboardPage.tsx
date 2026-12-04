import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  UtensilsCrossed,
  Trash2,
  Loader2,
  PackageX,
  Leaf,
  HandPlatter,
  Truck,
  CircleCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { CATEGORIES, STATUSES } from '../lib/donations';
import type { Donation, DonationStatus } from '../lib/donations';

const statusStyles: Record<DonationStatus, string> = {
  available: 'bg-primary-100 text-primary-700',
  claimed: 'bg-amber-100 text-amber-700',
  delivered: 'bg-sky-100 text-sky-700',
};

const categoryIcons: Record<string, typeof UtensilsCrossed> = {
  Produce: Leaf,
  Bakery: HandPlatter,
  'Prepared Meals': UtensilsCrossed,
  Packaged: PackageX,
  Dairy: Truck,
};

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    const fetchDonations = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('donations')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        setLoadError('We could not load your donations. Please refresh the page.');
      } else {
        setDonations(data ?? []);
        setLoadError('');
      }
      setLoading(false);
    };
    fetchDonations();
  }, [user]);

  const stats = useMemo(() => {
    const delivered = donations.filter((d) => d.status === 'delivered').length;
    const available = donations.filter((d) => d.status === 'available').length;
    return {
      total: donations.length,
      delivered,
      available,
      meals: donations.reduce((sum, d) => {
        const match = d.quantity.match(/\d+/);
        return sum + (match ? parseInt(match[0], 10) : 0);
      }, 0),
    };
  }, [donations]);

  const addDonation = (donation: Omit<Donation, 'id' | 'created_at'>) => {
    setDonations((prev) => [
      { ...donation, id: crypto.randomUUID(), created_at: new Date().toISOString() },
      ...prev,
    ]);
  };

  const updateStatus = async (id: string, status: DonationStatus) => {
    const previous = donations;
    setDonations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    );
    const { error } = await supabase
      .from('donations')
      .update({ status })
      .eq('id', id);
    if (error) {
      setDonations(previous);
      setLoadError('Could not update that donation. Please try again.');
    }
  };

  const removeDonation = async (id: string) => {
    const previous = donations;
    setDonations((prev) => prev.filter((d) => d.id !== id));
    const { error } = await supabase.from('donations').delete().eq('id', id);
    if (error) {
      setDonations(previous);
      setLoadError('Could not delete that donation. Please try again.');
    }
  };

  if (authLoading || !user) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-neutral-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-neutral-50 pb-16">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-neutral-900">
              Rescue Dashboard
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
              Welcome back{user.email ? `, ${user.email}` : ''} — here is your
              impact at a glance.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4" />
            New Donation
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Donations', value: stats.total, icon: PackageX, tone: 'bg-primary-100 text-primary-700' },
            { label: 'Available Now', value: stats.available, icon: Truck, tone: 'bg-amber-100 text-amber-700' },
            { label: 'Delivered', value: stats.delivered, icon: CircleCheck, tone: 'bg-sky-100 text-sky-700' },
            { label: 'Meals Tracked', value: stats.meals, icon: UtensilsCrossed, tone: 'bg-accent-100 text-accent-700' },
          ].map(({ label, value, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-3 font-display text-2xl font-bold text-neutral-900">
                {value}
              </p>
              <p className="text-xs text-neutral-500">{label}</p>
            </div>
          ))}
        </div>

        {loadError && (
          <div className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {loadError}
          </div>
        )}

        <div className="mt-10">
          <h2 className="font-display text-xl font-bold text-neutral-900">
            Your Donations
          </h2>
          {loading ? (
            <div className="mt-6 flex justify-center py-16">
              <Loader2 className="h-7 w-7 animate-spin text-primary-600" />
            </div>
          ) : donations.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-3xl border-2 border-dashed border-neutral-200 bg-white py-16 text-center">
              <PackageX className="h-12 w-12 text-neutral-300" />
              <p className="mt-4 font-display text-lg font-semibold text-neutral-900">
                No donations yet
              </p>
              <p className="mt-1 max-w-sm text-sm text-neutral-500">
                Post your first surplus and start rescuing food today.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
              >
                <Plus className="h-4 w-4" />
                Post a Donation
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {donations.map((donation) => (
                <DonationCard
                  key={donation.id}
                  donation={donation}
                  onStatusChange={updateStatus}
                  onDelete={removeDonation}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <NewDonationModal
          onClose={() => setShowForm(false)}
          onCreate={addDonation}
          onError={(msg) => setLoadError(msg)}
        />
      )}

      {!authLoading && !user && (
        <div className="fixed inset-0 z-50" />
      )}
      <Link to="/" className="sr-only">
        Home
      </Link>
    </main>
  );
}

function DonationCard({
  donation,
  onStatusChange,
  onDelete,
}: {
  donation: Donation;
  onStatusChange: (id: string, status: DonationStatus) => void;
  onDelete: (id: string) => void;
}) {
  const Icon = categoryIcons[donation.category] ?? UtensilsCrossed;
  return (
    <article className="group flex flex-col rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[donation.status]}`}
        >
          {donation.status}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-neutral-900">
        {donation.title}
      </h3>
      <p className="mt-1 text-sm text-neutral-500">
        {donation.category} · {donation.quantity}
      </p>
      <p className="mt-2 text-sm text-neutral-600">📍 {donation.location}</p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-5">
        <select
          value={donation.status}
          onChange={(e) => onStatusChange(donation.id, e.target.value as DonationStatus)}
          className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-medium text-neutral-700 outline-none transition-colors focus:border-primary-500"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
        <button
          onClick={() => onDelete(donation.id)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-neutral-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>
    </article>
  );
}

function NewDonationModal({
  onClose,
  onCreate,
  onError,
}: {
  onClose: () => void;
  onCreate: (d: Omit<Donation, 'id' | 'created_at'>) => void;
  onError: (msg: string) => void;
}) {
  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0],
    quantity: '',
    location: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const field =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = 'Give your donation a title.';
    if (!form.quantity.trim()) next.quantity = 'Describe the quantity.';
    if (!form.location.trim()) next.location = 'Add a pickup location.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSaving(true);
    const { data, error } = await supabase
      .from('donations')
      .insert({
        title: form.title.trim(),
        category: form.category,
        quantity: form.quantity.trim(),
        location: form.location.trim(),
      })
      .select()
      .single();
    setSaving(false);
    if (error || !data) {
      onError('Could not save your donation. Please try again.');
      onClose();
      return;
    }
    onCreate(data as Donation);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-neutral-950/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg animate-fade-up rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-neutral-900">
              Post a Donation
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Tell partners what surplus you have.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-neutral-700">
              Title
            </label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={`${field} ${errors.title ? 'border-rose-400' : 'border-neutral-200'}`}
              placeholder="Fresh vegetable platters"
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.title}</p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as typeof CATEGORIES[number],
                  })
                }
                className={`${field} border-neutral-200`}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                Quantity
              </label>
              <input
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className={`${field} ${errors.quantity ? 'border-rose-400' : 'border-neutral-200'}`}
                placeholder="20 meals"
              />
              {errors.quantity && (
                <p className="mt-1.5 text-xs text-rose-600">{errors.quantity}</p>
              )}
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-neutral-700">
              Pickup Location
            </label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className={`${field} ${errors.location ? 'border-rose-400' : 'border-neutral-200'}`}
              placeholder="Main St. Kitchen, back entrance"
            />
            {errors.location && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.location}</p>
            )}
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Post Donation
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-neutral-200 px-6 py-3 font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
