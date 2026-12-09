
import { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/nexusData';

const PortraitAvatar = ({ src, alt, initials }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        aria-label={alt}
        className="w-11 h-11 rounded-full bg-surface-container-high border border-outline-variant/50 flex items-center justify-center text-xs font-bold text-primary shrink-0"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="w-11 h-11 rounded-full object-cover border border-outline-variant/40 shrink-0"
    />
  );
};

export const Testimonials = () => {
  return (
    <section className="w-full py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-14">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs tracking-wider uppercase text-primary font-semibold">
            Real Velocity Gains
          </span>

          <h2 className="mt-2 font-display text-3xl sm:text-4xl text-on-surface font-semibold tracking-tight [text-wrap:balance]">
            Loved by high-standard product builders.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-4">
                <div
                  className="flex items-center gap-1 text-primary"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>

                <p className="text-base text-on-surface-variant italic leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <PortraitAvatar
                  src={item.image}
                  alt={item.alt}
                  initials={item.initials}
                />

                <div className="flex flex-col">
                  <span className="font-display text-sm text-on-surface font-semibold">
                    {item.name}
                  </span>

                  <span className="text-xs text-tertiary">
                    {item.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
