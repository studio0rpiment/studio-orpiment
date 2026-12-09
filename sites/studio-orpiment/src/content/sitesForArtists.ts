import type { CaseStudy } from './types'

/**
 * Sites for artists: the admin each artist edits their site in, and the
 * studio where a site is made. The admin recordings and stills are of a demo
 * site for an invented trio, running locally; no artist's admin is shown.
 */
const M = '/projects/sites-for-artists'
const DEMO = 'Demo site for an invented trio.'

export const sitesForArtists: CaseStudy = {
  slug: 'sites-for-artists',
  kicker: 'Case study',
  title: 'Sites for artists',
  link: { href: 'https://ulrikeschwarzmusik.com', label: 'ulrikeschwarzmusik.com' },
  facts: [
    { label: 'Date', value: '2024–26' },
    { label: 'Studio', value: 'Design, identity, and development' },
    { label: 'Stack', value: 'Next.js, Payload CMS, TypeScript, Postgres, Cloudflare R2, Vercel' },
    { label: 'First site', value: 'Ulrike Schwarz, saxophonist and flutist, live since November 2026' },
  ],
  intro:
    'A website for a musician is used by two people: the visitor who reads it and the artist who keeps it current. Each site the studio builds comes with an admin, the part the artist logs in to, written in the artist’s own terms: concerts, venues, projects, pages. This page shows that admin and how it is built.',
  chapters: [
    {
      id: 'admin',
      title: 'The admin',
      lead: 'The menu names what a musician has: events, venues, projects, pages, media.',
      blocks: [
        {
          kind: 'text',
          heading: 'One line of help under each field.',
          text: 'Each field says what it is for where the artist fills it in: “How the event appears on the site.” “Pick from the list, or add a new venue with the + next to it.” The admin runs in German or English, and each text is entered per language.',
        },
        { kind: 'media', items: [{ kind: 'image', src: `${M}/admin-event.jpg`, caption: `A concert in the admin. ${DEMO}`, span: 12 }] },
      ],
    },
    {
      id: 'concert',
      title: 'Adding a concert',
      lead: 'A title, a date, a venue from the list, the project that plays.',
      blocks: [
        {
          kind: 'text',
          text: 'The date is entered in the venue’s time zone, so a concert abroad keeps its local time. A venue is entered once and picked from a list after that. The site sorts concerts into upcoming and past by itself; nobody moves a concert after it has happened.',
        },
        { kind: 'media', items: [{ kind: 'video', src: `${M}/admin-concert.mp4`, poster: `${M}/admin-concert-poster.jpg`, caption: `Adding a concert. ${DEMO}`, span: 12 }] },
      ],
    },
    {
      id: 'layout',
      title: 'Laying out a page',
      lead: 'A page is a stack of blocks, chosen from drawings of what each one looks like.',
      blocks: [
        {
          kind: 'text',
          heading: 'Blocks that fill themselves.',
          text: 'Some blocks are written by the artist: a heading, paragraphs of text, a photo, press quotes. Others are automatic: “Concert dates” and “Projects” list what is already entered, so the same concert is never typed twice.',
        },
        {
          kind: 'text',
          heading: 'The page, beside the form.',
          text: 'A preview of the saved page sits above the layout and reloads after each save.',
        },
        { kind: 'media', items: [{ kind: 'video', src: `${M}/admin-layout.mp4`, poster: `${M}/admin-layout-poster.jpg`, caption: `Two automatic blocks added to the home page. ${DEMO}`, span: 12 }] },
        {
          kind: 'media',
          items: [
            { kind: 'image', src: `${M}/admin-block-picker.jpg`, caption: 'The block picker' },
            { kind: 'image', src: `${M}/demo-site-home.jpg`, caption: 'The resulting home page, before any design is chosen' },
          ],
        },
      ],
    },
    {
      id: 'theme',
      title: 'Theme',
      lead: 'Three colours and two fonts.',
      blocks: [
        {
          kind: 'text',
          text: 'The artist chooses a background, a text colour, and an accent colour from the studio’s palette, and a display font and a text font. A sample shows the choice before it is saved. A site with a commissioned design keeps its own.',
        },
        { kind: 'media', items: [{ kind: 'image', src: `${M}/admin-theme.jpg`, caption: `Theme settings. ${DEMO}`, span: 12 }] },
      ],
    },
    {
      id: 'studio',
      title: 'The studio',
      lead: 'Where a site is made: sites.orpiment.studio.',
      blocks: [
        {
          kind: 'text',
          text: 'An artist enters the name of the site, an email address, and the languages it is written in, and receives a link. Logging in works the same way: the address, then a link by email. There is no password to remember.',
        },
        {
          kind: 'media',
          items: [
            { kind: 'image', src: `${M}/studio-new-site.jpg`, caption: 'A new site' },
            { kind: 'image', src: `${M}/studio-log-in.jpg`, caption: 'Logging in' },
          ],
        },
      ],
    },
    {
      id: 'built',
      title: 'How it is built',
      lead: 'One shared core; one site, one database, and one deployment per artist.',
      blocks: [
        {
          kind: 'text',
          heading: 'A shared core.',
          text: 'The content types, the admin, and the page components are one package that every site uses. A site adds only its own settings, content, and design, so a fix in the core reaches every site.',
        },
        {
          kind: 'text',
          heading: 'Nothing shared between artists.',
          text: 'Each site has its own database and its own deployment. Media is stored in a bucket in the EU, each site in its own folder.',
        },
        {
          kind: 'text',
          heading: 'Privacy by default.',
          text: 'A site sets no cookies. Videos and the newsletter form load only after the visitor allows them.',
        },
      ],
    },
  ],
}
