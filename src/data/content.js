/* ============================================================================
 *  ✱ ALL SITE CONTENT LIVES HERE ✱
 *  Edit this file to change any text, link, skill or project on the site.
 *
 *  Notes
 *  - Any link left as an empty string ('') hides its button automatically.
 *  - Colors: use one of 'red' | 'sky' | 'mustard' | 'salmon' | 'cream' | 'white' | 'ink'
 *  - Icons: see src/lib/icons.js for the available icon keys (unknown keys fall
 *    back to a ✱ asterisk, so nothing breaks).
 *  - Lines marked TODO still hold placeholder info — replace them before deploying.
 * ==========================================================================*/

export const site = {
  name: 'Joel Cherian Santosh',
  firstName: 'Joel',
  initials: 'JCS',
  tagline: 'AI/ML Engineer with industry experience',
  resumeUrl: '', // TODO: e.g. '/resume.pdf' (put the file in /public). Empty hides the button.
}

export const nav = {
  links: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: "✱ LET'S TALK ✱", href: '#contact' },
}

export const socials = {
  github: 'https://github.com/joel-cherry',
  linkedin: 'https://www.linkedin.com/in/joel-cherian-san2',
  email: 'joelpopsde@gmail.com',
  phone: '+91 95617 20719', // shown in Contact. Empty hides it.
  location: 'Pune, India',
}

export const hero = {
  hello: "HELLO, I'M JOEL",
  // Each word gets its own palette color in the big title.
  titleWords: [
    { text: 'AI/ML', color: 'red' },
    { text: 'ENGINEER', color: 'sky' },
    { text: '&', color: 'ink' },
    { text: 'BUILDER', color: 'mustard' },
  ],
  intro:
    'I build voice agents, RAG systems and computer-vision toys, and I have shipped ML on real fintech data at Bajaj Finserv.',
  badge: '✱ OPEN TO WORK ✱',
  burst: 'HIRE ME!', // text inside the spinning scalloped badge
  // Button that jumps to the Hand Music playground (vibrates on Android phones).
  funCta: { label: '"THE FUN BUTTON"', href: '#hand-music' },
}

export const polaroid = {
  image: '/me.jpeg', // photo at /public/me.jpeg
  alt: 'Portrait of Joel Cherian Santosh',
  caption: 'that’s me, probably debugging ✌',
}

export const about = {
  heading: 'ABOUT',
  blurb:
    'CSE (AI/ML) student who likes shipping things people can actually talk to, point at, or click.',
  facts: [
    { label: 'Studying', value: 'B.Tech CSE (AI/ML)' },
    { label: 'College', value: 'Vishwakarma Institute of Information Technology (VIIT), Pune' },
    { label: 'Ex', value: 'Fintech AI Intern @ Bajaj Finserv' },
    { label: 'Based in', value: 'Pune, India' },
  ],
}

export const marquee = ['AI/ML', 'AGENTIC AI', 'RAG', 'VOICE AI', 'COMPUTER VISION']

export const experience = {
  label: 'EXPERIENCE',
  role: 'Fintech AI Intern',
  company: 'Bajaj Finserv',
  duration: '05/2026 – 11/2026',
  location: 'Pune, India',
  highlights: [
    {
      title: 'Clickstream Behavioral Analytics',
      text: 'Built behavioral analytics on user clickstream data from the Bajaj Finserv super-app, mapping in-app journeys to surface behavior patterns and drop-off points.',
    },
    {
      title: 'Call Propensity Scoring',
      text: 'Built a multimodal propensity model on call-center audio (~700k calls/day) to find calls that converted later. It paired speech-to-text with prosodic features (pitch, jitter, shimmer) to gauge customer engagement, with no caller/receiver labels.',
    },
  ],
  // Big result callout on the ticket.
  stat: {
    value: '5×',
    label: 'conversion lift',
    detail: '5% conversion in the top 20% of scored calls vs. a 1% baseline across all calls.',
  },
  tags: ['Python', 'SQL', 'Pandas', 'Multimodal ML', 'Speech-to-text', 'Prosodic features', 'Propensity Modeling'],
  confidential: '🔒 Confidential — happy to discuss',
}

export const industryProjects = {
  heading: 'INDUSTRY PROJECTS',
  items: [
    {
      featured: true, // big tile with phone mockups
      title: 'InsuBroker',
      label: 'INDUSTRY PROJECT ✱ SIMPLESIGHTSOLUTIONS',
      description:
        'Insurance broking app for managing clients, policies and claims. FlutterFlow frontend with Supabase for auth and database.',
      tags: ['FlutterFlow', 'Supabase', 'PostgreSQL', 'Dart'],
      screenshots: ['/insubroker-1.png', '/insubroker-2.png'],
      color: 'salmon',
      links: [
        { label: 'VIEW APP', url: '' }, // TODO: add URL, or leave empty
        { label: 'CASE STUDY', url: '' }, // TODO: add URL, or leave empty
      ],
      confidential: '🔒 Confidential — happy to discuss', // shown only if no links above
    },
    {
      title: 'Clickstream Behavioral Analytics',
      label: 'INDUSTRY PROJECT ✱ BAJAJ FINSERV',
      description:
        'Analyzed in-app user journeys from the super-app clickstream to find behavior patterns and drop-off points.',
      tags: ['Python', 'SQL', 'Pandas', 'Analytics'],
      color: 'sky',
      links: [],
      confidential: '🔒 Confidential — happy to discuss',
    },
    {
      title: 'Call Propensity Scoring',
      label: 'INDUSTRY PROJECT ✱ BAJAJ FINSERV',
      description:
        'Multimodal propensity model on ~700k call-center calls/day. It combined speech-to-text with prosodic features (pitch, jitter, shimmer) to gauge how engaged the customer was, with no caller/receiver labels. Top 20% of scores converted at 5× the baseline.',
      tags: ['Multimodal', 'Speech-to-text', 'Prosody', 'ML', 'Python', 'scikit-learn'],
      color: 'mustard',
      links: [],
      confidential: '🔒 Confidential — happy to discuss',
    },
  ],
}

export const skills = {
  heading: 'SKILLS',
  tabs: [
    {
      id: 'aiml',
      label: 'AI/ML',
      color: 'red',
      items: [
        { name: 'Python', icon: 'python' },
        { name: 'PyTorch', icon: 'pytorch' },
        { name: 'scikit-learn', icon: 'sklearn' },
        { name: 'NLP', icon: 'nlp' },
        { name: 'Computer Vision', icon: 'eye' },
        { name: 'MediaPipe', icon: 'hand' },
        { name: 'OpenCV', icon: 'opencv' },
      ],
    },
    {
      id: 'genai',
      label: 'GenAI & Agents',
      color: 'sky',
      items: [
        { name: 'LLMs', icon: 'brain' },
        { name: 'RAG', icon: 'search' },
        { name: 'LangChain', icon: 'langchain' },
        { name: 'Vector DBs', icon: 'vector' },
        { name: 'Voice AI (STT/TTS)', icon: 'mic' },
        { name: 'Agentic workflows', icon: 'robot' },
      ],
    },
    {
      id: 'web',
      label: 'Web Dev',
      color: 'mustard',
      items: [
        { name: 'Next.js', icon: 'nextjs' },
        { name: 'React', icon: 'react' },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'Tailwind', icon: 'tailwind' },
        { name: 'Supabase', icon: 'supabase' },
        { name: 'PostgreSQL', icon: 'postgres' },
      ],
    },
    {
      id: 'data',
      label: 'Data',
      color: 'salmon',
      items: [
        { name: 'SQL', icon: 'sql' },
        { name: 'Pandas', icon: 'pandas' },
        { name: 'NumPy', icon: 'numpy' },
        { name: 'Data Analysis', icon: 'chart' },
        { name: 'Clickstream Analytics', icon: 'route' },
      ],
    },
    {
      id: 'tools',
      label: 'Tools',
      color: 'red',
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Docker', icon: 'docker' },
        { name: 'Jupyter', icon: 'jupyter' },
        { name: 'VS Code', icon: 'vscode' },
        { name: 'Figma', icon: 'figma' },
      ],
    },
  ],
}

// Small bento tile that sits next to Skills.
export const status = {
  heading: 'RIGHT NOW',
  items: [
    { label: 'Building', value: 'Voice agents that take real phone calls' },
    { label: 'Learning', value: 'Evals for agentic systems' },
    { label: 'Looking for', value: 'AI/ML engineering roles & internships' },
  ],
}

export const projects = {
  heading: 'PROJECTS',
  research: {
    kicker: 'RESEARCH PAPER',
    title:
      'A Multimodal Indian Sign Language Dataset for English and Marathi Alphabet Signs and Numerical Digits with Pose and Skin Segmentation Representations',
    venue: 'Data in Brief (Elsevier)',
    year: '2026',
    authors: 'S. Hambir, A. Khandagale, Joel Cherian Santosh, V. Gaikwad, et al.',
    abstract:
      'An open dataset of static Indian Sign Language hand signs for 26 English letters, 43 Marathi (Devanagari) characters and 10 digits (79 classes). Most ISL datasets cover English only. Each sample comes in three aligned forms: the RGB photo, a MediaPipe hand-landmark overlay and an OpenCV skin-segmentation mask. This lets researchers compare models that learn from raw appearance, hand geometry or hand shape. I worked on data collection and curation.',
    stamp: 'PUBLISHED ✱',
    links: [
      { label: 'READ PAPER →', url: 'https://doi.org/10.1016/j.dib.2026.113463' },
      { label: 'DATASET →', url: 'https://data.mendeley.com/datasets/2tj6c7pzfk/2' },
    ],
  },
  items: [
    {
      id: 'restaurant',
      title: 'Agentic AI Restaurant Ordering',
      kicker: 'VOICE AGENT',
      description:
        'Riya is a voice AI agent that takes calls for food orders, table bookings and refunds. When you order, she sends you a link to the menu and stays on the call: the dishes she mentions are highlighted and your cart fills in live, with one smart upsell.',
      flow: ['📞 Call', '🤖 Riya', '💬 Menu link', '🛒 Live cart'],
      languages: ['English', 'हिंदी', 'Hinglish'],
      // Example call shown on the card (illustrative). Remove `sample` to hide it.
      sample: {
        desktopOnly: true, // shown on laptop/desktop widths only
        label: 'EXAMPLE CALL',
        q: 'Kal shaam 8 baje do logon ke liye table milega?',
        a: 'Haan ji! Kal raat 8 baje, 2 logon ke liye table book ho gaya hai.',
      },
      // Highlights, rubric and gesture key are shown on laptop/desktop widths only.
      highlights: [
        { icon: '🧰', title: '20 agent tools', text: 'Menu search, cart, bookings and refunds, called by the LLM.' },
        { icon: '🔒', title: 'Safe pricing', text: 'Prices never come from the LLM; the server checks every item.' },
        { icon: '👀', title: 'Drives the page', text: 'The menu scrolls to and highlights whatever Riya is talking about.' },
        { icon: '📊', title: 'Admin dashboard', text: 'Orders, refund approvals, call transcripts and voice latency.' },
      ],
      tags: ['Pipecat', 'Groq LLM', 'Sarvam STT/TTS', 'WebRTC', 'FastAPI', 'Supabase', 'Next.js'],
      color: 'mustard',
      links: [
        { label: 'LIVE DEMO', url: '' }, // TODO
        { label: 'GITHUB', url: '' }, // TODO
      ],
    },
    {
      id: 'casecounsel',
      title: 'CaseCounsel',
      kicker: 'LEGAL RAG',
      description:
        'RAG system that gives legal guidance grounded in Indian court judgments. Every citation in an answer is checked against the source text.',
      // Mock chat shown on the card (illustrative). Remove `sample` to hide it.
      sample: {
        q: 'My landlord kept my deposit without a reason. What can I do?',
        a: 'Courts have generally ordered refunds where no damage was shown…',
        cites: ['Case #1', 'Case #2'],
      },
      // Highlights, rubric and gesture key are shown on laptop/desktop widths only.
      highlights: [
        { icon: '🔀', title: 'Hybrid search', text: 'Vector and keyword results merged, then reranked by a cross-encoder.' },
        { icon: '✅', title: 'Checked quotes', text: 'Every quoted line is fuzzy-matched against the judgment text.' },
        { icon: '📏', title: 'Eval harness', text: 'A golden question set, scored by an LLM judge.' },
        { icon: '📄', title: 'OCR uploads', text: 'Scanned PDF judgments are read with Tesseract OCR.' },
      ],
      tags: ['RAG', 'pgvector', 'Hybrid search', 'Reranking', 'Gemini', 'FastAPI', 'Next.js'],
      color: 'sky',
      links: [
        { label: 'LIVE DEMO', url: '' }, // TODO
        { label: 'GITHUB', url: 'https://github.com/joel-cherry/casecounsel' },
      ],
    },
    {
      id: 'ai-interviewer',
      title: 'AI Mock Interviewer',
      kicker: 'VOICE INTERVIEW',
      description:
        'Voice-based mock interviewer that reads your CV and the job description, then asks questions in your field one at a time, with follow-ups based on your answers. It scores each answer against a rubric and gives you a report on what to improve.',
      flow: ['📄 CV + JD', '🎙️ Interview', '📊 Score', '💡 Feedback'],
      // Real weights from the scoring service (interview_evaluation_service.py).
      rubric: {
        label: 'HOW ANSWERS ARE SCORED',
        items: [
          { label: 'Technical knowledge', weight: 38 },
          { label: 'Problem solving', weight: 22 },
          { label: 'Communication', weight: 18 },
          { label: 'Role fit', weight: 12 },
          { label: 'Confidence', weight: 6 },
          { label: 'Experience relevance', weight: 4 },
        ],
      },
      // Highlights, rubric and gesture key are shown on laptop/desktop widths only.
      highlights: [
        { icon: '🎯', title: 'Skill match', text: 'Compares your CV with the job description before the interview starts.' },
        { icon: '🗣️', title: 'Delivery check', text: 'Counts filler words and rates how clearly you answered.' },
      ],
      tags: ['FastAPI', 'OpenAI', 'React + TS', 'PostgreSQL', 'Web Speech API'],
      color: 'red',
      links: [
        { label: 'LIVE DEMO', url: '' }, // TODO
        { label: 'GITHUB', url: 'https://github.com/joel-cherry/ai-interviewer' },
      ],
    },
  ],
  handMusic: {
    kicker: 'PLAYGROUND',
    title: 'Hand Music',
    subtitle: 'a theremin for chords',
    description:
      'Gestural instrument played with one hand: the number of raised fingers picks the chord in your key, and tilting your hand switches between major and minor. It has customizable chord sets and several synth voices. Built with MediaPipe hand tracking, OpenCV and Python.',
    // How the original app maps gestures to chords (from the hand-music-v2 README).
    gestures: {
      label: 'HOW THE ORIGINAL PLAYS',
      items: [
        { hand: '☝️', name: '1 finger', chord: 'I' },
        { hand: '✌️', name: '2 fingers', chord: 'II' },
        { hand: '🤟', name: '3 fingers', chord: 'III' },
        { hand: '🖖', name: '4 fingers', chord: 'IV' },
        { hand: '🖐️', name: 'all 5', chord: 'V' },
        { hand: '🤙', name: 'pinky', chord: 'VI' },
        { hand: '✊', name: 'fist', chord: 'stop' },
      ],
      tilt: 'Tilt your hand left for major, right for minor.',
    },
    highlights: [
      { icon: '🎹', title: '3 voices', text: 'Slow synth, pad and pluck, played live as your hand moves.' },
      { icon: '🧠', title: 'Own ML model', text: 'Optional gesture model trained on samples I recorded.' },
    ],
    demoLabel: 'QUICK DEMO (SIMPLIFIED)',
    demoNote:
      'Not the real app. This chord wheel is a simplified version built for this page: point at a slice to play it. The original on GitHub uses finger counts and hand tilt instead.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'Web Audio'],
    links: [{ label: 'TRY IT ON GITHUB', url: 'https://github.com/joel-cherry/hand-music-v2' }],
  },
}

export const contact = {
  heading: "LET'S TALK",
  blurb:
    'Hiring for AI/ML, building something with voice or agents, or just want to swap notes? My inbox is open.',
  emailCta: 'COPY EMAIL',
}

export const footer = {
  text: '© 2026 Joel Cherian Santosh ✱ Built with React + Tailwind ✱ No templates were harmed',
}
