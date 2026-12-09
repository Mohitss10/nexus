
import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

export const PricingSection = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const proPrice = billingCycle === 'monthly' ? '$15' : '$12';

  return (
    <section id="pricing" className="w-full py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <div className="text-center max-w-xl">
          <span className="text-xs tracking-wider uppercase text-primary font-semibold">
            Predictable Plans
          </span>

          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-on-surface font-semibold tracking-tight [text-wrap:balance]">
            Invest in velocity, not multiple seat licenses.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-tertiary">
            Replace 5 distinct $15–$30 SaaS bills with one transparent tier.
          </p>
        </div>

        {/* Billing Cycle Segmented Control */}
        <div
          role="group"
          aria-label="Billing Cycle"
          className="mt-10 p-1 rounded-full bg-surface-container border border-outline-variant/30 flex items-center gap-1"
        >
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-surface-container-highest text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setBillingCycle('yearly')}
            className={`px-5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
              billingCycle === 'yearly'
                ? 'bg-surface-container-highest text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span>Yearly</span>
            <span className="text-[11px] text-primary font-medium">Save 20%</span>
          </button>
        </div>

        {/* Pricing Tier Cards Grid */}
        <div className="mt-14 w-full grid grid-cols-1 gap-8 items-stretch md:grid-cols-2 max-w-4xl mx-auto">

          {/* Tier 1: Free */}
          <div className="p-8 rounded-2xl bg-surface-container border border-outline-variant/25 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg text-on-surface font-semibold">
                Free Tier
              </h3>

              <p className="text-xs sm:text-sm text-tertiary mt-1">
                For small pods and seed startups.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold text-on-surface tabular-nums">
                  $0
                </span>
                <span className="text-xs text-tertiary">/ mo forever</span>
              </div>

              <ul className="mt-8 space-y-3.5 text-sm text-on-surface-variant">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Core collaborative workspace</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Unlimited tasks &amp; kanban sprints</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Up to 10 active team members</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>5 GB document &amp; asset storage</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Community Discord support</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan('Free Tier', billingCycle)}
              className="mt-8 w-full py-2.5 px-4 rounded-lg bg-surface-container-high hover:bg-surface-variant text-center font-display text-sm font-semibold text-on-surface transition-colors cursor-pointer"
            >
              Get Started Free
            </button>
          </div>

          {/* Tier 2: Pro Team */}
          <div className="p-8 rounded-2xl bg-surface-container-high border border-primary/40 shadow-[0_0_40px_rgba(140,128,255,0.14)] flex flex-col justify-between relative md:-translate-y-2">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-primary-container text-on-primary text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap">
              Most Popular
            </div>

            <div>
              <h3 className="font-display text-lg text-on-surface font-semibold">
                Pro Team
              </h3>

              <p className="text-xs sm:text-sm text-tertiary mt-1">
                For growing teams building at high speed.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold text-on-surface tabular-nums">
                  {proPrice}
                </span>

                <span className="text-xs text-tertiary">
                  / user / mo {billingCycle === 'yearly' ? '(billed annually)' : ''}
                </span>
              </div>

              <ul className="mt-8 space-y-3.5 text-sm text-on-surface">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Everything in Free, unlimited members</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-medium text-primary">
                    Ines AI Autonomous Assistant
                  </span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Automated meeting audio diarization</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>250 GB shared encrypted storage</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>Advanced workspace roles &amp; permissions</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan('Pro Team', billingCycle)}
              className="mt-8 w-full py-3 px-4 rounded-lg bg-primary-container hover:opacity-95 text-center font-display text-sm text-on-primary font-semibold shadow-[0_0_20px_rgba(140,128,255,0.35)] transition-all cursor-pointer"
            >
              Start 14-Day Free Trial
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;
