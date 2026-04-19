// ReservationWizard — implements:
//   • S4 Design Dialogs for Closure: clear "Booking Confirmed" final screen
//   • N1 Visibility: step indicator shows progress at all times
//   • S5 Permit Reversal: Back button available on every step
//   • S6 Error Prevention: required field validation before advancing
//   • N5 Error Prevention: constrained inputs (date picker, dropdown)
//   • N9 Help Recover from Errors: inline field-level error messages
//   • Hick's Law: one decision per wizard step
//   • Power Law of Practice: wizard for infrequent/complex task
//   • S7 Locus of Control: user can exit at any time
//   • Raskin Law 1: progress is preserved between steps
//   • Gestalt Continuity: step bar shows the full flow

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Check, Calendar, Clock, Users, User } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../ui/Button';
import { useToast } from '../../context/ToastContext';
import type { WizardStep, ReservationData } from '../../types';

const TIMES = ['5:30 PM','6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM','9:30 PM'];
const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];

const STEPS: { id: WizardStep; label: string; icon: React.ReactNode }[] = [
  { id: 'date',    label: 'Date',    icon: <Calendar className="w-4 h-4" /> },
  { id: 'time',    label: 'Time',    icon: <Clock className="w-4 h-4" /> },
  { id: 'party',   label: 'Party',   icon: <Users className="w-4 h-4" /> },
  { id: 'confirm', label: 'Details', icon: <User className="w-4 h-4" /> },
  { id: 'success', label: 'Done',    icon: <Check className="w-4 h-4" /> },
];

const STEP_IDS = STEPS.map(s => s.id);

interface ReservationWizardProps {
  restaurantName: string;
  onClose: () => void;
}

const EMPTY: ReservationData = {
  date: '', time: '', partySize: 2, specialRequests: '', name: '', phone: '', email: '',
};

export function ReservationWizard({ restaurantName, onClose }: ReservationWizardProps) {
  const [step, setStep]       = useState<WizardStep>('date');
  const [data, setData]       = useState<ReservationData>(EMPTY);
  const [errors, setErrors]   = useState<Partial<ReservationData>>({});
  const [loading, setLoading] = useState(false);
  const { toast }             = useToast();

  const stepIndex = STEP_IDS.indexOf(step);

  const validate = (): boolean => {
    const errs: Partial<ReservationData> = {};
    if (step === 'date'    && !data.date)  errs.date  = 'Please select a date';
    if (step === 'time'    && !data.time)  errs.time  = 'Please select a time slot';
    if (step === 'confirm') {
      if (!data.name.trim())                  errs.name  = 'Name is required';
      if (!data.email.includes('@'))          errs.email = 'Please enter a valid email';
      if (data.phone.length < 7)              errs.phone = 'Please enter a valid phone number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step === 'confirm') {
      submitReservation();
    } else {
      setStep(STEP_IDS[stepIndex + 1] as WizardStep);
    }
  };

  const back = () => {
    if (stepIndex > 0) setStep(STEP_IDS[stepIndex - 1] as WizardStep);
  };

  const submitReservation = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200)); // simulate network
    setLoading(false);
    setStep('success');
    toast('Reservation confirmed! Check your email for details.', 'success');
  };

  // Minimum date = today (N5 Error Prevention: can't book in the past)
  const today = new Date().toISOString().split('T')[0];

  return (
    // Modal — Gestalt Figure & Ground: overlay dims background
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 font-serif"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wizard-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-primary/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md bg-white border border-cream-border p-6 shadow-modal animate-slide-up z-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 id="wizard-title" className="text-lg font-bold text-ink-primary">Reserve a Table</h2>
            <p className="text-sm text-ink-secondary mt-0.5">{restaurantName}</p>
          </div>
          {/* S7 Locus of Control: always can exit */}
          <button
            onClick={onClose}
            className="p-1.5 text-ink-muted hover:text-ink-primary transition-colors"
            aria-label="Close reservation dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step progress bar — N1 Visibility: user always knows where they are */}
        {/* Gestalt Continuity: connected step line shows the full journey */}
        {step !== 'success' && (
          <div className="flex items-center gap-0 mb-8" role="progressbar"
               aria-valuenow={stepIndex + 1} aria-valuemin={1} aria-valuemax={STEPS.length}
               aria-label={`Step ${stepIndex + 1} of ${STEPS.length}: ${STEPS[stepIndex].label}`}>
            {STEPS.slice(0, -1).map((s, i) => {
              const done    = i < stepIndex;
              const current = s.id === step;
              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className={clsx(
                    'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300',
                    done    ? 'bg-brand-primary text-white'   : '',
                    current ? 'bg-brand-light text-brand-deep border-2 border-brand-primary' : '',
                    !done && !current ? 'bg-cream-surface text-ink-muted border border-cream-border' : '',
                  )}>
                    {done ? <Check className="w-4 h-4" /> : s.icon}
                  </div>
                  {i < STEPS.length - 2 && (
                    <div className={clsx('flex-1 h-px mx-1 transition-all duration-500', done ? 'bg-brand-primary' : 'bg-cream-border')} />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Step content — Hick's Law: one decision at a time ── */}

        {step === 'date' && (
          <StepWrapper label="Choose a date">
            <input
              type="date"
              min={today}
              value={data.date}
              onChange={e => { setData(d => ({ ...d, date: e.target.value })); setErrors({}); }}
              className="input-field"
              aria-label="Reservation date"
              aria-describedby={errors.date ? 'date-error' : undefined}
            />
            {errors.date && <FieldError id="date-error">{errors.date}</FieldError>}
          </StepWrapper>
        )}

        {step === 'time' && (
          <StepWrapper label="Choose a time">
            <div className="grid grid-cols-3 gap-2" role="listbox" aria-label="Available time slots">
              {TIMES.map(t => (
                <button
                  key={t}
                  role="option"
                  aria-selected={data.time === t}
                  onClick={() => { setData(d => ({ ...d, time: t })); setErrors({}); }}
                  className={clsx(
                    'py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-200 min-h-target',
                    data.time === t
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'border-cream-border text-ink-secondary hover:border-brand-primary hover:text-brand-deep bg-white',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            {errors.time && <FieldError>{errors.time}</FieldError>}
          </StepWrapper>
        )}

        {step === 'party' && (
          <StepWrapper label="How many guests?">
            <div className="grid grid-cols-4 gap-2" role="listbox" aria-label="Party size">
              {PARTY_SIZES.map(n => (
                <button
                  key={n}
                  role="option"
                  aria-selected={data.partySize === n}
                  onClick={() => setData(d => ({ ...d, partySize: n }))}
                  className={clsx(
                    'py-3 rounded-xl text-sm font-bold border transition-all duration-200 min-h-target',
                    data.partySize === n
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'border-cream-border text-ink-secondary hover:border-brand-primary hover:text-brand-deep bg-white',
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-muted mt-3">
              For parties larger than 8, please call the restaurant directly.
            </p>
            <textarea
              value={data.specialRequests}
              onChange={e => setData(d => ({ ...d, specialRequests: e.target.value }))}
              placeholder="Special requests (dietary needs, celebrations…)"
              rows={2}
              className="input-field mt-3 resize-none"
              aria-label="Special requests"
            />
          </StepWrapper>
        )}

        {step === 'confirm' && (
          <StepWrapper label="Your details">
            {/* Booking summary — S8 Reduce STM Load: recap all choices */}
            <div className="card p-3 mb-4 bg-brand-light/30 border-brand-primary/20">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: 'Date', value: new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) },
                  { label: 'Time', value: data.time },
                  { label: 'Guests', value: data.partySize },
                ].map(item => (
                  <div key={item.label}>
                    <p className="text-xs text-ink-muted">{item.label}</p>
                    <p className="text-sm font-bold text-ink-primary">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <input
                  type="text"
                  placeholder="Full name *"
                  value={data.name}
                  onChange={e => { setData(d => ({ ...d, name: e.target.value })); setErrors({}); }}
                  className="input-field"
                  aria-label="Full name"
                  aria-required="true"
                />
                {errors.name && <FieldError>{errors.name}</FieldError>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email address *"
                  value={data.email}
                  onChange={e => { setData(d => ({ ...d, email: e.target.value })); setErrors({}); }}
                  className="input-field"
                  aria-label="Email address"
                  aria-required="true"
                />
                {errors.email && <FieldError>{errors.email}</FieldError>}
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone number *"
                  value={data.phone}
                  onChange={e => { setData(d => ({ ...d, phone: e.target.value })); setErrors({}); }}
                  className="input-field"
                  aria-label="Phone number"
                  aria-required="true"
                />
                {errors.phone && <FieldError>{errors.phone}</FieldError>}
              </div>
            </div>
          </StepWrapper>
        )}

        {/* Success screen — S4 Closure: clear task completion state */}
        {step === 'success' && (
          <div className="text-center py-4 animate-slide-up">
            <div className="w-16 h-16 bg-emerald-50 border-2 border-emerald-300
                            flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-ink-primary mb-2">Reservation Confirmed!</h3>
            <p className="text-ink-secondary text-sm mb-1">
              {restaurantName} · {new Date(data.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-ink-secondary text-sm mb-6">{data.time} · {data.partySize} {data.partySize === 1 ? 'guest' : 'guests'}</p>
            <p className="text-xs text-ink-muted mb-8">A confirmation email has been sent to <strong>{data.email}</strong></p>
            <Button fullWidth onClick={onClose}>Done</Button>
          </div>
        )}

        {/* Navigation — S5 Reversal: Back always available */}
        {step !== 'success' && (
          <div className="flex items-center gap-3 mt-6">
            {stepIndex > 0 && (
              <Button variant="ghost" onClick={back} icon={<ChevronLeft className="w-4 h-4" />}>
                Back
              </Button>
            )}
            <Button
              fullWidth
              onClick={next}
              loading={loading}
              iconRight={step !== 'confirm' ? <ChevronRight className="w-4 h-4" /> : undefined}
            >
              {step === 'confirm' ? 'Confirm Reservation' : 'Continue'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function StepWrapper({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-ink-primary">{label}</h3>
      {children}
    </div>
  );
}

function FieldError({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <p id={id} role="alert" className="text-xs text-brand-danger mt-1.5 flex items-center gap-1">
      <span>⚠</span> {children}
    </p>
  );
}
