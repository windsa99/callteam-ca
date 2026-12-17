# Cold call script release standard

Use this for every new or materially revised script detail page. Keep the existing canonical URL, useful examples, shared layout, anchors and manager sharing flow. Preserve the original publication date. Set the actual revision date on the specific guide.

## Editorial review

1. Record the search question and the decision it should help a caller make. Check neighbouring scripts for overlap. Show a short direct answer, a usable opening and a copy action before any pitch.
2. Put relevant evidence beside the opening. Use a dated study with the right population, denominator, method, report, DOI, download and copyable citation for measured results. For a public record, verify the facts and link the primary sources. For an illustrative calculation, identify it as an example and show the assumptions and arithmetic. Never turn examples into research or apply general campaign metrics to a specific industry.
3. Write the conversation, replies, qualification questions, voicemail, follow-up and CRM handoff in the buyer’s language. Trim repeated material. Include a relevant tool that changes the next line, decision or estimate. Keep its instructions, examples and buyer replies in public Markdown. Protect editable inputs and outputs. Only use a video when it helps with this call. Check the actual clip, captions and transcript. Otherwise supply a worked decision.
4. Use five to eight focused questions from real searches or conversations. Match the structured answers and visible text. Name the publisher, link the team and practitioner profile, and state the revision date. Never imply personal review without it. Use one concrete service example, relevant guides, free tools, a campaign planning action and trackable quote and booking paths. Add commercial comparisons or fees only when the reader needs them.
5. Review phone, keyboard and desktop layouts, copy and share behaviour, source and booking links, inputs including empty and boundary cases, reset, and media. Test twice before publishing. Confirm the public HTML, Markdown and directory entries after deployment. Measure clicks, quotes and qualified bookings separately.

## Enforcement

Add the script to the required map in config/script-upgrades.json and remove its legacy entry. Never regenerate a legacy fingerprint to bypass a failure. Legacy entries describe the original URL, title, description and public Markdown. Changes to shared templates that alter legacy editorial copy require review. Keep unrelated pages stable.

Register a guide in src/_data/scriptWorkshops.js and add the URL to scripts/ai/catalog.js. Connect the script data and template, implement and test its tool, and register its quote source. Existing commercial, article, AI and library policies remain in force. Run npm run build, npm run test:script-upgrades and npm run check:scripts from a complete checkout. The production build checks upgraded scripts after generating and validating the AI directory. The automated checks protect structure and attribution. Editors still verify relevance, factual accuracy, tone and permissions.
