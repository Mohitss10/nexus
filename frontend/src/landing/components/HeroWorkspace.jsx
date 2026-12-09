
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  ArrowRight,
  Check,
  Code2,
  FileText,
  Kanban,
  Lock,
  MessageSquare,
  Mic,
  Paperclip,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Zap,
  AlertCircle,
  Palette,
  SlidersHorizontal,
  Gauge,
} from 'lucide-react';

import {
  INITIAL_MESSAGES,
  INITIAL_TICKETS,
} from '../data/nexusData';

export const HeroWorkspace = ({ onOpenCommandPalette }) => {
  const [activeTab, setActiveTab] = useState('board');
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [selectedTicketId, setSelectedTicketId] = useState('NEX-1042');
  const [addingTicket, setAddingTicket] = useState(false);
  const [newTicketTitle, setNewTicketTitle] = useState('');

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState('');

  const [diffExpanded, setDiffExpanded] = useState(false);
  const [agentDismissed, setAgentDismissed] = useState(false);

  const [scribeItems, setScribeItems] = useState([
    {
      id: 'sc-1',
      label: 'Action item: Deploy edge cookie fix',
      checked: true,
    },
    {
      id: 'sc-2',
      label: 'Action item: Schedule design review',
      checked: false,
    },
  ]);

  const navigate = useNavigate();

  // Add a new ticket
  const handleAddTicket = (e) => {
    e.preventDefault();

    const trimmed = newTicketTitle.trim();
    if (!trimmed) return;

    const nextNum = 1052 + tickets.length;

    const created = {
      id: `NEX-${nextNum}`,
      title: trimmed,
      meta: 'Just now',
      assignee: 'YO',
      assigneeColor: 'bg-primary-container text-on-primary',
      tagStyle: 'bg-primary/10 text-primary',
      iconName: 'code',
      priority: 'normal',
    };

    setTickets((prev) => [created, ...prev]);
    setSelectedTicketId(created.id);
    setNewTicketTitle('');
    setAddingTicket(false);
  };

  // Send chat message
  const handleSendMessage = (e) => {
    e.preventDefault();

    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      author: 'You',
      initials: 'YO',
      avatarBg: 'bg-primary text-on-primary',
      time: 'Just now',
      body: trimmed,
    };

    const nextMessages = [...messages, userMsg];

    if (trimmed.toLowerCase().includes('@ines')) {
      nextMessages.push({
        id: `msg-ines-${Date.now() + 1}`,
        author: 'Ines AI',
        initials: 'IN',
        avatarBg: 'bg-secondary-container text-on-secondary-container',
        time: 'Just now',
        role: 'Workspace Agent',
        body: 'Indexed your update against Sprint 14. Linked to NEX-1042 and queued staging verification.',
      });
    }

    setMessages(nextMessages);
    setChatInput('');
  };

  // Toggle meeting action items
  const toggleScribeItem = (id) => {
    setScribeItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      )
    );
  };

  // Ticket icons
  const renderTicketIcon = (iconName) => {
    switch (iconName) {
      case 'bolt':
        return <Zap className="w-3.5 h-3.5 text-tertiary" />;

      case 'palette':
        return <Palette className="w-3.5 h-3.5 text-tertiary" />;

      case 'videocam':
        return <Video className="w-3.5 h-3.5 text-tertiary" />;

      default:
        return <Code2 className="w-3.5 h-3.5 text-tertiary" />;
    }
  };

  return (
    <section id="product" className="relative w-full overflow-hidden">
      {/* Subtle Ambient Top Light Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[480px] bg-gradient-to-b from-primary-container/15 via-primary/5 to-transparent blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-14 pb-20 flex flex-col items-center text-center">
        {/* Announcement Link */}
        <a
          href="#ines-ai"
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-variant border border-outline-variant/40 transition-colors duration-150 group mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="text-xs font-medium text-on-surface-variant group-hover:text-on-surface">
            Introducing Ines — Your AI assistant &amp; for smarter teamwork
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:translate-x-0.5 transition-transform duration-150 shrink-0" />
        </a>

        {/* Display Headline */}
        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] tracking-tight max-w-4xl text-on-surface font-semibold leading-[1.1] [text-wrap:balance]">
          Everything your team needs.{' '}
          <span className="block bg-gradient-to-r from-on-surface via-primary to-primary-container bg-clip-text text-transparent">
            One connected workspace.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-tertiary leading-relaxed">
          Nexus replaces fragmented tools by bringing project management, sprint kanban, real-time
          team chat, docs, video meetings, and context-aware AI together into one blazing-fast dark
          interface.
        </p>

        {/* Dual Call to Action Buttons */}
<div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
  <button
    type="button"
    onClick={() => navigate('/register')}
    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:opacity-95 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
  >
    <span>Start Free Workspace</span>
    <ArrowRight className="w-4 h-4" />
  </button>
</div>


        {/* Clean Trust Markers */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-tertiary">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-primary" />
            <span>Free for teams up to 10</span>
          </div>
          <span aria-hidden="true" className="text-outline-variant/60 hidden sm:inline">
            ·
          </span>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-primary" />
            <span className="tabular-nums">Reliable service</span>
          </div>
          <span aria-hidden="true" className="text-outline-variant/60 hidden sm:inline">
            ·
          </span>
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-primary" />
            <span>End-to-end encrypted</span>
          </div>
          <span aria-hidden="true" className="text-outline-variant/60 hidden sm:inline">
            ·
          </span>
          
        </div>

        {/* Hyper-Realistic Interactive Desktop App Window Preview */}
        <div className="mt-14 w-full relative group">
          <div
            aria-hidden="true"
            className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary-container/25 to-secondary/20 rounded-xl blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"
          />

          <div className="relative w-full rounded-xl bg-surface-container-lowest border border-outline-variant/30 shadow-2xl overflow-hidden text-left">
            {/* Window Title Bar */}
            <div className="min-h-11 bg-surface-container px-4 py-2 flex items-center justify-between gap-4 border-b border-outline-variant/25">
              <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-error-container block" />
                <span className="w-3 h-3 rounded-full bg-secondary block" />
                <span className="w-3 h-3 rounded-full bg-primary block" />
              </div>

              {/* Interactive Workspace Tabs */}
              <div
                role="tablist"
                aria-label="Workspace Views"
                className="flex items-center gap-1 overflow-x-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'board'}
                  onClick={() => setActiveTab('board')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'board'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Kanban className="w-3.5 h-3.5 text-primary" />
                  <span>Sprint Board</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'chat'}
                  onClick={() => setActiveTab('chat')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'chat'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-primary" />
                  <span>#sprint-velocity</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'prd'}
                  onClick={() => setActiveTab('prd')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'prd'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  <span>PRD v2.4 Spec</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'huddle'}
                  onClick={() => setActiveTab('huddle')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'huddle'
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Video className="w-3.5 h-3.5 text-primary" />
                  <span>Standup (Huddle)</span>
                </button>
              </div>

              {/* Quick Window Utility */}
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] bg-surface-container-highest hover:bg-surface-bright text-tertiary hover:text-on-surface font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>⌘K for Actions</span>
              </button>
            </div>

            {/* Tab 1: Full 3-Pane Split Workspace (Sprint Board) */}
            {activeTab === 'board' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
                {/* Left Pane: Mini Kanban Column (3 cols) */}
                <div className="lg:col-span-3 bg-surface-container-low p-4 flex flex-col gap-3 border-b lg:border-b-0 lg:border-r border-outline-variant/20">
                  <div className="flex items-center justify-between pb-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-on-surface">In Progress</span>
                      <span className="text-tertiary tabular-nums">· {tickets.length}</span>
                    </div>
                    <button
                      type="button"
                      aria-label="Add sprint ticket"
                      onClick={() => setAddingTicket((prev) => !prev)}
                      className="w-6 h-6 rounded flex items-center justify-center text-tertiary hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {addingTicket && (
                    <form onSubmit={handleAddTicket} className="flex flex-col gap-2 p-2.5 rounded-lg bg-surface-container border border-outline-variant/40">
                      <input
                        type="text"
                        value={newTicketTitle}
                        onChange={(e) => setNewTicketTitle(e.target.value)}
                        placeholder="Ticket summary..."
                        className="w-full px-2.5 py-1.5 rounded bg-surface-container-lowest text-xs text-on-surface placeholder:text-tertiary focus:outline-none focus:ring-1 focus:ring-primary"
                        autoFocus
                      />
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAddingTicket(false)}
                          className="px-2 py-1 text-[11px] text-tertiary hover:text-on-surface cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-2.5 py-1 rounded bg-primary-container text-on-primary text-[11px] font-semibold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </form>
                  )}

                  {tickets.map((ticket) => {
                    const isSelected = selectedTicketId === ticket.id;
                    return (
                      <button
                        type="button"
                        key={ticket.id}
                        onClick={() => setSelectedTicketId(ticket.id)}
                        className={`text-left p-3.5 rounded-lg transition-colors flex flex-col gap-2.5 cursor-pointer border ${
                          isSelected
                            ? 'bg-surface-container-high border-primary/50'
                            : 'bg-surface-container hover:bg-surface-container-high border-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono font-medium ${ticket.tagStyle}`}
                          >
                            {ticket.id}
                          </span>
                          {renderTicketIcon(ticket.iconName)}
                        </div>
                        <p className="font-display text-[13px] leading-snug text-on-surface font-medium">
                          {ticket.title}
                        </p>
                        <div className="flex items-center justify-between w-full text-[11px] text-tertiary pt-1">
                          <span className="flex items-center gap-1">
                            {ticket.priority === 'high' ? (
                              <AlertCircle className="w-3 h-3 text-error" />
                            ) : (
                              <Paperclip className="w-3 h-3 text-primary" />
                            )}
                            <span>{ticket.meta}</span>
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold ${ticket.assigneeColor}`}
                          >
                            {ticket.assignee}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Center Pane: Live Chat Excerpt with Code Snippet (6 cols) */}
                <div className="lg:col-span-6 bg-surface p-5 flex flex-col justify-between">
                  {/* Channel Top Bar */}
                  <div className="flex items-center justify-between bg-surface-container-low/70 px-3 py-2 rounded-lg border border-outline-variant/20">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-tertiary font-bold">#</span>
                      <span className="font-display font-semibold text-on-surface">
                        sprint-velocity
                      </span>
                      <span className="text-xs text-tertiary tabular-nums">· 38 members</span>
                    </div>
                    <div className="flex items-center gap-2 text-tertiary">
                      <button
                        type="button"
                        aria-label="Search channel"
                        onClick={onOpenCommandPalette}
                        className="p-1 hover:text-on-surface transition-colors cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Channel preferences"
                        onClick={() => setActiveTab('chat')}
                        className="p-1 hover:text-on-surface transition-colors cursor-pointer"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Message Stream */}
                  <div className="space-y-4 my-4 overflow-y-auto max-h-[340px] pr-1">
                    {messages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${msg.avatarBg}`}
                        >
                          {msg.initials}
                        </div>
                        <div className="flex flex-col gap-1 min-w-0 flex-1">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-display text-xs font-semibold text-on-surface">
                              {msg.author}
                            </span>
                            <span className="text-[11px] text-tertiary tabular-nums">
                              {msg.time}
                            </span>
                            {msg.role && (
                              <span className="text-[11px] text-primary font-medium">
                                · {msg.role}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            {msg.body}
                          </p>
                          {msg.codeSnippet && (
                            <pre className="mt-1 p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/25 font-mono text-[11px] text-primary overflow-x-auto leading-relaxed">
                              <code>
                                <span className="block text-tertiary">
                                  {msg.codeSnippet.comment}
                                </span>
                                <span className="block">{msg.codeSnippet.line1}</span>
                                <span className="block text-on-surface">
                                  {msg.codeSnippet.line2}
                                </span>
                              </code>
                            </pre>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Chat Composer */}
                  <form
                    onSubmit={handleSendMessage}
                    className="p-2 rounded-lg bg-surface-container-low border border-outline-variant/25 flex items-center justify-between gap-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Reply to #sprint-velocity or mention @ines..."
                      aria-label="Message #sprint-velocity"
                      className="flex-1 bg-transparent px-2 text-xs text-on-surface placeholder:text-tertiary focus:outline-none"
                    />
                    <div className="flex items-center gap-1.5 text-tertiary shrink-0">
                      <button
                        type="button"
                        aria-label="Start voice message"
                        onClick={() => setActiveTab('huddle')}
                        className="p-1 hover:text-on-surface transition-colors cursor-pointer"
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      <button
                        type="submit"
                        aria-label="Send message"
                        className="w-7 h-7 rounded bg-primary-container text-on-primary flex items-center justify-center hover:opacity-95 transition-opacity cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Pane: Ines AI Agent & Scribe (3 cols) */}
                <div className="lg:col-span-3 bg-surface-container-low p-4 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-outline-variant/20">
                  {!agentDismissed ? (
                    <div className="p-3.5 rounded-lg bg-surface-container-highest border border-outline-variant/30 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-primary">
                          <Zap className="w-4 h-4" />
                          <span className="text-xs font-semibold">Ines Autonomous Agent</span>
                        </div>
                      </div>
                      <p className="text-xs text-on-surface leading-snug">
                        &ldquo;Sprint 14 velocity is{' '}
                        <span className="text-primary font-semibold">+18% on target</span>. 3
                        deployment blockers resolved automatically.&rdquo;
                      </p>

                      {diffExpanded && (
                        <div className="mt-1 p-2 rounded bg-surface-container-lowest font-mono text-[10px] space-y-0.5 text-on-surface-variant border border-outline-variant/20">
                          <div className="text-primary">+ edge_cookie_ttl: 3600s</div>
                          <div className="text-primary">+ quic_upgrade: enabled</div>
                          <div className="text-error">- legacy_jwt_poll: 120ms</div>
                        </div>
                      )}

                      <div className="mt-1 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDiffExpanded((prev) => !prev)}
                          className="px-2 py-1 rounded bg-primary/20 hover:bg-primary/30 text-primary text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          {diffExpanded ? 'Hide Diff' : 'View Diff (+344 / -91)'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setAgentDismissed(true)}
                          className="px-2 py-1 rounded bg-surface-container text-tertiary hover:text-on-surface text-[11px] transition-colors cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAgentDismissed(false)}
                      className="p-3 rounded-lg bg-surface-container text-xs text-tertiary hover:text-on-surface text-left transition-colors cursor-pointer"
                    >
                      Ines summary dismissed · Click to restore
                    </button>
                  )}

                  {/* Meeting Scribe Active Status */}
                  <div className="p-3 rounded-lg bg-surface-container flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-on-surface font-semibold">Standup Scribe</span>
                      <span className="font-mono text-tertiary text-[11px] tabular-nums">
                        14:22
                      </span>
                    </div>
                    <div className="text-[11px] text-tertiary space-y-1.5">
                      {scribeItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleScribeItem(item.id)}
                          className="flex items-center gap-2 text-left text-on-surface-variant hover:text-on-surface w-full cursor-pointer"
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 ${
                              item.checked
                                ? 'bg-primary-container border-primary-container text-on-primary'
                                : 'border-outline-variant'
                            }`}
                          >
                            {item.checked && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                          </span>
                          <span className={item.checked ? 'line-through text-tertiary' : ''}>
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cycle Time Efficiency Metric */}
                  <div className="mt-auto p-3 rounded-lg bg-surface-container flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs text-tertiary">
                      <span>Cycle Time Efficiency</span>
                      <span className="text-primary font-bold tabular-nums">1.4 days</span>
                    </div>
                    <svg
                      aria-label="Cycle time efficiency sparkline"
                      className="w-full h-8 text-primary"
                      fill="none"
                      viewBox="0 0 160 30"
                    >
                      <path
                        d="M0 25 L30 18 L60 22 L90 10 L120 14 L160 4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                      <path
                        d="M0 25 L30 18 L60 22 L90 10 L120 14 L160 4 V30 H0 Z"
                        fill="currentColor"
                        fillOpacity="0.1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Focused Chat View */}
            {activeTab === 'chat' && (
              <div className="min-h-[480px] p-6 bg-surface flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between border-b border-outline-variant/25 pb-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-on-surface">
                      #sprint-velocity
                    </h3>
                    <p className="text-xs text-tertiary mt-0.5">
                      Linked to Sprint 14 · 38 active members · End-to-end encrypted
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('board')}
                    className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs font-medium text-on-surface hover:bg-surface-variant cursor-pointer"
                  >
                    Back to Split Board
                  </button>
                </div>

                <div className="space-y-4 overflow-y-auto max-h-[320px] pr-2">
                  {messages.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${msg.avatarBg}`}
                      >
                        {msg.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-semibold text-on-surface">
                            {msg.author}
                          </span>
                          <span className="text-[11px] text-tertiary tabular-nums">{msg.time}</span>
                        </div>
                        <p className="text-sm text-on-surface-variant mt-0.5">{msg.body}</p>
                        {msg.codeSnippet && (
                          <pre className="mt-2 p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/25 font-mono text-xs text-primary overflow-x-auto">
                            <code>
                              {msg.codeSnippet.comment}
                              {'\n'}
                              {msg.codeSnippet.line1}
                              {'\n'}
                              {msg.codeSnippet.line2}
                            </code>
                          </pre>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Send message to #sprint-velocity (try mentioning @ines)..."
                    className="flex-1 bg-transparent px-2 text-sm text-on-surface placeholder:text-tertiary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-md bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              </div>
            )}

            {/* Tab 3: PRD v2.4 Spec */}
            {activeTab === 'prd' && (
              <div className="min-h-[480px] p-6 sm:p-8 bg-surface flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/25 pb-4">
                  <div>
                    <div className="text-xs text-primary font-medium">
                      Living Spec · Last edited by Elena Rivera 2m ago
                    </div>
                    <h3 className="font-display text-xl font-semibold text-on-surface mt-1">
                      PRD v2.4 — Edge Authentication &amp; QUIC Transport
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-tertiary bg-surface-container-high px-2.5 py-1 rounded">
                    Linked: NEX-1042
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                  <div className="md:col-span-2 space-y-4 text-sm text-on-surface-variant leading-relaxed">
                    <p>
                      <strong className="text-on-surface">1. Overview:</strong> All collaborative
                      sessions upgrade from standard HTTP/2 polling to edge-terminated QUIC streams
                      when the client presents a verified vault session cookie.
                    </p>
                    <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30">
                      <div className="text-xs font-semibold text-primary mb-1">
                        Inline Spec Requirement · Paragraph 4
                      </div>
                      <p className="text-xs italic text-on-surface">
                        &ldquo;All client sessions require mutual TLS handshake before socket
                        connection upgrade, bounded by a 3600s edge rotation window.&rdquo;
                      </p>
                    </div>
                    <p>
                      <strong className="text-on-surface">2. Rollout Gate:</strong> Staging p99
                      sync latency must remain below 5.0ms across all regional edge nodes prior to
                      automated changelog publication.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col gap-3">
                    <h4 className="font-display text-xs font-semibold text-on-surface">
                      Bidirectional Links
                    </h4>
                    <div className="p-3 rounded-lg bg-surface-container text-xs space-y-1">
                      <div className="font-mono text-primary">NEX-1042</div>
                      <div className="text-on-surface font-medium">
                        Refactor Auth session tokens
                      </div>
                      <div className="text-tertiary">Status: In Progress</div>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-container text-xs space-y-1">
                      <div className="font-mono text-secondary">PR #421</div>
                      <div className="text-on-surface font-medium">Edge QUIC upgrade path</div>
                      <div className="text-tertiary">Checks: 14 / 14 passing</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Standup Huddle */}
            {activeTab === 'huddle' && (
              <div className="min-h-[480px] p-6 sm:p-8 bg-surface flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/25 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-on-surface">
                      Engineering Standup Huddle
                    </h3>
                    <p className="text-xs text-tertiary mt-0.5 tabular-nums">
                      3 Speakers Recognized · 14:22 elapsed · Synced to Sprint 14 Board
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('board')}
                    className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold cursor-pointer"
                  >
                    View Synced Board
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { initials: 'ER', name: 'Elena Rivera', role: 'Lead Eng', status: 'Speaking' },
                    { initials: 'MK', name: 'Marcus Vance', role: 'Systems Eng', status: 'Muted' },
                    { initials: 'SC', name: 'Sophia Chen', role: 'Product Design', status: 'Listening' },
                  ].map((participant) => (
                    <div
                      key={participant.initials}
                      className="p-5 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col items-center justify-center gap-3 min-h-[160px]"
                    >
                      <div className="w-12 h-12 rounded-full bg-primary-container/25 border border-primary/40 text-primary flex items-center justify-center font-display font-bold">
                        {participant.initials}
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-on-surface">
                          {participant.name}
                        </div>
                        <div className="text-xs text-tertiary">
                          {participant.role} · {participant.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="text-xs text-on-surface-variant">
                    <span className="font-semibold text-primary">Scribe Transcript:</span>{' '}
                    &ldquo;Edge cookie rotation benchmarked at 4.2ms p99 — ready to merge PR #421
                    and close NEX-1042.&rdquo;
                  </div>
                  <span className="text-xs font-mono text-tertiary shrink-0 tabular-nums">
                    98% Accuracy
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
   );
};

export default HeroWorkspace;