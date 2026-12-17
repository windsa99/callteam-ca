# Cold call script release standard

Use this for every new or materially revised script detail page. Keep the existing canonical URL, useful examples, shared layout, anchors and manager sharing flow. Preserve the original publication date. Set the actual revision date on the specific guide.

## Editorial review

1. Record the search question and the decision it should help a caller make. Check neighbouring scripts for overlap. Show a short direct answer, a usable opening and a copy action before any pitch.
2. Place relevant evidence below the conversation, buyer responses and coaching. Keep the evidence easy to cite. Use a dated study with the right population, denominator, method, report, DOI, download and copyable citation for measured results. For a public record, verify the facts and link the primary sources. For an illustrative calculation, identify it as an example and show the assumptions and arithmetic. Never turn examples into research or apply general campaign metrics to a specific industry.
3. Write the conversation, replies, qualification questions, voicemail, follow-up and CRM handoff in the buyer’s language. Trim repeated material. Start with a worked conversation. Add an optional tool only when it saves the caller work, performs useful arithmetic or changes what the caller should do next. If a short line or worked decision does the job, choose a script without a form. Keep buyer replies and examples in public Markdown. For tools, include the method and protect editable inputs and outputs. Only use a video when it helps with this call. Check the actual clip, captions and transcript. Otherwise supply a worked decision.
4. Use five to eight focused questions from real searches or conversations. Match the structured answers and visible text. Name the publisher, link the team and practitioner profile, and state the revision date. Never imply personal review without it. Use one concrete service example, relevant guides, free tools, a campaign planning action and trackable quote and booking paths. Add commercial comparisons or fees only when the reader needs them.
5. Review phone, keyboard and desktop layouts, copy and share behaviour, source and booking links, inputs including empty and boundary cases, reset, and media. Test twice before publishing. Confirm the public HTML, Markdown and directory entries after deployment. Measure clicks, quotes and qualified bookings separately.

## Reading order on a call

The opening block has three actions in addition to breadcrumbs. Offer Copy opener, Copy full script and Read full script. Immediately follow with the full conversation. Keep the existing #complete-script fragment on the block beginning with the script text. Do not place coaching, a share panel, a PDF, a form, a quote or jump links between these sections. Put the two response sections next, alongside the script on wide screens and below it on phones. Keep the team and manager actions available after copying. Place the tracked quote after the conversation and replies. Preserve the source ID and name its actual location.

Keep at most one useful tool below the conversation and objections. Put advanced practice, reference material, video or worked decision, source links and FAQs further down. Preserve the direct answer, full script, examples, buyer replies and citations in the public HTML and Markdown. Never put personal form input in either.

Test on phones and desktops twice. Click Read full script and open the old fragment directly. The first line must clear the header and start within the top 160 CSS pixels without scrolling again. Test clipboard, keyboard, objection replies, sharing, quote placement, Calendly attribution, optional controls, media and AI discovery. Compare with the previous script and check that unrelated content is unchanged.

## Enforcement

Add the script to the required map in config/script-upgrades.json and remove its legacy entry. Never regenerate a legacy fingerprint to bypass a failure. Legacy entries describe the original URL, title, description and public Markdown. Changes to shared templates that alter legacy editorial copy require review. Keep unrelated pages stable.

Register a guide in src/_data/scriptWorkshops.js and add the URL to scripts/ai/catalog.js. Connect the script data and template, record the format choice, and register its quote source. Set toolUse to `none` for a script without a tool. Provide a worked decision with a copyable line or a relevant captioned clip. Remove tool fields, navigation and result controls. A caller must still be able to copy the script, choose replies and share the plan. For `save-time`, `calculate` or `decide`, write a specific benefit for this caller, implement the controls and test empty, invalid and boundary inputs, the result, copy and reset. Actions that only repeat the script do not qualify. Never remove an existing tool just to pass checks.

Existing commercial, article, AI and library policies remain in force. Run npm run build, npm run test:script-upgrades and npm run check:scripts from a complete checkout. The production build checks upgraded scripts after generating and validating the AI directory. The automated checks protect structure and attribution. Editors still verify relevance, factual accuracy, tone and permissions.
