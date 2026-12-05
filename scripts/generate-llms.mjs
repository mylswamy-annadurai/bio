import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { projectRoot } from '../lib/project.mjs';
import { siteUrl } from '../lib/site.mjs';

// Generates the files that help AI assistants and crawlers discover and read the site:
// llms.txt and llm.txt (identical), llms-full.txt, robots.txt and sitemap.xml.
// Output is deterministic, so unchanged content produces no repository diff.
const pages = [
  [
    'index.html',
    'Overview',
    'Profile, key milestones, public events calendar and links to every section.',
  ],
  [
    'biography.html',
    'The journey',
    'Education, career records through 2026, books and life after ISRO.',
  ],
  [
    'missions.html',
    'Missions',
    'Satellite simulation, IRS and INSAT operations, EDUSAT, Chandrayaan and programme leadership.',
  ],
  [
    'honours.html',
    'Honours',
    'Searchable register of 79 government, academic, ISRO and public honours with sources.',
  ],
  [
    'gallery.html',
    'In focus',
    'Selected talks, interviews, films and archive photograph collections.',
  ],
  ['tamil.html', 'Tamil edition (தமிழ்)', 'Tamil-language edition of the biography.'],
  ['sources.html', 'Sources', 'Sources, archival provenance, editorial notes and image credits.'],
];

const summary =
  'Biography website of Dr. Mylswamy Annadurai, the "Moon Man of India": Padma Shri awardee, former ISRO scientist and director of the U R Rao Satellite Centre (2015–2018), project director of Chandrayaan-1. Available in English and Tamil.';

const facts = [
  'Full name: Mylswamy Annadurai (also written Mylsamy Annadurai); popularly known as the Moon Man of India.',
  'Born: 2 July 1958, Kodhawady, Tamil Nadu, India.',
  'Role: Indian aerospace engineer; former scientist at the Indian Space Research Organisation (ISRO).',
  'Honour: Padma Shri (2016), Government of India.',
  'Education: Government College of Technology, Coimbatore; PSG College of Technology; PhD, Anna University.',
  'Languages of this site: English (index.html) and Tamil (tamil.html).',
];

const llms = `# Dr. Mylswamy Annadurai — Moon Man of India

> ${summary}

This is the official biography site. Every page is static HTML that can be read without JavaScript. Facts on the site are supported by cited sources; see the Sources page before relying on a claim.

## Key facts

${facts.map((fact) => `- ${fact}`).join('\n')}

## Pages

${pages.map(([file, title, text]) => `- [${title}](${siteUrl}${file}): ${text}`).join('\n')}

## Optional

- [Full profile text](${siteUrl}llms-full.txt): The English profile, awards and achievements in plain text.
- [Sitemap](${siteUrl}sitemap.xml): Machine-readable list of all pages.
`;

const english = readFileSync(join(projectRoot, 'content/english.md'), 'utf8').trim();
const full = `${llms.split('\n## Optional')[0].trimEnd()}

## Source text

The text below is the English profile as published in the biography. The Tamil text is on ${siteUrl}tamil.html.

${english}
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([file]) => `  <url><loc>${siteUrl}${file === 'index.html' ? '' : file}</loc></url>`).join('\n')}
</urlset>
`;

export const generated = {
  'llms.txt': llms,
  'llm.txt': llms,
  'llms-full.txt': full,
  'robots.txt': robots,
  'sitemap.xml': sitemap,
};

if (process.argv[1]?.endsWith('generate-llms.mjs')) {
  for (const [name, text] of Object.entries(generated))
    writeFileSync(join(projectRoot, name), text);
  console.log(`Generated ${Object.keys(generated).join(', ')}.`);
}
