
import { useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  CheckCheck,
  ListPlus,
  MessageSquare,
  Rocket,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/nexusData';

export const WorkflowShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const renderStepIcon = (index, isActive) => {
    const colorClass =
      index === 3
        ? 'text-secondary'
        : isActive
          ? 'text-primary'
          : 'text-primary/80';

    switch (index) {
      case 0:
        return <AudioLines className={`w-5 h-5 ${colorClass}`} />;

      case 1:
        return <ListPlus className={`w-5 h-5 ${colorClass}`} />;

      case 2:
        return <MessageSquare className={`w-5 h-5 ${colorClass}`} />;

      default:
        return <Rocket className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section id="solutions" className="w-full py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <div className="text-center max-w-2xl mb-16">
          <span className="text-xs tracking-wider uppercase text-primary font-semibold">
            Unified Lifecycle
          </span>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-on-surface font-semibold tracking-tight [text-wrap:balance]">
            Stop juggling 7 different subscriptions and context switching 40 times a day.
          </h2>

          <p className="mt-4 text-base text-tertiary leading-relaxed">
            See how a raw idea effortlessly navigates from verbal conversation straight into customer
            hands without copy-pasting across disparate SaaS silos.
          </p>
        </div>

        {/* 4-Step Interactive Pipeline */}
        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((step, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`text-left p-6 rounded-xl flex flex-col gap-3 transition-all duration-150 cursor-pointer border ${
                  isActive
                    ? 'bg-surface-container-high border-primary/50 shadow-md'
                    : 'bg-surface-container hover:bg-surface-container-high/70 border-outline-variant/20'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`w-7 h-7 rounded-full text-xs flex items-center justify-center font-bold tabular-nums ${
                      index === 0 || isActive
                        ? 'bg-primary-container text-on-primary'
                        : index === 3
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-container-high text-on-surface'
                    }`}
                  >
                    {step.number}
                  </span>

                  {renderStepIcon(index, isActive)}
                </div>

                <h3 className="font-display text-base text-on-surface mt-2 font-semibold">
                  {step.title}
                </h3>

                <p className="text-xs text-tertiary leading-relaxed">
                  {step.summary}
                </p>

                <div
                  className={`mt-auto pt-3 text-xs font-semibold flex items-center gap-1 ${
                    index === 3 ? 'text-secondary' : 'text-primary'
                  }`}
                >
                  <span>{step.badgeText}</span>

                  {index === 3 ? (
                    <CheckCheck className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Connected Live Artifact Inspection Strip */}
        <div className="mt-6 w-full p-6 rounded-xl bg-surface-container border border-outline-variant/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-primary font-medium">
              <span className="font-mono">Step {activeStep.number}</span>
              <span aria-hidden="true">·</span>
              <span>{activeStep.artifactMeta}</span>
            </div>

            <h4 className="font-display text-base font-semibold text-on-surface">
              {activeStep.artifactTitle}
            </h4>

            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {activeStep.artifactBody}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-variant text-xs font-semibold text-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next Stage</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowShowcase;
