
import { Code2, Network, Share2, Terminal } from 'lucide-react';

const TOPICS = {
  documentation: {
    title: 'Nexus Workspace Documentation',
    category: 'Resources',
    summary:
      'Set up unified sprint boards, encrypted chat channels, living PRDs, and Ines AI workflows in under 5 minutes.',
    details: [
      'Zero-config GitHub & GitLab PR linking directly inside #channels and Kanban tickets.',
      'Keyboard-first navigation via Cmd+K / Ctrl+K across all documents, tasks, and huddle transcripts.',
      'End-to-end encrypted vault cookies with regional edge synchronization.',
    ],
  },

  api: {
    title: 'Nexus Graph API Reference',
    category: 'Developers',
    summary:
      'Query tasks, threads, PRDs, and Ines AI summaries programmatically using typed REST and WebSocket endpoints.',
    details: [
      'Sub-millisecond webhook delivery for sprint state transitions and PR merge events.',
      'Full TypeScript SDK with schema-aware workspace queries.',
      'Scoped workspace bearer tokens with granular read/write audit logging.',
    ],
  },

  changelog: {
    title: 'Release Cut v2.4 Changelog',
    category: 'Product Updates',
    summary:
      'Introducing Ines 2.0 autonomous action synthesis, edge QUIC transport, and 98% accuracy speaker diarization.',
    details: [
      '4.2ms p99 collaborative cursor sync across all Living Documents & PRDs.',
      'Automatic Sprint Retrospective drafting grounded in closed tickets and merged diffs.',
      'One-click Standup Scribe task extraction synced directly to Sprint Kanban.',
    ],
  },

  security: {
    title: 'Security & Compliance Center',
    category: 'Trust',
    summary:
      'Nexus is SOC2 Type II certified with end-to-end encryption in transit and at rest across all workspace surfaces.',
    details: [
      'Mutual TLS handshakes and bounded edge session token rotation.',
      'Zero customer data training: Ines AI executes strictly within your isolated workspace boundary.',
      'SAML SSO, SCIM provisioning, and fine-grained RBAC included for scaling organizations.',
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    category: 'Legal',
    summary:
      'Your workspace records, messages, and meeting transcripts belong exclusively to your organization.',
    details: [
      'We collect only essential account telemetry required to operate and secure your workspace.',
      'Workspace administrators can export or permanently delete organization data at any time.',
      'Zero third-party advertising trackers or behavioral data brokers.',
    ],
  },

  terms: {
    title: 'Terms of Service',
    category: 'Legal',
    summary:
      'Transparent subscription terms backed by a 99.99% Uptime SLA for Pro Team workspaces.',
    details: [
      'Free Tier remains free forever for teams up to 10 active members.',
      '14-day Pro Team trials require no credit card and downgrade gracefully without data loss.',
      'Monthly and annual plans can be adjusted or canceled anytime from workspace billing settings.',
    ],
  },
};

export const Footer = ({ onOpenTopic, onOpenSignup }) => {
  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 text-on-surface-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-16">

          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#product" className="inline-flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary">
                <Network className="w-4 h-4" />
              </span>

              <span className="font-display text-base text-on-surface font-semibold">
                Nexus
              </span>
            </a>

            <p className="text-xs text-tertiary mb-6 leading-relaxed">
              Everything your team needs. One connected workspace for deep collaboration.
            </p>

            <div className="flex items-center gap-2.5 text-tertiary">
              <button
                type="button"
                aria-label="API Reference"
                onClick={() => onOpenTopic(TOPICS.api)}
                className="w-8 h-8 rounded-lg border border-outline-variant/60 flex items-center justify-center hover:text-on-surface hover:border-outline transition-colors cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
              </button>

              <button
                type="button"
                aria-label="Changelog"
                onClick={() => onOpenTopic(TOPICS.changelog)}
                className="w-8 h-8 rounded-lg border border-outline-variant/60 flex items-center justify-center hover:text-on-surface hover:border-outline transition-colors cursor-pointer"
              >
                <Code2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                aria-label="Documentation"
                onClick={() => onOpenTopic(TOPICS.documentation)}
                className="w-8 h-8 rounded-lg border border-outline-variant/60 flex items-center justify-center hover:text-on-surface hover:border-outline transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-4">
              Product
            </h4>

            <ul className="space-y-2.5 text-xs">
              <li><a href="#product" className="hover:text-on-surface transition-colors">Projects</a></li>
              <li><a href="#product" className="hover:text-on-surface transition-colors">Tasks &amp; Kanban</a></li>
              <li><a href="#features" className="hover:text-on-surface transition-colors">Realtime Chat</a></li>
              <li><a href="#features" className="hover:text-on-surface transition-colors">Living Docs</a></li>
              <li><a href="#features" className="hover:text-on-surface transition-colors">Meetings &amp; Scribe</a></li>
              <li>
                <a href="#ines-ai" className="text-primary font-medium hover:underline transition-colors">
                  Ines AI
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-4">
              Solutions
            </h4>

            <ul className="space-y-2.5 text-xs">
              <li><a href="#solutions" className="hover:text-on-surface transition-colors">Startups</a></li>
              <li><a href="#solutions" className="hover:text-on-surface transition-colors">Remote Teams</a></li>
              <li><a href="#solutions" className="hover:text-on-surface transition-colors">Engineering Orgs</a></li>
              <li><a href="#solutions" className="hover:text-on-surface transition-colors">Product Studios</a></li>
              <li><a href="#pricing" className="hover:text-on-surface transition-colors">Pricing Tiers</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-4">
              Resources
            </h4>

            <ul className="space-y-2.5 text-xs">
              <li>
                <button type="button" onClick={() => onOpenTopic(TOPICS.documentation)} className="hover:text-on-surface transition-colors cursor-pointer">
                  Documentation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenTopic(TOPICS.api)} className="hover:text-on-surface transition-colors cursor-pointer">
                  API Reference
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenTopic(TOPICS.changelog)} className="hover:text-on-surface transition-colors cursor-pointer">
                  Changelog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenTopic(TOPICS.security)} className="hover:text-on-surface transition-colors cursor-pointer">
                  Security
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-4">
              Company
            </h4>

            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#features" className="hover:text-on-surface transition-colors">
                  Architecture
                </a>
              </li>
              <li>
                <button type="button" onClick={() => onOpenSignup('Pro Team')} className="hover:text-on-surface transition-colors cursor-pointer">
                  Start Free Trial
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenTopic(TOPICS.changelog)} className="hover:text-on-surface transition-colors cursor-pointer">
                  Release Notes
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenSignup('Enterprise')} className="hover:text-on-surface transition-colors cursor-pointer">
                  Contact Sales
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-tertiary">
          <span>© 2026 Nexus Technologies Inc. All rights reserved.</span>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenTopic(TOPICS.privacy)}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>

            <button
              type="button"
              onClick={() => onOpenTopic(TOPICS.terms)}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Terms of Service
            </button>

            <button
              type="button"
              onClick={() => onOpenTopic(TOPICS.security)}
              className="hover:text-on-surface transition-colors cursor-pointer"
            >
              Security
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
