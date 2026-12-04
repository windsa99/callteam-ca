(() => {
  "use strict";
  const model = window.CallTeamLeadList;
  const page = document.querySelector(".ll-page");
  if (!page || !model) return;
  page.classList.add("ll-enabled");
  const el = id => document.getElementById("ll-" + id);
  const node = (tag, value, cls) => {
    const element = document.createElement(tag);
    if (value !== undefined) element.textContent = value;
    if (cls) element.className = cls;
    return element;
  };
  let dataset = null, report = null, pageNumber = 0, request = 0;
  const pageSize = 20;
  const number = value => value.toLocaleString("en-CA");
  function clearResult() {
    report = null; pageNumber = 0;
    el("results").hidden = true;
    for (const key of ["rows","counts"]) el(key).replaceChildren();
    el("view").value = "all";
    el("copy-fallback").value = ""; el("copy-fallback").hidden = true;
    el("status").textContent = "";
    el("copy").textContent = "Copy list summary";
  }
  function reset() {
    request++; dataset = null; clearResult();
    el("columns").replaceChildren(); el("work").hidden = true;
    el("error").hidden = true; el("error").textContent = "";
    el("file").value = ""; el("paste").value = ""; el("map").open = false;
    el("source").textContent = "List loaded";
  }
  function warn(message) { el("error").textContent = message; el("error").hidden = false; }
  function renderRows() {
    const filter = el("view").value;
    const entries = model.selectedRecords(report,filter);
    const start = pageNumber * pageSize;
    const slice = entries.slice(start,start + pageSize);
    const body = document.createDocumentFragment();
    for (const item of slice) {
      const tr = node("tr"), who = node("td"), queue = node("td"), action = node("td");
      who.append(node("strong",item.name || "Name missing"),node("small",[item.role, item.company || "Company missing"].filter(Boolean).join(" · ")));
      const badge = node("span",model.queues[item.queue],"ll-queue ll-q" + item.queue);
      queue.append(badge);
      action.append(node("span",item.reasons.join(" · ")));
      if (item.queue < 2) action.append(node("small",item.phone));
      tr.append(node("td",String(item.record)),who,queue,action); body.append(tr);
    }
    if (!slice.length) {
      const tr = node("tr"), td = node("td","No records in this queue."); td.colSpan = 4; tr.append(td); body.append(tr);
    }
    el("rows").replaceChildren(body);
    el("prev").disabled = pageNumber === 0;
    el("more").disabled = start + pageSize >= entries.length;
    el("range").textContent = entries.length ? (start + 1) + "–" + number(start + slice.length) + " of " + number(entries.length) : "0 records";
    el("export").disabled = !entries.length;
  }
  function showResults() {
    if (!dataset) return;
    el("error").hidden = true; clearResult();
    const mapping = [...el("columns").querySelectorAll("select")].map(s=>s.value);
    if (mapping.every(v=>v === "ignore")) {
      el("map").open = true;
      warn("Choose at least one column to check, then select Use these columns.");
      el("work").scrollIntoView({block:"start"}); return;
    }
    report = model.audit(dataset.rows,mapping);
    el("results").hidden = false; el("map").open = false;
    const unknown = mapping.filter(v=>v === "ignore").length;
    el("map-label").textContent = "Check your column labels (" + (mapping.length-unknown) + " of " + mapping.length + " assigned)";
    el("total").textContent = number(report.total) + (report.total === 1 ? " record checked" : " records checked") + " · " + dataset.label;
    report.counts.forEach((count,index)=>{
      const box = node("div",undefined,"ll-metric ll-m" + index);
      box.append(node("strong",number(count)),node("span",model.queues[index])); el("counts").append(box);
    });
    const [direct,routed,repair,held] = report.counts;
    const insight = [];
    if (report.mobileCount) insight.push("Call " + number(report.mobileCount) + (report.mobileCount === 1 ? " cell phone first." : " cell phones first."));
    const desk = direct - report.mobileCount;
    if (desk) insight.push((report.mobileCount ? "Then try " : "Start with ") + number(desk) + (desk === 1 ? " direct work number." : " direct work numbers."));
    if (!direct && routed) insight.push("Call the company and ask for the person on your list.");
    if (repair && report.topFix) insight.push("Most common fix: " + report.topFix[0].toLowerCase() + " (" + number(report.topFix[1]) + (report.topFix[1] === 1 ? " record)." : " records)."));
    if (!direct && !routed && !repair && held) insight.push("Keep these records out of the dialler until you review the hold reason.");
    el("next").textContent = insight.join(" ");
    const holdTally = held ? number(report.suppressed) + " held for do-not-call or unclear flags · " + number(report.duplicates) + " held as duplicates. " : "";
    el("flag-note").textContent = holdTally + (report.stopMapped ? "Check your do-not-call list before dialling." : "No do-not-call column selected. Check your do-not-call list before dialling.");
    renderRows();
    el("status").textContent = "Check complete. " + el("total").textContent + ".";
    el("results-title").focus({preventScroll:true}); el("results").scrollIntoView({block:"start"});
  }
  function load(text,label) {
    let parsed;
    try { parsed = model.parse(text); } catch (e) { warn(e.message); return; }
    dataset = {...parsed,label};
    const initial = model.mapHeaders(parsed.headers);
    const options = Object.entries(model.labels);
    parsed.headers.forEach((header,i)=>{
      const field = node("label"), select = node("select");
      field.append(node("span", header || "Column " + (i+1)));
      for (const [key,title] of options) select.add(new Option(title,key));
      select.value = initial[i]; field.append(select); el("columns").append(field);
    });
    el("source").textContent = label + " · " + number(parsed.rows.length) + (parsed.rows.length === 1 ? " record" : " records");
    el("work").hidden = false; el("map-label").textContent = "Check your column labels";
    showResults();
  }
  async function loadFile(file) {
    if (!file) return;
    reset(); const generation = request;
    if (file.size > model.limits.bytes) { warn("Choose a file smaller than 3 MB."); return; }
    if (!/\.(csv|tsv|txt)$/i.test(file.name)) { warn("Export your spreadsheet as CSV or TSV, then choose the file again."); return; }
    el("status").textContent = "Reading file on this device.";
    try { const text = await file.text(); if (generation === request) load(text,"Your file"); }
    catch { if (generation === request) warn("This file could not be read. Try the CSV again or paste the rows."); }
  }
  for (const b of page.querySelectorAll("[data-sample]")) b.addEventListener("click",()=>{
    reset(); load(JSON.parse(el("sample-data").textContent),"Fictional sample");
  });
  el("run-paste").addEventListener("click",()=>{
    const text = el("paste").value; reset(); el("paste").value = text;
    load(text,"Pasted list");
  });
  el("file").addEventListener("change",()=>loadFile(el("file").files[0]));
  const drop = el("drop");
  for (const event of ["dragenter","dragover"]) drop.addEventListener(event,e=>{e.preventDefault(); drop.classList.add("ll-dragging");});
  drop.addEventListener("dragleave",()=>drop.classList.remove("ll-dragging"));
  drop.addEventListener("drop",e=>{e.preventDefault(); drop.classList.remove("ll-dragging"); loadFile(e.dataTransfer.files[0]);});
  el("clear").addEventListener("click",()=>{reset(); el("file").focus(); el("status").textContent = "List cleared.";});
  el("recheck").addEventListener("click",showResults);
  el("columns").addEventListener("change",()=>{clearResult(); el("status").textContent = "Select Use these columns to update your list.";});
  el("view").addEventListener("change",()=>{pageNumber = 0; renderRows();});
  el("prev").addEventListener("click",()=>{pageNumber--; renderRows();});
  el("more").addEventListener("click",()=>{pageNumber++; renderRows();});
  el("export").addEventListener("click",()=>{
    if (!report) return;
    const csv = model.exportCsv(report,el("view").value);
    const url = URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const link = node("a"); link.href = url; link.download = el("view").value === "mobile" ? "CallTeam-cell-phones.csv" : "CallTeam-call-queue.csv";
    document.body.append(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    el("status").textContent = "Queue CSV prepared.";
  });
  el("copy").addEventListener("click",async()=>{
    if (!report) return;
    const text = model.summary(report), generation = request;
    try {
      await navigator.clipboard.writeText(text);
      if (generation === request) { el("copy").textContent = "Summary copied"; el("status").textContent = "Team summary copied."; }
    } catch {
      if (generation !== request) return;
      const area = el("copy-fallback"); area.hidden = false; area.value = text; area.focus(); area.select();
      el("status").textContent = "Summary selected. Use your device’s copy command.";
    }
  });
})();
