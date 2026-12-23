# New pages from 22 December 2026

No calculators of any kind on future CallTeam pages, including calculator links in navigation, forms that compute a result, cost estimators, sliders or scorecards. This supersedes earlier instructions to add calculator CTAs. Use directly sourced client proof or a labelled visual example buyers can understand immediately. Leave the section out when there is no useful evidence. Verify rendered desktop, mobile and Markdown output. Preserve historic pages unless a refresh is requested.

# CallTeam brand consistency

User-confirmed standard, 12 November 2026: use Archivo for headings and Inter for body copy, from the shared site font import. Use the existing `--orange: #FF5A1F` token for orange headlines, smaller headings, labels, text accents and buttons. Do not introduce rust, brown-orange or other replacement shades such as #A7350D or #8E3211 in new page styles. Scope corrections to the pages authorized for the current task; do not recolor unrelated published pages. Verify the computed fonts and accent colours before publishing. Keep existing shared header, footer, layout and button conventions. A new standalone landing/watch page does not need an added Harj Singh byline unless requested.

Use the site's dark, underlined comparison links with the orange hover accent. Match the spacing of the published testimonial cards in new review sections, and give the next heading a clear gap after the cards. Check the colours and spacing on desktop and mobile, including standalone previews.

# Article publishing

For newly created articles in `src/articles/`, include this quoted front-matter field:

```yaml
editorialProfile: "flexible-v1"
```

This profile changes only two Article Engine requirements:

- There is no minimum body word count. The existing 3,200-word maximum remains.
- The body must contain 4–14 H2 sections, instead of 7–14.

Keep 5–8 FAQs and all other existing checks, including metadata, sources, related links, takeaway cards, paragraph rules and repeated-sentence checks. Editorial review must still confirm a complete answer to the reader's question, practical guidance, supported claims and a useful next step. Four sections are a minimum, not a target for every article.

Do not add this profile to previously published articles unless the user explicitly requests that migration. Articles without the field retain their original 1,000–3,200-word and 7–14-section rules. Do not change existing article content, URLs or templates to adopt the new profile.

For changes to the profile or its validator, run `node scripts/test-article-editorial-profiles.js` and `npm run check:articles`. Build the site and run `npm run check:library`. Compare existing generated output against the pre-change build when the work is intended to leave published pages unchanged.

## Article authorship

Every CallTeam article must declare a registered author using a quoted `authorKey`. For Harj Singh's articles, include `authorKey: "harjSingh"` in the front matter and obtain his editorial approval before publication. The user has explicitly authorised this byline on all 138 existing articles. Future articles must also include the field; the Article Engine rejects missing or unknown author keys.

The article template displays a linked "Written by Harj Singh" byline and Person author data, with CallTeam retained as publisher. The author profile is `/authors/harj-singh/`. Keep existing article content, dates, URLs and other metadata unchanged when adding the byline. Do not describe Harj as founder or host, add unrelated projects, company names or LinkedIn links to this profile, or imply that the editorial approach is a patented or independently validated invention.

For authorship changes, run `node scripts/test-article-editorial-profiles.js`, `npm run check:articles`, build the site, then run `node scripts/test-article-authorship.js` and `npm run check:library`. Verify that any rendered differences are limited to the authorised author information.

The production build runs article validation before rendering and authorship verification afterwards. Missing or unknown author keys, broken author profiles, or mismatched visible and structured author data must block the build. Keep the author profile's AI explanation brief and focused on research support.

Keep the author profile independent of the About page. Link to it through article bylines; do not add a profile link to About or shared site navigation without explicit user instruction.

## Contextual tool buttons in future articles

For every new Article Engine article, choose `toolCtaIntent: "campaign"`, `"roi"`, or `"both"` from the reader's actual task. This applies even when the editorial profile is omitted. New pages using the article layout follow the same rule.

- Strategy, targeting, scripts and practical campaign guidance: use **See How We’d Run Your Campaign**, linking to `/b2b-outbound-campaign-planner/`.
- Campaign costs, budgets, customer value and returns: use **Calculate Your Campaign ROI**, linking to `/b2b-lead-generation-roi-calculator/`.
- Use both only when the article substantively covers both subjects. Place them in separate relevant sections, with useful advice before each button. Do not stack them or choose by keyword alone.

Use the existing `components/contextual-tool-cta.njk` component and `/assets/css/contextual-tools.css`. Configure only the selected tools under `contextualTools`. Add one explicit component include at the chosen editorial position for each selected tool. Write a short, article-specific introductory sentence; preserve the separate **Book a Free Call** CTA, author information, and all other Article Engine requirements. See `docs/future-article-tool-ctas.md` for a complete example.

The 138 previously published articles are identified by source path and permalink in `scripts/data/article-tool-cta-legacy.json`. This is a frozen historical exemption list, not a list to update when publishing. Do not add future articles to it or retroactively add the new policy fields/buttons to old articles without a separate instruction. No shared-layout injection is used.

`npm run check:articles` checks future article configuration and placement. `npm run build` also checks the rendered buttons inside article content, their labels and destinations, and the retained booking CTA. A failed tool check must be corrected before publishing; do not disable the guard or broaden the exemptions.

For policy changes, run `node scripts/test-article-editorial-profiles.js`, `npm run test:article-tools`, `npm run build`, and `npm run check:library`. Test campaign-only, ROI-only and combined sample articles in an isolated copy outside production sources. Compare the clean production build with its baseline and require every existing output file to remain identical when the release is intended to affect future publishing only.

Standalone service and landing pages keep contextual placements chosen for their own purpose; they are not automatically modified by the Article Engine rule.

For future articles and landing pages, use the existing 78-second CallTeam process video where it shows something the reader is deciding about, such as account selection, qualification or the sales handoff. Place it beside that explanation or a relevant case study. Use the shared inline players for video cards and watch buttons. Verify that one click starts playback on the same page before publishing.

## Comparison guide voice and disclosures

User preference confirmed 8 November 2026:

- Use plain, professional, blunt English. Give a clear recommendation tied to the buyer's needs. Cut repeated cautions, defensive explanations, hesitant filler and canned transitions such as "why this matters" or "that distinction matters".
- Do not disclose which vendors or software CallTeam uses in public page copy. Do not add tool-use or technology-partner statements to comparison introductions or verdicts.
- Omit generic benchmark disclaimers and repeated explanations of what the guide is or is not. Do not invent firsthand tests, benchmark results or universal winners.
- Keep specific facts that change the buying decision: published prices, billing terms, minimum seats, usage charges, add-ons, feature limits and material unknowns. Explain these once where they help the reader.
- Link product facts to official sources and keep an accurate checked date. Any genuinely material commercial disclosure still belongs in a short, relevant note.
- On agency comparison pages, describe CallTeam’s live voicemails and approved voicemail drops where relevant to the calling scope. Distinguish a voicemail left during a call from a prerecorded drop used after reaching voicemail.
- Preserve SEO targeting, useful cross-links, free resources and booking calls to action when tightening copy. Test affected tools and links before publication.

## About CallTeam on future pages

Describe CallTeam as a B2B lead generation agency that helps companies in Canada and the U.S. Name the services relevant to the page. Keep ownership qualifiers out of the company description and use the description once. Use Canadian English on Canada-focused articles and landing pages.

In About sections, explain the services that fit the page: prospect research or a client-supplied list, live human cold calling, personal voicemails or approved voicemail drops, follow-up, qualification and the meeting handoff. Use plain language and one concrete example from the campaign.

When a future article describes CallTeam's managed outbound service, explain the calling and reporting process in plain language. A caller leaves a live voicemail or uses an approved prerecorded voicemail drop. The client sees call activity and meetings in a reporting dashboard, then reviews buyer feedback and next steps with the campaign team in weekly meetings. Fit these details to the article's purpose and cover them once.

## Commercial page attribution

Personal bylines and biographies are optional on service and landing pages. Default to an agency description with relevant proof, a linked source and a real review date. Use `commercialByline: false` on new pages with the shared commercial profile. In custom templates identify CallTeam as WebPage publisher and Service provider and omit personal author markup unless a named author actually contributed. A personal credit needs an accurate visible link, matching author data and Markdown. A years-of-experience claim is optional. Keep existing credits unless the page is being edited for that purpose. Article authorship rules remain mandatory.

## Commercial service releases

Apply the [13-point commercial standard](docs/commercial-pages.md) to every new or refreshed sales landing page. Register each permanent URL in config/commercial-pages.json, including custom URLs. Use the shared design and agency profile. Keep the service-specific result, research, example, search queries and visual proof accurate. Verify the real review date. Run npm run build and npm run test:commercial, then check the rendered mobile and desktop layouts and booking attribution. Resolve BLOCK and review REVIEW messages before release. Never reset the legacy hashes to pass a build.

For every commercial refresh, buying guide and sales playbook covered by the release checks, include one relevant linked “According to CallTeam Research” finding in the hero. Follow the opening research instructions in docs/commercial-pages.md. Retain client proof, avoid repeating the opening in the study section, and test the rendered links and Markdown.

## Script library releases

For every new or upgraded cold calling script, follow [the script upgrade standard](docs/script-upgrades.md). Register the page, preserve the original URL and date, and select evidence, practice material and a tool that fit the buyer. Check visible copy and Markdown, the featured AI directory, mobile and desktop behaviour, copy controls and booking attribution twice. Run npm run build and npm run test:script-upgrades. Never replace an old fingerprint to avoid review.

## Client evidence on commercial pages

On new and refreshed major commercial pages, show recognizable client logos, a measured campaign outcome and an attributed customer quotation with a working source link within the first two screens wherever practical. Put client evidence ahead of awards, technology partners and long explanations. Keep the quick answer, opening research and primary booking action easy to reach. Link each named result to its individual case study. Use approved words and distinguish bookings, attendance, clients and jobs. Keep anonymous research separate from named results.

Before publishing, check desktop and mobile twice. Measure the first client logo, result, quote and source from the page top against two viewport heights. Verify image loading, text wrapping, source links and booking attribution. Record any exception and the reason. Apply this standard as pages come up for work.
