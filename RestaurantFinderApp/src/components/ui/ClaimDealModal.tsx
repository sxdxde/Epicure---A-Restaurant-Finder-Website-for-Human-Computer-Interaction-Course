// ClaimDealModal — popup shown when user clicks "Claim deal" on any deal card
// HCI: S4 Closure (confirmation code), Cialdini Scarcity (seats left countdown),
//      N1 Visibility (loading state), S6 Error Prevention (validated inputs)
import { useState } from 'react';
import { X, Tag, Clock, Check, ArrowRight, AlertCircle, User, Mail, Phone, Calendar } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../ui/Button';
import { useUserSession } from '../../context/UserSessionContext';

interface DealInfo {
  id: string;
  restaurantName: string;
  cuisine: string;
  heroImage: string;
  title: string;
  description: string;
  discount: string;
  originalPrice?: string;
  dealPrice?: string;
  validUntil: string;
  tag: string;
  seatsLeft?: number;
}

interface ClaimDealModalProps {
  deal: DealInfo;
  onClose: () => void;
}

type Step = 'details' | 'confirm' | 'success';

// Generate a simple alphanumeric claim code
function genCode() {
  return 'EPC-' + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function ClaimDealModal({ deal, onClose }: ClaimDealModalProps) {
  const { user } = useUserSession();

  const [step,   setStep]   = useState<Step>('details');
  const [name,   setName]   = useState(user?.name  ?? '');
  const [email,  setEmail]  = useState(user?.email ?? '');
  const [phone,  setPhone]  = useState('');
  const [date,   setDate]   = useState('');
  const [guests, setGuests] = useState('2');
  const [loading,setLoading]= useState(false);
  const [error,  setError]  = useState('');
  const [code,   setCode]   = useState('');

  const validate = () => {
    if (!name.trim())          { setError('Please enter your name.'); return false; }
    if (!email.includes('@'))  { setError('Please enter a valid email.'); return false; }
    if (!date)                 { setError('Please select a preferred date.'); return false; }
    return true;
  };

  const handleClaim = async () => {
    if (!validate()) return;
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    setCode(genCode());
    setStep('success');
  };

  const TAG_COLOUR: Record<string, string> = {
    Flash:   'text-red-600 bg-red-50 border-red-200',
    Weekend: 'text-blue-700 bg-blue-50 border-blue-200',
    Lunch:   'text-amber-700 bg-amber-50 border-amber-200',
    Members: 'text-brand-deep bg-brand-light/60 border-brand-primary/40',
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-primary/30 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-md bg-white border border-cream-border shadow-modal animate-slide-up z-10 overflow-hidden max-h-[95vh] flex flex-col">

        {/* Hero image strip */}
        <div className="relative h-36 flex-shrink-0 overflow-hidden bg-cream-surface">
          <img src={deal.heroImage} alt={deal.restaurantName} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 left-4 right-10">
            <span className={clsx('text-xs font-medium px-2 py-0.5 border font-serif', TAG_COLOUR[deal.tag] ?? 'text-ink-muted bg-white/80 border-cream-border')}>
              {deal.tag}
            </span>
            <h2 id="claim-title" className="text-white font-semibold text-base mt-1 font-serif leading-snug">
              {deal.title}
            </h2>
            <p className="text-white/70 text-xs font-serif mt-0.5">{deal.restaurantName} · {deal.cuisine}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-7 h-7 bg-black/40 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">

          {step === 'success' ? (
            /* ── Success ─────────────────────────────────────────────────── */
            <div className="text-center py-4 animate-slide-up">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200
                              flex items-center justify-center mx-auto mb-5">
                <Check className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-ink-primary mb-2">Deal Claimed!</h3>
              <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
                Your reservation request has been sent to <strong>{deal.restaurantName}</strong>.
                Show the code below when you arrive.
              </p>

              {/* Claim code */}
              <div className="bg-cream-surface border border-cream-border p-4 mb-6">
                <p className="eyebrow text-xs mb-2">Your Claim Code</p>
                <p className="text-3xl font-semibold text-brand-deep tracking-widest font-mono">{code}</p>
                <p className="text-xs text-ink-muted mt-2 font-serif">Valid for {guests} guest{Number(guests) !== 1 ? 's' : ''} on {date}</p>
              </div>

              {/* Deal summary */}
              <div className="text-left space-y-2 bg-white border border-cream-border p-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-serif">Deal</span>
                  <span className="font-medium text-ink-primary font-serif">{deal.discount}</span>
                </div>
                {deal.dealPrice && (
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-muted font-serif">Price</span>
                    <span className="font-semibold text-brand-deep font-serif">
                      {deal.dealPrice}
                      {deal.originalPrice && <span className="text-ink-light line-through ml-2 font-normal">{deal.originalPrice}</span>}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-serif">Valid</span>
                  <span className="text-ink-primary font-serif">{deal.validUntil}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted font-serif">Confirmation to</span>
                  <span className="text-ink-primary font-serif truncate max-w-[160px]">{email}</span>
                </div>
              </div>

              <Button fullWidth onClick={onClose}>Done</Button>
            </div>

          ) : step === 'details' ? (
            /* ── Details form ───────────────────────────────────────────── */
            <div className="animate-slide-up space-y-5">
              {/* Deal snapshot */}
              <div className="bg-cream-surface border border-cream-border p-4 flex items-center gap-3">
                <Tag className="w-5 h-5 text-brand-primary flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-primary font-serif truncate">{deal.discount}</p>
                  <p className="text-xs text-ink-muted font-serif flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3" /> {deal.validUntil}
                  </p>
                </div>
                {deal.seatsLeft && (
                  <span className="ml-auto text-xs text-red-600 font-medium font-serif whitespace-nowrap">
                    <AlertCircle className="inline w-3 h-3 mr-0.5" />
                    {deal.seatsLeft} left
                  </span>
                )}
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed font-serif">{deal.description}</p>

              <hr className="border-cream-border" />

              {/* Name */}
              <div>
                <label htmlFor="claim-name" className="eyebrow block mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="claim-name"
                    type="text"
                    value={name}
                    onChange={e => { setName(e.target.value); setError(''); }}
                    placeholder="Your name"
                    className="input-field pl-9"
                    autoFocus={!user}
                    autoComplete="name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="claim-email" className="eyebrow block mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="claim-email"
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    placeholder="your@email.com"
                    className="input-field pl-9"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Phone (optional) */}
              <div>
                <label htmlFor="claim-phone" className="eyebrow block mb-2">
                  Phone <span className="text-ink-light font-normal normal-case text-xs">(optional)</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="claim-phone"
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="input-field pl-9"
                    autoComplete="tel"
                  />
                </div>
              </div>

              {/* Date + guests in a row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="claim-date" className="eyebrow block mb-2">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                    <input
                      id="claim-date"
                      type="date"
                      value={date}
                      min={today}
                      onChange={e => { setDate(e.target.value); setError(''); }}
                      className="input-field pl-9 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="claim-guests" className="eyebrow block mb-2">Guests</label>
                  <select
                    id="claim-guests"
                    value={guests}
                    onChange={e => setGuests(e.target.value)}
                    className="input-field text-sm"
                  >
                    {['1','2','3','4','5','6','7','8'].map(n => (
                      <option key={n} value={n}>{n} {n === '1' ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs text-brand-danger flex items-center gap-1 font-serif">
                  <AlertCircle className="w-3.5 h-3.5" /> {error}
                </p>
              )}

              <Button fullWidth onClick={handleClaim} loading={loading}
                iconRight={!loading ? <ArrowRight className="w-4 h-4" /> : undefined}>
                Claim This Deal
              </Button>

              <p className="text-xs text-ink-light text-center font-serif leading-relaxed">
                By claiming, you agree to Epicure's deal terms. The restaurant will confirm your booking via email.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
