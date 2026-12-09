import type { CaseStudy, MediaItem } from './types'

/**
 * The About page of decides.app, section for section, in its own words
 * (source: client/src/components/About.jsx in the DECIDE(S) repository).
 * Its recordings and stills are copied to /projects/decides/about.
 */
const A = '/projects/decides/about'
const DEMO = 'Demo project with a fictional trio.'
const clip = (name: string, caption: string, span?: number): MediaItem => ({
  kind: 'video',
  src: `${A}/${name}.mp4`,
  poster: `${A}/${name}-poster.jpg`,
  caption,
  ...(span ? { span } : {}),
})
const still = (name: string, caption: string, span?: number): MediaItem => ({
  kind: 'image',
  src: `${A}/${name}.webp`,
  caption,
  ...(span ? { span } : {}),
})

export const decides: CaseStudy = {
  slug: 'decides',
  kicker: 'About',
  title: 'DECIDE(S)',
  link: { href: 'https://decides.app', label: 'decides.app' },
  facts: [
    { label: 'Date', value: '2026' },
    { label: 'Studio', value: 'Concept, design, and development' },
    { label: 'Stack', value: 'React, TypeScript, Node, WebSockets, SQLite, Cloudflare R2' },
    { label: 'Context', value: 'Developed during a spring 2026 sabbatical, from discussions with the Berlin chamber jazz group Azolia' },
  ],
  intro:
    'DECIDE(S) brings everything into one place: load the audio, play any version, and highlight a specific section of a take to point to exactly what you mean. It supports group discussion, section-level audio highlights, and real-time collaboration for everyone involved in the production. Video is supported as well, so projects that need to deliver visual or social media content can be directly integrated.',
  chapters: [
    {
      id: 'problem',
      title: 'The problem',
      blocks: [
        {
          kind: 'media',
          items: [
            clip('tour-takes', 'Takes. Azolia, Begegnung mit Rilke.', 4),
            clip('tour-songs', 'Songs', 4),
            clip('tour-board', 'Board', 4),
          ],
        },
        {
          kind: 'text',
          heading: 'A record is a stack of decisions.',
          text: 'Modern music production often requires take after take, edit after edit, then mixing and mastering. Furthermore collaboration with remote decision making is becoming more and more commonplace. So each detail and each choice is often one a group has to make.',
        },
        {
          kind: 'text',
          heading: 'Most of those choices are made in email.',
          text: 'Threads, file shares, timestamps typed into messages, and memory. It works. It is also cumbersome and confusing, and it gets harder with every take.',
        },
      ],
    },
    {
      id: 'scale',
      title: 'Scale',
      lead: '~150 takes in one project',
      blocks: [
        {
          kind: 'text',
          text: 'The scale the app is designed for: about ten songs, up to fifteen takes each, overdubs included. That is before a single edit, mix, or master.',
        },
      ],
    },
    {
      id: 'origin',
      title: 'Origin',
      lead: 'It grew out of one band’s sessions.',
      blocks: [
        {
          kind: 'text',
          text: 'Azolia is a Berlin chamber jazz group. Their new album was recorded at Traumtone Studios in Berlin and is out now on Unit Records. DECIDE(S) is a direct result of my conversations with them about how to organize and evaluate all the takes and parts of that recording.',
          link: { href: 'https://unitrecords.com/artists/azolia', label: 'Azolia on Unit Records' },
        },
      ],
    },
    {
      id: 'question',
      title: 'The question underneath',
      lead: 'How does a group arrive at a decision about a performance, and what does a tool have to make visible for that decision to be shared rather than assumed?',
      blocks: [
        { kind: 'text', text: 'What is each person actually listening to? Where do they disagree, and how strongly? Who decided, and when?' },
      ],
    },
    {
      id: 'how-it-works',
      title: 'How it works',
      lead: 'Listen, point, score, flag, discuss.',
      blocks: [
        { kind: 'text', heading: 'Listen', text: 'A waveform player on every take. Click to jump. One take plays at a time across the whole project.' },
        { kind: 'text', heading: 'Point', text: 'Drag across the waveform to mark a section and name it. Each section carries its own scores, notes, MUST and NEVER.' },
        { kind: 'text', heading: 'Score', text: '0 to 100 per section. You see your score, the group average, and one dot per person.' },
        { kind: 'text', heading: 'Flag', text: 'MUST and NEVER on each take. Colleagues see whose flag it is.' },
        { kind: 'text', heading: 'Discuss', text: 'Notes with replies, mentions, and images. Changes reach every connected device live.' },
        {
          kind: 'text',
          heading: 'Point at a passage.',
          text: `Click the waveform to play from any moment. Drag across a passage to mark a section, name it, and play it again from the list. ${DEMO}`,
        },
        { kind: 'media', items: [clip('point-dark', 'Point at a passage', 12)] },
        {
          kind: 'text',
          heading: 'Score and flag.',
          text: `Each person sets a score from 0 to 100. Your dot joins the others and the average updates. MUST and NEVER flags carry the initials of whoever set them. ${DEMO}`,
        },
        { kind: 'media', items: [clip('score-and-flag-dark', 'Score and flag', 12)] },
        {
          kind: 'text',
          heading: 'Changes arrive live.',
          text: `Two people, two screens. A note Maren adds appears for Jonas, and the MUST that Jonas sets appears for Maren with his initials. ${DEMO}`,
        },
        { kind: 'media', items: [clip('live-sync-dark', 'Changes arrive live', 12)] },
      ],
    },
    {
      id: 'design-choices',
      title: 'Design choices',
      lead: 'Some interface choices take a position.',
      blocks: [
        {
          kind: 'text',
          heading: 'A NEVER take stays where it is.',
          text: 'It carries a red ribbon. It is not hidden and not moved. Hiding it would hide the disagreement.',
        },
        {
          kind: 'text',
          heading: 'The spread is visible, not only the average.',
          text: 'Each person’s score is a dot. An average of 60 can be everyone at 60, or half the group at 100 and half at 20.',
        },
        {
          kind: 'media',
          items: [
            still('never-in-place', 'A NEVER take keeps its place in the row'),
            still('split-scores', 'An average of 60 from scores of 64, 88 and 27'),
          ],
        },
        {
          kind: 'text',
          heading: 'One take plays at a time.',
          text: 'Starting a take stops every other one, across songs. Comparison happens by ear, in sequence.',
        },
        {
          kind: 'text',
          heading: 'Outside listeners get their own thread.',
          text: 'A share link lets someone play, comment, and mark a section without an account. Internal notes, scores, and flags are withheld.',
        },
        { kind: 'media', items: [still('share-page', 'The public share page for one take')] },
      ],
    },
    {
      id: 'research',
      title: 'Research to implementation',
      lead: 'The band already had a notation. I built it in.',
      blocks: [
        {
          kind: 'text',
          text: 'Azolia marks who features on each piece with shapes and colors on their performance-order chart. The song card and the song order in DECIDE(S) use the same logic: role by shape, instrument by color, with the player’s initials on each mark.',
        },
        {
          kind: 'media',
          items: [
            still('band-chart', 'The band’s chart', 6),
            still('song-card', 'In the song card', 3),
            still('song-order', 'In the song order', 3),
          ],
        },
      ],
    },
    {
      id: 'views',
      title: 'Views',
      lead: 'Three ways into one project.',
      blocks: [
        {
          kind: 'text',
          heading: 'Take Mode',
          text: 'Everything on one zoomable canvas. Cards hold fixed positions by song and stage, so a take is always where you left it. Click a card to frame it; click the header to return.',
        },
        {
          kind: 'text',
          heading: 'Song Mode',
          text: 'Each song is a stack of its takes, edits, mixes, and masters. The song card collects what everyone has scored, flagged, and said.',
        },
        {
          kind: 'text',
          heading: 'Board',
          text: 'Two jobs. Before recording, a planning canvas: instruments cabled to mics and outboard, song cards, and notes. Later, the place for session photos and the album cover.',
        },
        { kind: 'text', text: 'Card color moves toward gold as a piece goes from take to edit, mix, and master.' },
        {
          kind: 'text',
          heading: 'Moving around a project.',
          text: `Zoomed out, Take Mode shows every version of every song, warming toward gold by stage. Click a card to frame it, zoom out, frame another, click the header to return. Song Mode stacks each song’s versions. ${DEMO}`,
        },
        { kind: 'media', items: [clip('navigate', 'Moving around a project', 12)] },
        {
          kind: 'text',
          heading: 'Plan before the session.',
          text: `Instruments, mics, and outboard go on the Board and are cabled together as a signal path. Song cards and notes sit beside them, so the band and the engineer arrive with the same plan. ${DEMO}`,
        },
        { kind: 'media', items: [clip('plan-the-session', 'Plan before the session', 12)] },
      ],
    },
    {
      id: 'engineer',
      title: 'For the engineer',
      lead: 'The mixing and mastering side.',
      blocks: [
        {
          kind: 'text',
          heading: 'What changed since the last mix',
          text: 'Attach a Pro Tools session report to each version. The app compares consecutive versions and lists what changed: tracks, inserts, plug-ins, and track states.',
        },
        {
          kind: 'text',
          heading: 'Loudness on every upload',
          text: 'Integrated loudness, true peak, and RMS are measured on the server when a file arrives, and shown to engineers.',
        },
        {
          kind: 'media',
          items: [
            still('session-diff', 'What changed since the previous mix'),
            still('loudness', 'Integrated loudness, RMS and true peak under a take’s player'),
          ],
        },
        {
          kind: 'text',
          heading: 'A Pro Tools capture tool',
          text: 'A small local program reads the open session through Avid’s scripting interface and uploads a snapshot. It is in private testing. Distributing it requires an Avid developer partnership.',
        },
        {
          kind: 'text',
          heading: 'The mastering handoff',
          text: 'The song order is the track list. It exports as CD-Text for WaveLab Pro 12, an ISRC list, an album report, and the cover art. Metadata only, no DDP.',
        },
        {
          kind: 'text',
          heading: 'CD-Text, generated and tested in WaveLab.',
          text: `The song order, credits, each track’s players, and the ISRCs export as CD-Text for WaveLab Pro 12, with an ISRC list, an album report, metadata presets, and the cover chosen on the Board. Imported into WaveLab Pro 12; MP3s rendered with the generated presets carried the right tags. ${DEMO}`,
        },
        { kind: 'media', items: [clip('cover-to-cdtext', 'From the album cover to the CD-Text export', 12)] },
        { kind: 'text', heading: 'One commitment: in the session', text: 'Takes, sections, scores, notes, and who played what, recorded as the band works.' },
        { kind: 'text', heading: 'For the mix engineer', text: 'Session reports compared version to version, so each new mix comes with what changed.' },
        { kind: 'text', heading: 'For mastering', text: 'Credits, players, ISRCs, and the cover, exported as CD-Text for WaveLab.' },
      ],
    },
    {
      id: 'audio-integrity',
      title: 'Audio integrity',
      lead: 'The app does not change the audio.',
      blocks: [
        {
          kind: 'text',
          heading: 'What I tested',
          text: 'There is no encoder in the codebase. Files are never transcoded. A test WAV came back with the same size and checksum after upload, storage, and delivery. In normal playback the browser’s audio graph passes the signal at unity. The level meter only listens.',
        },
        { kind: 'media', items: [still('checksum', 'The size and checksum of a WAV before upload and after download; they match')] },
        {
          kind: 'text',
          heading: 'Critical Listening Mode',
          text: 'Takes the browser’s audio processing graph out of the path. If you switch output devices mid-session, that removes an extra sample-rate conversion. In the common case the two paths are almost certainly identical.',
        },
        {
          kind: 'text',
          text: 'It is not bit-perfect monitoring. No browser offers that: playback in any browser still passes through the operating system’s mixer, which is a limit no web app can design away. That’s why every file stays downloadable: anyone on the team can pull the original and audition it on their own system, in their own room.',
        },
        {
          kind: 'media',
          items: [still('critical-off', 'Critical Listening off'), still('critical-on', 'Critical Listening on')],
        },
      ],
    },
  ],
}
