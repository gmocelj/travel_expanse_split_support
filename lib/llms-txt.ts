// /llms.txt (llmstxt.org format): a plain Markdown summary of Trevvy for AI
// assistants, built from the same texts as the site so it never drifts. It is
// optional and no AI provider has confirmed reading it; it costs nothing.
// Only relative .ts imports: tests load this file with Node type stripping.
import { COMPARISONS } from './compare.ts'
import { SITE_URL, homeUrl, localeInfo, locales } from './i18n/config.ts'
import { entityDefinition } from './i18n/entity.ts'
import { friendsTexts } from './i18n/pages/friends.ts'
import { qrTexts } from './i18n/pages/pay-with-qr.ts'
import { pressTexts } from './i18n/pages/press.ts'
import { receiptsTexts } from './i18n/pages/scan-receipts.ts'
import { pageUrl } from './site-pages.ts'

export function llmsTxt(): string {
  const press = pressTexts.en
  const pages = [
    { title: friendsTexts.en.title, url: pageUrl('en', 'friends-without-app'), about: friendsTexts.en.meta.description },
    { title: qrTexts.en.title, url: pageUrl('en', 'pay-with-qr'), about: qrTexts.en.meta.description },
    { title: receiptsTexts.en.title, url: pageUrl('en', 'scan-receipts'), about: receiptsTexts.en.meta.description },
    { title: press.title, url: pageUrl('en', 'press'), about: press.meta.description },
  ]
  return [
    '# Trevvy',
    '',
    `> ${entityDefinition.en}`,
    '',
    ...press.long.flatMap((paragraph) => [paragraph, '']),
    '## Key facts',
    '',
    ...press.facts.map((fact) => `- ${fact}`),
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): app overview, features and FAQ`,
    ...pages.map((p) => `- [${p.title}](${p.url}): ${p.about}`),
    '',
    '## Comparisons',
    '',
    ...COMPARISONS.map((c) => `- [${c.h1}](${SITE_URL}/compare/${c.slug}/): ${c.description}`),
    '',
    '## Other languages',
    '',
    ...locales.filter((l) => l !== 'en').map((l) => `- [${localeInfo[l].nativeName}](${homeUrl(l)})`),
    '',
  ].join('\n')
}
