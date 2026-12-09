
export const INITIAL_TICKETS = [
  {
    id: 'NEX-1042',
    title: 'Refactor Auth session tokens to edge cookies',
    meta: 'Today',
    assignee: 'ER',
    assigneeColor: 'bg-primary-container text-on-primary',
    tagStyle: 'bg-primary/10 text-primary',
    iconName: 'bolt',
    priority: 'normal',
  },
  {
    id: 'NEX-1048',
    title: 'Design dark mode calendar scheduling component',
    meta: '3 assets',
    assignee: 'SC',
    assigneeColor: 'bg-secondary text-on-secondary',
    tagStyle: 'bg-secondary-container text-on-secondary-container',
    iconName: 'palette',
    priority: 'normal',
  },
  {
    id: 'NEX-1051',
    title: 'Implement WebRTC speaker diarization fallback',
    meta: 'High',
    assignee: 'MK',
    assigneeColor: 'bg-surface-bright text-on-surface',
    tagStyle: 'bg-surface-container-highest text-tertiary',
    iconName: 'videocam',
    priority: 'high',
  },
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    author: 'Elena Rivera',
    initials: 'ER',
    avatarBg: 'bg-primary-container text-on-primary',
    time: '11:24 AM',
    role: 'Lead Eng',
    body: 'We resolved the WebSocket latency spike in the collaborative canvas! Token rotation is strictly bounded now:',
    codeSnippet: {
      comment: '// zero-copy edge synchronization loop',
      line1: 'const session = await nexus.auth.verifyToken(req.cookies.vault_key);',
      line2: 'if (session.isHighVelocity) return channel.upgradeToQUIC();',
    },
  },
  {
    id: 'msg-2',
    author: 'Marcus Vance',
    initials: 'MK',
    avatarBg: 'bg-surface-container-highest text-on-surface',
    time: '11:27 AM',
    body: 'Benchmarked this against our previous stack — p99 down to 4.2ms. That lets us ship the real-time cursor sync for PRDs today.',
  },
  {
    id: 'msg-3',
    author: 'Sophia Chen',
    initials: 'SC',
    avatarBg: 'bg-secondary-container text-on-secondary-container',
    time: '11:29 AM',
    body: 'Awesome. Ines has already updated the milestone dashboard and assigned the QA smoke checklist.',
  },
];

export const SEARCH_INDEX = [
  {
    id: 'idx-1',
    title: 'PRD: Release Cut v2.4 Architecture Spec',
    category: 'Docs',
    meta: 'Docs · 4m ago',
    sectionId: 'features',
  },
  {
    id: 'idx-2',
    title: '#infra: "Merged branch ahead of release-cut-v2"',
    category: 'Chat',
    meta: 'Chat · 12m ago',
    sectionId: 'features',
  },
  {
    id: 'idx-3',
    title: 'NEX-1042: Refactor Auth session tokens to edge cookies',
    category: 'Ticket',
    meta: 'Sprint 14 · Assigned to ER',
    sectionId: 'product',
  },
  {
    id: 'idx-4',
    title: 'PR #421: Edge QUIC transport handshake & token rotation',
    category: 'PR',
    meta: 'PR · +344 / -91 lines',
    sectionId: 'ines-ai',
  },
  {
    id: 'idx-5',
    title: 'Standup Scribe: Latency constraints & speaker diarization',
    category: 'Meeting',
    meta: 'Huddle · 14:22 duration',
    sectionId: 'solutions',
  },
];

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Meeting Huddle',
    summary:
      'Product leads hash out latency constraints in a frictionless huddle. Scribe extracts action items in background.',
    badgeText: 'Audio Transcript',
    artifactTitle: 'Standup Huddle · 3 Speakers Recognized',
    artifactMeta: '04:18 elapsed · 98% diarization accuracy',
    artifactBody:
      'Elena: "Let us bound session token rotation to edge cookies before rolling out QUIC upgrades." — Scribe flagged 1 engineering task and linked PRD v2.4.',
  },
  {
    number: '02',
    title: 'Auto-Generated Ticket',
    summary:
      'Ines creates task NEX-1042 directly in the Sprint Kanban with priority, estimates, and assignees populated.',
    badgeText: 'Kanban Column',
    artifactTitle: 'NEX-1042 · Refactor Auth session tokens to edge cookies',
    artifactMeta: 'In Progress · Priority: High · Estimate: 3 pts',
    artifactBody:
      'Automatically assigned to Elena Rivera with acceptance criteria extracted from the 11:15 AM huddle transcript and linked to the Auth Gateway milestone.',
  },
  {
    number: '03',
    title: 'Contextual Chat',
    summary:
      'Engineers discuss edge-case details directly in the linked ticket channel with embedded code blocks.',
    badgeText: 'Thread Review',
    artifactTitle: '#sprint-velocity · Linked to NEX-1042',
    artifactMeta: '38 members · p99 sync 4.2ms',
    artifactBody:
      'Marcus Vance benchmarked the edge cookie verification loop and verified QUIC upgrade stability across 12 regional edge POPs.',
  },
  {
    number: '04',
    title: 'Shipped to Prod',
    summary:
      'PR merged, task auto-closed, docs updated, and release note changelog published automatically.',
    badgeText: 'Auto-Published',
    artifactTitle: 'Release Cut v2.4 · Deployed to Production',
    artifactMeta: 'PR #421 merged · Changelog & PRD synced',
    artifactBody:
      'Ines verified smoke tests, closed NEX-1042, updated paragraph 4 of PRD v2.4 Spec, and published the release summary to #announcements.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"Nexus cut our daily tool sprawl from Slack, Notion, Jira, and Zoom down to a single tab. Our engineering velocity jumped 28% in 3 weeks."',
    name: 'Alex Rivera',
    role: 'VP of Eng at HyperScale',
    initials: 'AR',
    image: '/src/assets/images/portrait_alex_rivera_1796807947611.jpg',
    alt: 'Portrait photo of Alex Rivera, VP of Engineering at HyperScale',
  },
  {
    quote:
      '"Ines AI feels like an extra senior PM on the team. Meeting summaries and task tagging happen completely hands-free."',
    name: 'Sarah Chen',
    role: 'Head of Product at StudioZero',
    initials: 'SC',
    image: '/src/assets/images/portrait_sarah_chen_1796807948224.jpg',
    alt: 'Portrait photo of Sarah Chen, Head of Product at StudioZero',
  },
  {
    quote:
      '"The dark mode craft and micro-interactions are unmatched. It feels significantly faster than desktop native applications."',
    name: 'David K.',
    role: 'Founder at VectorFlow',
    initials: 'DK',
    image: '/src/assets/images/portrait_david_k_1796807949006.jpg',
    alt: 'Portrait photo of David K., Founder at VectorFlow',
  },
];
