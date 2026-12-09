
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export const BottomCta = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section className="w-full py-20 px-6 lg:px-12 bg-surface">
      <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-b from-surface-container to-surface-container-high border border-outline-variant/25 p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col items-center text-center">

        {/* Radiant Radial Glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 blur-3xl pointer-events-none"
        />

        <span className="text-xs tracking-wider uppercase text-primary font-semibold">
          Unify Your Workflow Today
        </span>

        <h2 className="mt-3 font-display text-3xl sm:text-5xl text-on-surface font-semibold tracking-tight max-w-2xl leading-tight [text-wrap:balance]">
          Ready to build faster together?
        </h2>

        <p className="mt-4 text-base sm:text-lg text-tertiary max-w-xl leading-relaxed">
          Join over 4,500 modern product teams who shipped over 250,000 tasks on Nexus this month.
        </p>

        {submittedEmail ? (
          <div className="mt-8 px-5 py-3.5 rounded-xl bg-surface-container-lowest border border-primary/40 flex items-center gap-3 text-sm text-on-surface max-w-lg">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />

            <span>
              Workspace invite dispatched to{' '}
              <strong className="text-primary">{submittedEmail}</strong>. Check your inbox to
              launch Nexus.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col gap-2 w-full max-w-md"
          >
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                aria-label="Work email address"
                placeholder="Enter your work email..."
                required
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant/30 text-on-surface placeholder:text-tertiary text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-all"
              />

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-primary-container text-on-primary font-display text-sm font-semibold hover:opacity-95 shadow-[0_0_20px_rgba(140,128,255,0.35)] shrink-0 whitespace-nowrap transition-all cursor-pointer"
              >
                Get Started
              </button>
            </div>

            {error && (
              <p className="text-xs text-error text-left px-1">
                {error}
              </p>
            )}
          </form>
        )}

        <p className="mt-4 text-xs text-tertiary">
          14-day full feature trial <span aria-hidden="true">·</span> No credit card required
        </p>

      </div>
    </section>
  );
};

export default BottomCta;
