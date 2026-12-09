import { useEffect, useState } from 'react';

import { Navbar } from '../components/Navbar';
import { HeroWorkspace } from '../components/HeroWorkspace';
import { LogoStrip } from '../components/LogoStrip';
import { BentoCapabilities } from '../components/BentoCapabilities';
import { WorkflowShowcase } from '../components/WorkflowShowcase';
import { Testimonials } from '../components/Testimonials';
import { PricingSection } from '../components/PricingSection';
import { BottomCta } from '../components/BottomCta';
import { Footer } from '../components/Footer';

import { CommandPaletteModal } from '../components/CommandPaletteModal';

import { InfoModal } from '../components/InfoModal';
import '../styles/index.css';

export default function LandingPage() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupPlan, setSignupPlan] = useState('Free Tier');
  const [activeInfoTopic, setActiveInfoTopic] = useState(null);

  // Command palette keyboard shortcut (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Open signup modal
  const handleOpenSignup = (plan = 'Free Tier') => {
    setSignupPlan(plan);
    setSignupOpen(true);
  };

  // Navigate to landing page sections
  const handleNavigateSection = (sectionId) => {
    const el = document.getElementById(sectionId);

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">

      <Navbar onOpenSignup={handleOpenSignup} />

      <main className="w-full pt-16 flex-1">

  <HeroWorkspace
  onOpenCommandPalette={() => setCommandPaletteOpen(true)}
/>

        <LogoStrip />

        <BentoCapabilities
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        <WorkflowShowcase />

        <Testimonials />

        <PricingSection
          onSelectPlan={(plan) => handleOpenSignup(plan)}
        />

        <BottomCta />

      </main>

      <Footer
        onOpenTopic={(topic) => setActiveInfoTopic(topic)}
        onOpenSignup={handleOpenSignup}
      />

      <CommandPaletteModal
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigateSection={handleNavigateSection}
        onOpenSignup={handleOpenSignup}
      />

      <InfoModal
        topic={activeInfoTopic}
        onClose={() => setActiveInfoTopic(null)}
      />

    </div>
  );
}
