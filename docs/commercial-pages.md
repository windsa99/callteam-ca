# CallTeam commercial page standard

Use this for each new or refreshed service landing page. Start from the shared templates in `src/_includes/commercial/` (proof-service, service-review and agency-profile). Preserve useful existing answers, working anchors and evidence during upgrades.

## Before writing

Choose the buyer and the decision they must make. Record the query source in the change description, such as a Search Console query or a real buyer question. Identify one decision a competing page leaves unanswered. Give the buyer credible visual evidence to answer it. Keep client results separate from research samples and illustrative scenarios.

## Opening research on services, buying guides and playbooks

Keep the result or case study close to the answer. Give the reader one useful numerical finding in the opening, linked on **According to CallTeam Research**. Use the study population and time frame that fit the claim. Explain its use briefly. Keep campaign evidence distinct from a separate study and label adjacent markets clearly. A general calling study cannot establish a vendor’s effectiveness.

Register each refreshed URL and its evidence in `src/_data/openingResearch.js` using a measured value. Use the shared opening component. Keep the detailed study further down with the method, report, DOI and data. The two checks verify the exact attribution once in visible opening text, a matching report, the registered finding and the Markdown link. Check how it reads on a phone and a desktop before release. A future page without suitable evidence needs editorial review.

## Release checklist

| # | Build check | Editor review |
|---|---|---|
| 1 | One hero H1, title and description | Name the service, audience and commercial outcome. |
| 2 | Visible opening answer | Answer the buyer directly in one short paragraph that stands alone. |
| 3 | Numeric proof and a specific evidence link in the hero | Check the named client, date range and result. Distinguish booked, attended and signed. |
| 4 | Dated CallTeam Research finding, practical explanation, matching report, DOI, dataset and structured citations | Verify the numbers, denominator and time period. Explain how to apply the finding to this service. Check Copy citation. |
| 5 | Fee and scope or a basis for a custom quote | Confirm currency, term, inclusions and possible extras. |
| 6 | At least two purchasing options with explanations | State when each option fits and what the buyer manages. |
| 7 | Visual evidence | Verify the source and compare sample rows with Markdown and the CSV. Leave unsupported visuals out. |
| 8 | Example, quoted language and supporting steps | Walk through the call or brief, next step and CRM handoff. |
| 9 | Video controls, local media assets, captions and transcript link | Play the relevant clip and check the transcript against it. |
| 10 | Multiple FAQ entries with structured answers matching visible copy | Use actual queries and answer the objection directly. |
| 11 | Agency scope, markets, linked evidence, optional personal credit and aligned dates | Explain the services and use a genuine review date. |
| 12 | Service, provider, canonical, indexing directives, Markdown, research, attribution and directory checksum | Check the search preview and standalone Markdown answer. Retain the existing site-wide link and AI checks. |
| 13 | Tracked Calendly placements or attributed quote, plus the booking script | Follow the link in preview and verify campaign, page and placement without booking. |

Check at phone and desktop widths. Look at the hero gap, Archivo headings, black Inter text, links on dark backgrounds, keyboard focus, sample records and horizontal scrolling. The build checks shared style rules and common inline overrides. A browser review catches layout and cascade issues that source checks can miss.

## Scope and operation

Register each new permanent path in `config/commercial-pages.json` so accidental removal fails the build. All registered URLs stay covered. New pages under `/services/`, common service URLs and Service schema on eligible landing pages are detected automatically. Articles, utilities and other editorial sections have separate rules. Mark an unusual commercial layout with `data-commercial-page` on main. An older service page qualifies for a temporary exception only while its published Markdown matches the recorded fingerprint. Remove that entry and register the URL when upgrading. Never regenerate fingerprints to bypass a failure.

On new service pages, lead with CallTeam and the work the team delivers. A personal bio, byline and years of experience are optional. Set `commercialByline: false` with the shared proof-service template to show the evidence and date without a bio. Existing shared pages retain their original credit when the field is omitted. For custom layouts use CallTeam as WebPage publisher and Service provider. Leave the WebPage author field out when there is no personal credit. When naming a writer, link the registered profile visibly, use the same author ID in WebPage data and verify the visible credit in the Markdown export. Article author checks are independent.

A custom layout can identify sections with `data-ct-section` on hero, answer, proof, research, pricing, comparison, evidence, example, video, faq and about. Put proof inside the hero. Use the shared CSS. New pages must not include calculators, estimators, scorecards or links to them. Use buyerEvidence: true and register sample-report pages under both required and evidencePages. Keep the existing tool checks on historic pages. For a different kind of evidence, verify it against its source and add specific release tests. Never invent a result to fill space.

Run `npm run build`. After the existing site and AI tests, `npm run check:commercial` reads the built output without modifying it. A BLOCK message gives the route and correction and stops publication. Duplicate titles and research findings also block. REVIEW flags potential issues such as repeated answers, rate discrepancies and selected research figures needing context. Investigate them before release. No automated check establishes factual accuracy, editorial quality or search placement.

Run `npm run test:commercial` against the completed build to test deliberately broken copies in memory. If a check fails, fix the source and rebuild. Keep the previous successful release serving until the replacement passes.

## Client evidence on commercial pages

On new and refreshed major commercial pages, show recognizable client logos, a measured campaign outcome and an attributed customer quotation with a working source link within the first two screens wherever practical. Put client evidence ahead of awards, technology partners and long explanations. Keep the quick answer, opening research and primary booking action easy to reach. Link each named result to its individual case study. Use approved words and distinguish bookings, attendance, clients and jobs. Keep anonymous research separate from named results.

Before publishing, check desktop and mobile twice. Measure the first client logo, result, quote and source from the page top against two viewport heights. Verify image loading, text wrapping, source links and booking attribution. Record any exception and the reason. Apply this standard as pages come up for work.
