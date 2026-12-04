/* Pure functions shared by the browser tool and its regression checks. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CallTeamLeadList = factory();
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";
  const limits = { rows: 10000, bytes: 3 * 1024 * 1024, columns: 160 };
  const labels = { ignore: "Ignore", name: "Contact name", first: "First name", last: "Last name", id: "Contact ID", email: "Contact email", company: "Company", role: "Job title", mobile: "Mobile", direct: "Direct dial", office: "Company line", phone: "Phone (type unknown)", shared: "Shared number flag", stop: "Do-not-call flag" };
  const aliases = {
    name: ["name","contact","contact name","full name","contact full name","lead name"],
    first: ["first name","given name"], last: ["last name","surname","family name"],
    id: ["contact id","record id","lead id","salesforce contact id","salesforce lead id","hs object id","id","person id","apollo contact id"],
    email: ["email","email address","work email","business email","primary email","contact email"],
    company: ["company","company name","account","account name","organization","organization name","organisation","associated company","primary associated company","company / account"],
    role: ["title","job title","role","position","contact title","person title"],
    mobile: ["mobile","mobile phone","mobile number","mobile phone number","cell","cell phone","cellphone","cell phone number","cell number","cell numbers","cell phone numbers","mobile numbers","person mobile phone"],
    direct: ["direct dial","direct phone","direct number","work direct phone","work direct number","work direct number or extension","direct business phone","work direct","direct line"],
    office: ["company number","company phone","company phone number","corporate phone","corporate phone number","company or branch number","switchboard","main line","main phone","office phone","headquarters phone","hq phone","account phone"],
    phone: ["phone","phone number","work phone","contact phone","business phone","primary phone","other phone","other phone number"],
    shared: ["shared number flag","shared phone","shared number"],
    stop: ["do not call","do not call status","do not call flag","dnc","dnc status","phone opt out","calling opt out","call opt out","has opted out of phone","do not contact","do not contact status","phone suppression","suppressed","is opted out of calls","phone opt out status"]
  };
  const normalize = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  const headerKey = value => normalize(value).replace(/[^a-z0-9]/g, "");
  const headerTypes = new Map(Object.entries(aliases).flatMap(([kind, names]) => names.map(name => [headerKey(name), kind])));
  const mapHeaders = headers => headers.map(header => headerTypes.get(headerKey(header)) || "ignore");
  function parse(text) {
    if (typeof text !== "string" || !text.trim()) throw Error("Choose a CSV or paste a header and at least one contact.");
    if (text.length > limits.bytes) throw Error("Split this list into files smaller than 3 MB.");
    text = text.replace(/^\uFEFF/, "");
    if (text.includes("\u0000")) throw Error("Save this file as UTF-8 CSV and try again.");
    let quoted = false;
    const counts = { ",": 0, ";": 0, "\t": 0 };
    for (const char of text) {
      if (char === '"') quoted = !quoted;
      else if (!quoted && /[\r\n]/.test(char)) break;
      else if (!quoted && Object.hasOwn(counts, char)) counts[char]++;
    }
    const delimiter = Object.keys(counts).sort((a,b) => counts[b] - counts[a])[0];
    let row = [], value = "", inQuotes = false, closed = false;
    const records = [];
    function endRow() {
      row.push(value.trim());
      if (row.length > limits.columns) throw Error("Use a CSV with 160 columns or fewer.");
      if (row.some(Boolean)) records.push(row);
      row = []; value = ""; closed = false;
      if (records.length > limits.rows + 1) throw Error("Split files with more than 10,000 contacts into smaller lists.");
    }
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (inQuotes) {
        if (char !== '"') value += char;
        else if (text[i + 1] === '"') { value += '"'; i++; }
        else { inQuotes = false; closed = true; }
      } else if (char === delimiter) {
        row.push(value.trim()); value = ""; closed = false;
        if (row.length >= limits.columns) throw Error("Use a CSV with 160 columns or fewer.");
      } else if (char === "\r" || char === "\n") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        endRow();
      } else if (char === '"' && !value.trim() && !closed) { value = ""; inQuotes = true; }
      else if ((closed && char.trim()) || char === '"') throw Error("A quoted CSV field is malformed. Export the file again or check its quotation marks.");
      else value += char;
    }
    if (inQuotes) throw Error("A quoted field is unfinished. Check the CSV quotation marks.");
    endRow();
    if (records.length < 2) throw Error("Include a header row and at least one contact.");
    const [headers, ...rows] = records;
    if (rows.some(r => r.length > headers.length)) throw Error("A row has more fields than the header. Check the delimiter and quote any commas inside a field.");
    return { headers, rows };
  }
  const empty = /^(?:n\/?a|none|null|undefined|unknown|not available|[-–—]+)$/i;
  function clean(value) { return !value || empty.test(value.trim()) ? "" : value.trim(); }
  function phoneKey(raw) {
    let value = raw.trim().replace(/(?:\s*(?:ext(?:ension)?\.?|x|#)\s*\d+)$/i, "").trim();
    if (!/^\+?[\d().\s-]+$/.test(value)) return "";
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("00")) digits = digits.slice(2);
    if (digits.length < 7 || digits.length > 15 || /^(\d)\1+$/.test(digits)) return "";
    if (digits.length === 11 && digits[0] === "1") digits = digits.slice(1);
    return digits;
  }
  const allowedFlag = /^(?:no|n|false|0|off|clear|cleared|callable|allowed|ok to call|no restriction|not suppressed|not on (?:dnc|do not call)(?: list)?)$/;
  const yesFlag = /^(?:yes|y|true|1|on|shared)$/;
  const phoneFields = ["mobile","direct","office","phone"];
  const queues = ["Call directly","Call the company","Fix before calling","Hold"];
  const priority = { mobile: 0, direct: 1, office: 2, phone: 3 };
  const routeName = { mobile: "Mobile", direct: "Direct dial", office: "Company line", phone: "Unlabelled phone" };
  const genericInbox = /^(?:info|support|sales|contact|admin|hello|office|team|reception|billing|service|marketing|accounts|enquiries|inquiries|dispatch|operations|jobs|hr|customerservice)$/;
  function audit(rows, mapping) {
    const grouped = rows.map((row,index) => {
      const fields = Object.create(null);
      mapping.forEach((type,i) => {
        const v = type === "stop" ? (row[i] || "").trim() : clean(row[i]);
        if (type !== "ignore" && v) (fields[type] ||= []).push(v);
      });
      const first = k => fields[k]?.[0] || "";
      const name = first("name") || [first("first"),first("last")].filter(Boolean).join(" ");
      const company = first("company"), role = first("role");
      const numbers = phoneFields.flatMap(kind => (fields[kind] || []).map(raw => ({kind,raw,key:phoneKey(raw)}))).filter(n => n.key);
      const keys = (fields.id || []).map(id => "id:" + id);
      for (const email of fields.email || []) {
        const mail = normalize(email);
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) && !genericInbox.test(mail.split("@")[0].split("+")[0])) keys.push("email:" + mail);
      }
      if (!keys.length && name.includes(" ") && company) {
        for (const n of numbers) keys.push("fallback:" + JSON.stringify([normalize(name), normalize(company), n.key]));
      }
      const stop = (fields.stop || []).some(v => !allowedFlag.test(normalize(v)));
      return { record: index + 1, name, company, role, numbers, keys, stop, shared: (fields.shared || []).some(v => yesFlag.test(normalize(v))), providedPhone: phoneFields.some(k => fields[k]?.length) };
    });
    // Combine matching identities before looking for shared lines or applying exclusions.
    const parents = grouped.map((_,i) => i);
    function root(i) { while (i !== parents[i]) { parents[i] = parents[parents[i]]; i = parents[i]; } return i; }
    const seen = new Map();
    grouped.forEach((r,i) => r.keys.forEach(k => {
      if (seen.has(k)) parents[root(i)] = root(seen.get(k)); else seen.set(k,i);
    }));
    const owners = new Map(), companyLines = new Set(), stopped = new Set();
    grouped.forEach((r,i) => {
      const group = root(i);
      if (r.stop) stopped.add(group);
      for (const n of r.numbers) {
        if (!owners.has(n.key)) owners.set(n.key,new Set());
        owners.get(n.key).add(group);
        if (n.kind === "office" || r.shared) companyLines.add(n.key);
      }
    });
    const best = new Map();
    const audited = grouped.map((r,i) => {
      const group = root(i);
      const routes = r.numbers.map(n => {
        const shared = owners.get(n.key).size > 1 || companyLines.has(n.key);
        const personal = !shared && (n.kind === "mobile" || n.kind === "direct");
        return {personal, kind:n.kind, raw:n.raw, shared};
      }).sort((a,b) => Number(b.personal)-Number(a.personal) || priority[a.kind]-priority[b.kind]);
      const route = routes[0];
      const reasons = [];
      if (!r.name) reasons.push("Add contact name");
      if (!r.company) reasons.push("Add company");
      if (!r.role) reasons.push("Add job title");
      if (!route) reasons.push(r.providedPhone ? "Correct phone format" : "Add phone number");
      const queue = reasons.length ? 2 : route.personal ? 0 : 1;
      const result = { record:r.record, name:r.name, company:r.company, role:r.role, phone:route?.raw || "", group, queue, reasons, route:route ? (route.shared && route.kind !== "office" ? "Shared line" : routeName[route.kind]) : "No usable number" };
      const existing = best.get(group);
      const preferMobile = queue === 0 && existing?.queue === 0 && result.route === routeName.mobile && existing.route !== routeName.mobile;
      if (!existing || queue < existing.queue || preferMobile || (queue === existing.queue && reasons.length < existing.reasons.length)) best.set(group,result);
      return result;
    });
    const counts = [0,0,0,0], fixes = new Map();
    let suppressed = 0, duplicates = 0;
    for (const r of audited) {
      if (stopped.has(r.group)) {
        r.queue = 3; r.reasons = ["Calling restriction or unclear flag on a matching contact"]; suppressed++;
      } else if (best.get(r.group) !== r) {
        r.queue = 3; r.reasons = ["Duplicate of record " + best.get(r.group).record]; duplicates++;
      } else if (r.queue === 0) r.reasons = ["Use the listed " + r.route.toLowerCase()];
      else if (r.queue === 1) r.reasons = [r.route === "Unlabelled phone" ? "Confirm who answers this number" : "Ask for the named contact or their team"];
      if (r.queue === 2) for (const issue of r.reasons) fixes.set(issue,(fixes.get(issue)||0)+1);
      counts[r.queue]++;
    }
    const topFix = [...fixes].sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]))[0];
    const mobiles = audited.filter(r => r.queue === 0 && r.route === routeName.mobile);
    const otherDirect = audited.filter(r => r.queue === 0 && r.route !== routeName.mobile);
    const callOrder = [...mobiles, ...otherDirect, ...audited.filter(r => r.queue === 1), ...audited.filter(r => r.queue === 2), ...audited.filter(r => r.queue === 3)];
    return { records:audited, callOrder, mobileCount:mobiles.length, counts, total:audited.length, suppressed, duplicates, topFix, stopMapped:mapping.includes("stop") };
  }
  function selectedRecords(report, filter) {
    if (filter === "mobile") return report.callOrder.slice(0, report.mobileCount);
    if (filter === "all") return report.callOrder;
    return report.callOrder.filter(row => row.queue === Number(filter));
  }
  function summary(report) {
    return ["CallTeam lead list check • " + report.total + " records", ...queues.map((q,i) => q + ": " + report.counts[i]), "Cell phones in the direct-call list: " + report.mobileCount, "Held for calling restrictions or unclear flags: " + report.suppressed, "Held as duplicate records: " + report.duplicates, report.topFix ? "Most common repair: " + report.topFix[0] + " (" + report.topFix[1] + " records)" : "No field repairs flagged.", report.stopMapped ? "Calling flags checked from this file." : "No calling restriction column mapped. Check your suppression list before dialling."].join("\n");
  }
  function exportCsv(report,filter) {
    // Spreadsheet apps may execute formula-like source fields even in quoted CSV.
    function makeCell(value) {
      const raw = String(value);
      const safe = /^[\s\uFEFF]*[=+@-]/.test(raw) ? "'" + raw : raw;
      return '"' + safe.replace(/"/g, '""') + '"';
    }
    const entries = selectedRecords(report,filter);
    return "\uFEFF" + [["Source record","Contact","Company","Job title","Queue","Phone route","Selected number","Next action"], ...entries.map(r=>[r.record,r.name,r.company,r.role,queues[r.queue],r.route,r.queue < 2 ? r.phone : "",r.reasons.join(" / ")])].map(row=>row.map(makeCell).join(",")).join("\r\n");
  }
  return { parse, audit, labels, mapHeaders, queues, limits, selectedRecords, summary, exportCsv, phoneKey };
});
