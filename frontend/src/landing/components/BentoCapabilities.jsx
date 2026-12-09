
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileEdit,
  FileText,
  Headphones,
  MessageSquare,
  Mic,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';

import { SEARCH_INDEX } from '../data/nexusData';

const INES_PRESETS = {
  'sprint-retro': {
    command: 'ines query --workspace sprint-retro',
    latency: '120ms',
    answer:
      '"Identified 2 unblocked bottlenecks in PR #421. Transferred assigned reviewer to David K. and bumped deployment status to Ready for Staging."',
    action: 'Automated action executed · PR #421 updated',
  },

  'pr-bottlenecks': {
    command: 'ines inspect --prs open --stale-hours 12',
    latency: '84ms',
    answer:
      '"PR #418 is waiting on edge cookie schema migration. Linked NEX-1042 test suite results and notified Elena Rivera in #sprint-velocity."',
    action: 'Reviewer pinged · Test report attached',
  },

  'velocity-audit': {
    command: 'ines summarize --sprint 14 --metrics',
    latency: '96ms',
    answer:
      '"Cycle time dropped from 2.1 days to 1.4 days across 18 shipped tickets. Meeting-to-ticket conversion averaged 38 seconds."',
    action: 'Sprint 14 executive brief published to Docs',
  },
};

const INES_PRESET_OPTIONS = [
  { key: 'sprint-retro', label: 'Sprint Retro' },
  { key: 'pr-bottlenecks', label: 'PR Bottlenecks' },
  { key: 'velocity-audit', label: 'Velocity Audit' },
];

export const BentoCapabilities = ({ onOpenCommandPalette }) => {
  const [searchFilter, setSearchFilter] = useState('release-cut-v2');
  const [inVoiceChannel, setInVoiceChannel] = useState(false);
  const [inesPreset, setInesPreset] = useState('sprint-retro');
  const [prdCommentOpen, setPrdCommentOpen] = useState(false);
  const [kanbanSynced, setKanbanSynced] = useState(true);

  const filteredSearchResults = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();

    if (!q) return SEARCH_INDEX.slice(0, 2);

    const matches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );

    return (matches.length > 0 ? matches : SEARCH_INDEX).slice(0, 2);
  }, [searchFilter]);

  const activeInes = INES_PRESETS[inesPreset];

  return (
    <section id="features" className="w-full py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs tracking-wider uppercase text-primary font-semibold">
              Uncompromised Architecture
            </span>

            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-on-surface font-semibold tracking-tight [text-wrap:balance]">
              Engineered for teams who measure work in milliseconds.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-tertiary max-w-md leading-relaxed">
            Nexus is not an aggregator of embed frames. It is a single unified data graph linking
            people, code, discussions, and tasks without context leaks.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Card 1: Universal Search */}
          <div className="md:col-span-7 p-8 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 transition-colors duration-150 flex flex-col justify-between group">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors duration-150">
                <Search className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-on-surface font-semibold">
                Universal Search &amp; Cmd+K
              </h3>

              <p className="text-sm text-tertiary leading-relaxed">
                Sub-millisecond fuzzy search indexing documents, pull requests, meeting notes,
                customer feedback, and chat threads instantly. Never ask &ldquo;where was that link
                posted?&rdquo; ever again.
              </p>
            </div>

            {/* Interactive Search Preview */}
            <div className="mt-8 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/20 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 px-3 py-2 rounded bg-surface-container font-mono text-xs">
                <Search className="w-4 h-4 text-primary shrink-0" />

                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  aria-label="Filter workspace search preview"
                  className="bg-transparent text-on-surface font-medium flex-1 focus:outline-none min-w-0"
                  placeholder="Type to filter index..."
                />

                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  className="text-[11px] text-tertiary hover:text-on-surface bg-surface-container-highest px-2 py-0.5 rounded tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
                >
                  0.4ms · Open ⌘K
                </button>
              </div>

              <div className="flex flex-col gap-1 text-xs">
                {filteredSearchResults.map((result, idx) => (
                  <button
                    key={result.id}
                    type="button"
                    onClick={onOpenCommandPalette}
                    className={`flex items-center justify-between p-2 rounded text-left transition-colors cursor-pointer ${
                      idx === 0
                        ? 'bg-surface-container-high/60 text-on-surface'
                        : 'hover:bg-surface-container/50 text-on-surface-variant'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {result.category === 'Chat' ? (
                        <MessageSquare className="w-3.5 h-3.5 text-secondary shrink-0" />
                      ) : (
                        <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
                      )}

                      <span className="truncate">{result.title}</span>
                    </div>

                    <span className="text-[11px] text-tertiary whitespace-nowrap shrink-0 ml-3">
                      {result.meta}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Realtime Chat */}
          <div className="md:col-span-5 p-8 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 transition-colors duration-150 flex flex-col justify-between group">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors duration-150">
                <MessageSquare className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-on-surface font-semibold">
                Built-in Realtime Chat
              </h3>

              <p className="text-sm text-tertiary leading-relaxed">
                Threaded discussions, rich markdown, runnable code blocks, instant voice huddles,
                and zero latency. Replace noisy Slack workspaces with targeted sprint channels.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/20">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-[11px] text-on-primary font-bold shrink-0">
                  MK
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-semibold text-on-surface">Marcus</span>
                  <span className="text-tertiary">·</span>

                  <span className="text-tertiary tabular-nums">
                    {inVoiceChannel
                      ? 'Huddle active (5 in call)'
                      : 'Huddle active (4 in call)'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setInVoiceChannel((prev) => !prev)}
                className={`w-fit px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
                  inVoiceChannel
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-primary-container/20 hover:bg-primary-container/30 text-primary'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />

                <span>
                  {inVoiceChannel
                    ? 'Connected to Voice Channel'
                    : 'Join Voice Channel'}
                </span>
              </button>
            </div>
          </div>

          {/* Card 3: Ines AI */}
          <div
            id="ines-ai"
            className="md:col-span-12 p-8 lg:p-10 rounded-2xl bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-low border border-outline-variant/30 flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="max-w-xl flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Context-Aware Workspace Intelligence</span>
              </div>

              <h3 className="font-display text-2xl lg:text-3xl text-on-surface font-semibold [text-wrap:balance]">
                Ines AI: Not just another chatbot shell.
              </h3>

              <p className="text-sm sm:text-base text-tertiary leading-relaxed">
                Ines reads your actual schema, tracks milestone burndowns, synthesizes meeting audio
                into PR comments, and automatically drafts retrospective summaries based on committed
                code and closed tickets.
              </p>

              <p className="text-xs text-on-surface-variant font-medium pt-1">
                Schema-aware <span aria-hidden="true">·</span> Zero prompt engineering{' '}
                <span aria-hidden="true">·</span> Autonomous summaries
              </p>
            </div>

            {/* AI Dialogue Preview */}
            <div className="w-full lg:w-[500px] p-5 rounded-xl bg-surface-container-lowest border border-outline-variant/25 shadow-xl flex flex-col gap-3">

              {/* Preset Buttons */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-container">
                {INES_PRESET_OPTIONS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => setInesPreset(preset.key)}
                    className={`flex-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      inesPreset === preset.key
                        ? 'bg-surface-container-highest text-primary'
                        : 'text-tertiary hover:text-on-surface'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs bg-surface-container px-3 py-2 rounded-md">
                <span className="text-tertiary font-mono truncate mr-2">
                  {activeInes.command}
                </span>

                <span className="text-primary font-mono font-bold tabular-nums shrink-0">
                  {activeInes.latency}
                </span>
              </div>

              <div className="text-xs text-on-surface space-y-2.5">
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {activeInes.answer}
                </p>

                <div className="p-2.5 rounded bg-surface-container text-xs text-primary font-mono flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 shrink-0" />
                    <span>{activeInes.action}</span>
                  </span>

                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Documents */}
          <div className="md:col-span-6 p-8 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 transition-colors duration-150 flex flex-col justify-between group">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors duration-150">
                <FileEdit className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-on-surface font-semibold">
                Living Documents &amp; PRDs
              </h3>

              <p className="text-sm text-tertiary leading-relaxed">
                Markdown-native spec editor with real-time multiplayer cursors, inline thread
                comments, and bidirectional task linking directly from prose sentences.
              </p>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/20 flex flex-col gap-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-on-surface font-semibold">
                  Elena Rivera is editing paragraph 4
                </span>

                <button
                  type="button"
                  onClick={() => setPrdCommentOpen((prev) => !prev)}
                  className="text-primary hover:underline text-[11px] font-medium cursor-pointer whitespace-nowrap"
                >
                  {prdCommentOpen ? 'Hide Thread' : 'View Thread (2)'}
                </button>
              </div>

              <div className="p-2.5 rounded bg-surface-container text-tertiary italic leading-relaxed">
                &ldquo;All client sessions require mutual TLS handshake before socket connection
                upgrade...&rdquo;
              </div>

              {prdCommentOpen && (
                <div className="p-2.5 rounded bg-surface-container-high text-on-surface-variant flex items-center justify-between gap-2">
                  <span>
                    Marcus: Verified p99 handshake latency is 4.2ms in staging.
                  </span>

                  <span className="font-mono text-primary shrink-0">
                    NEX-1042
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Card 5: Meetings */}
          <div className="md:col-span-6 p-8 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/25 transition-colors duration-150 flex flex-col justify-between group">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors duration-150">
                <Mic className="w-5 h-5" />
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-on-surface font-semibold">
                Synchronized Meetings &amp; Scribe
              </h3>

              <p className="text-sm text-tertiary leading-relaxed">
                Automated video recordings, speaker diarization, and generated action items
                automatically synced to your kanban sprint board before the video call even
                concludes.
              </p>
            </div>

            <div className="mt-8 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <Mic className="w-4 h-4" />
                </div>

                <div className="flex flex-col">
                  <span className="font-display text-xs font-semibold text-on-surface">
                    Auto-Diarization
                  </span>

                  <span className="text-[11px] text-tertiary tabular-nums">
                    3 Speakers Recognized · 98% Accuracy
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setKanbanSynced((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-highest hover:bg-surface-bright text-xs text-primary font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {kanbanSynced ? 'Synced to Kanban' : 'Sync to Kanban'}
                </span>

                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoCapabilities;
