
import { useEffect } from 'react';
import { Check, X } from 'lucide-react';

export const InfoModal = ({ topic, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && topic) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={topic.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-surface-container border border-outline-variant/40 p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-tertiary hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {topic.category}
        </span>

        <h3 className="font-display text-2xl font-semibold text-on-surface mt-1">
          {topic.title}
        </h3>

        <p className="text-sm text-on-surface-variant mt-3 leading-relaxed">
          {topic.summary}
        </p>

        <ul className="mt-6 space-y-3">
          {topic.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-tertiary"
            >
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="mt-8 w-full py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-xs font-semibold text-on-surface transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default InfoModal;
