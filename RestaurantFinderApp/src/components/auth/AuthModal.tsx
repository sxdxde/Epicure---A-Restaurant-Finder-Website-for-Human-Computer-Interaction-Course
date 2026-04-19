// AuthModal — Sign in: Email + visible password, Google OAuth, Phone + OTP
// HCI: S4 Closure, S6 Error Prevention, N9 Help Recover from Errors,
//      S7 Locus of Control, N1 Visibility of System Status
// Note: password field uses type="text" deliberately (no masking) per user request
import { useState } from 'react';
import { X, Mail, Phone, ArrowRight, ChevronLeft, Check, Eye, User } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../ui/Button';
import { useUserSession } from '../../context/UserSessionContext';

type AuthMethod = 'email' | 'google' | 'phone';
type PhoneStep  = 'number' | 'otp';

interface AuthModalProps {
  onClose: () => void;
}

// Derive initials from a name or email
function toInitials(name: string, email: string): string {
  if (name.trim()) {
    const parts = name.trim().split(' ');
    return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

export function AuthModal({ onClose }: AuthModalProps) {
  const { signIn } = useUserSession();

  const [method,     setMethod]    = useState<AuthMethod | null>(null);
  const [name,       setName]      = useState('');
  const [email,      setEmail]     = useState('');
  const [password,   setPassword]  = useState('');  // unmasked — stored in session only
  const [phone,      setPhone]     = useState('');
  const [otp,        setOtp]       = useState(['', '', '', '', '', '']);
  const [phoneStep,  setPhoneStep] = useState<PhoneStep>('number');
  const [loading,    setLoading]   = useState(false);
  const [done,       setDone]      = useState(false);
  const [error,      setError]     = useState('');

  const reset = () => {
    setMethod(null); setName(''); setEmail(''); setPassword(''); setPhone('');
    setOtp(['', '', '', '', '', '']); setPhoneStep('number');
    setLoading(false); setDone(false); setError('');
  };

  // ── Email + password sign-in ────────────────────────────────────────────────
  const handleEmailSignIn = async () => {
    if (!email.includes('@')) { setError('Please enter a valid email address.'); return; }
    if (password.length < 1)  { setError('Please enter your password.'); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    // Derive a user object from the fields and store in session
    const displayName = name.trim() || email.split('@')[0];
    signIn({ name: displayName, email, avatarInitials: toInitials(displayName, email) });
    setDone(true);
  };

  // ── Phone OTP ───────────────────────────────────────────────────────────────
  const sendOtp = async () => {
    if (phone.replace(/\D/g, '').length < 7) { setError('Please enter a valid phone number.'); return; }
    setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false); setPhoneStep('otp');
  };

  const verifyOtp = async () => {
    if (otp.join('').length < 6) { setError('Please enter all 6 digits.'); return; }
    setError(''); setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    signIn({ name: 'Guest User', email: phone, avatarInitials: 'GU' });
    setDone(true);
  };

  // ── Google ──────────────────────────────────────────────────────────────────
  const handleGoogleSignIn = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1100));
    setLoading(false);
    signIn({ name: 'Google User', email: 'user@gmail.com', avatarInitials: 'GU' });
    setDone(true);
  };

  const handleOtpInput = (i: number, val: string) => {
    const v = val.replace(/\D/g, '').slice(-1);
    const next = [...otp]; next[i] = v; setOtp(next); setError('');
    if (v && i < 5) (document.getElementById(`otp-${i + 1}`) as HTMLInputElement)?.focus();
  };

  const handleOtpKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0)
      (document.getElementById(`otp-${i - 1}`) as HTMLInputElement)?.focus();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink-primary/20 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-sm bg-white border border-cream-border shadow-modal animate-slide-up z-10 p-8">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-ink-muted hover:text-ink-primary transition-colors"
          aria-label="Close sign in dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Back */}
        {method && !done && (
          <button
            onClick={reset}
            className="flex items-center gap-1 text-xs text-ink-muted hover:text-brand-deep transition-colors mb-6 font-serif tracking-wide"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> All options
          </button>
        )}

        {/* ── Success ──────────────────────────────────────────────────────── */}
        {done ? (
          <div className="text-center py-4 animate-slide-up">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200
                            flex items-center justify-center mx-auto mb-5">
              <Check className="w-7 h-7 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold text-ink-primary mb-2">Welcome to Epicure</h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-6">
              You're signed in. Your preferences and favourites are now saved for this session.
            </p>
            <Button fullWidth onClick={onClose}>Continue to Epicure</Button>
          </div>

        ) : !method ? (
          /* ── Method picker ──────────────────────────────────────────────── */
          <>
            <div className="mb-8">
              <p className="eyebrow mb-3">Welcome to</p>
              <h2 id="auth-title" className="text-3xl font-semibold text-ink-primary tracking-tight">Epicure</h2>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                Sign in to save favourites, manage reservations and unlock curated recommendations.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email + Password */}
              <button
                onClick={() => setMethod('email')}
                className="w-full flex items-center gap-4 px-5 py-4 border border-cream-border
                           hover:border-brand-primary transition-colors duration-200 text-left group"
              >
                <div className="w-9 h-9 bg-cream-surface flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-primary">Continue with Email</p>
                  <p className="text-xs text-ink-muted mt-0.5">Sign in with your email and password</p>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-light group-hover:text-brand-primary transition-colors" />
              </button>

              {/* Google */}
              <button
                onClick={() => { setMethod('google'); handleGoogleSignIn(); }}
                className="w-full flex items-center gap-4 px-5 py-4 border border-cream-border
                           hover:border-brand-primary transition-colors duration-200 text-left group"
              >
                <div className="w-9 h-9 bg-cream-surface flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-primary">Continue with Google</p>
                  <p className="text-xs text-ink-muted mt-0.5">Use your Google account</p>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-light group-hover:text-brand-primary transition-colors" />
              </button>

              {/* Phone */}
              <button
                onClick={() => setMethod('phone')}
                className="w-full flex items-center gap-4 px-5 py-4 border border-cream-border
                           hover:border-brand-primary transition-colors duration-200 text-left group"
              >
                <div className="w-9 h-9 bg-cream-surface flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-primary">Continue with Phone</p>
                  <p className="text-xs text-ink-muted mt-0.5">Receive a one-time code via SMS</p>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-light group-hover:text-brand-primary transition-colors" />
              </button>
            </div>

            <p className="text-xs text-ink-light text-center mt-6 leading-relaxed">
              By continuing you agree to Epicure's Terms of Service and Privacy Policy.
            </p>
          </>

        ) : method === 'email' ? (
          /* ── Email + visible password ──────────────────────────────────── */
          <div className="animate-slide-up">
            <h2 id="auth-title" className="text-2xl font-semibold text-ink-primary mb-1">Sign In</h2>
            <p className="text-sm text-ink-muted mb-6">Enter your credentials to continue.</p>

            <div className="space-y-4">
              {/* Name (optional) */}
              <div>
                <label htmlFor="auth-name" className="eyebrow block mb-2">Name <span className="text-ink-light font-normal normal-case text-xs">(optional)</span></label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                    className="input-field pl-9"
                    autoComplete="name"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="auth-email" className="eyebrow block mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    onKeyDown={e => { if (e.key === 'Enter') handleEmailSignIn(); }}
                    placeholder="your@email.com"
                    className="input-field pl-9"
                    autoFocus
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password — unmasked (type="text") as requested */}
              <div>
                <label htmlFor="auth-password" className="eyebrow block mb-2">Password</label>
                <div className="relative">
                  <Eye className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-light pointer-events-none" />
                  <input
                    id="auth-password"
                    type="text"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    onKeyDown={e => { if (e.key === 'Enter') handleEmailSignIn(); }}
                    placeholder="Enter your password"
                    className="input-field pl-9"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </div>
                <p className="text-xs text-ink-light mt-1.5 font-serif">
                  Password is visible — this is an intentional design choice for demonstration.
                </p>
              </div>

              {error && (
                <p role="alert" className="text-xs text-brand-danger flex items-center gap-1">
                  <span aria-hidden>—</span> {error}
                </p>
              )}

              <Button fullWidth onClick={handleEmailSignIn} loading={loading}
                iconRight={!loading ? <ArrowRight className="w-4 h-4" /> : undefined}>
                Sign In
              </Button>
            </div>
          </div>

        ) : method === 'phone' ? (
          /* ── Phone + OTP ─────────────────────────────────────────────────── */
          <div className="animate-slide-up">
            {phoneStep === 'number' ? (
              <>
                <h2 id="auth-title" className="text-2xl font-semibold text-ink-primary mb-1">Sign in with Phone</h2>
                <p className="text-sm text-ink-muted mb-6">We'll send a 6-digit code via SMS.</p>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="phone-input" className="eyebrow block mb-2">Phone Number</label>
                    <input
                      id="phone-input"
                      type="tel"
                      value={phone}
                      onChange={e => { setPhone(e.target.value); setError(''); }}
                      onKeyDown={e => { if (e.key === 'Enter') sendOtp(); }}
                      placeholder="+1 (555) 000-0000"
                      className="input-field"
                      autoFocus autoComplete="tel"
                    />
                    {error && <p role="alert" className="text-xs text-brand-danger mt-2">— {error}</p>}
                  </div>
                  <Button fullWidth onClick={sendOtp} loading={loading}
                    iconRight={!loading ? <ArrowRight className="w-4 h-4" /> : undefined}>
                    Send Code
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h2 id="auth-title" className="text-2xl font-semibold text-ink-primary mb-1">Enter your code</h2>
                <p className="text-sm text-ink-muted mb-6">
                  Sent to <span className="text-ink-primary font-medium">{phone}</span>
                </p>
                <div className="space-y-5">
                  <div>
                    <p className="eyebrow mb-3">6-Digit Code</p>
                    <div className="flex gap-2" role="group" aria-label="One-time passcode input">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          id={`otp-${i}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleOtpInput(i, e.target.value)}
                          onKeyDown={e => handleOtpKeyDown(i, e)}
                          className={clsx(
                            'w-10 h-12 text-center text-lg font-semibold border font-serif',
                            'focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none',
                            'bg-white text-ink-primary border-cream-border transition-colors',
                          )}
                          aria-label={`Digit ${i + 1}`}
                        />
                      ))}
                    </div>
                    {error && <p role="alert" className="text-xs text-brand-danger mt-2">— {error}</p>}
                  </div>
                  <Button fullWidth onClick={verifyOtp} loading={loading}>Verify &amp; Sign In</Button>
                  <button
                    onClick={() => { setPhoneStep('number'); setOtp(['','','','','','']); setError(''); }}
                    className="w-full text-xs text-ink-muted hover:text-brand-deep transition-colors font-serif"
                  >
                    Resend code
                  </button>
                </div>
              </>
            )}
          </div>

        ) : method === 'google' ? (
          /* ── Google loading ───────────────────────────────────────────────── */
          <div className="text-center py-8 animate-slide-up">
            <div className="w-10 h-10 animate-spin rounded-full border-2 border-brand-primary border-t-transparent mx-auto mb-4" />
            <p className="text-sm text-ink-muted">Connecting to Google…</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
