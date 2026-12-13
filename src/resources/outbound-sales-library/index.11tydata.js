const { tools, shortcuts, routes, services } = require("../../../config/outbound-sales-library.json");
const { primarySectionFor } = require("../../_data/outboundLibrary");

function library(data) {
  const articles = [...data.collections.articles].reverse().map(({ url, fileSlug, data: article }) => {
    const section = primarySectionFor(fileSlug);
    return {
      url, title: article.title, description: article.description,
      type: "Guide", track: section.id, label: section.shortLabel,
      detail: article.articleType || article.category, modified: article.modified,
      terms: [article.category, article.cluster, ...(article.topics || [])].join(" ")
    };
  });
  const scripts = data.callScripts.map(script => ({
    url: "/resources/cold-call-scripts/" + script.slug + "/",
    title: script.seoTitle, description: script.metaDescription,
    type: "Script", track: "scripts", label: "Cold call script", detail: script.category,
    objective: script.objective,
    terms: [script.industry, ...script.buyers, script.objective, script.primaryKeyword, ...script.secondaryKeywords].join(" ")
  }));
  // The objection directory is also a published article. Keep its article filters and both search labels.
  const records = new Map();
  function add(entry) {
    const existing = records.get(entry.url);
    if (existing) {
      existing.terms += " " + [entry.title, entry.label, entry.description].join(" ");
      return;
    }
    records.set(entry.url, entry);
  }
  tools.forEach(tool => add({ ...tool, type: "Tool", track: "tools" }));
  articles.forEach(add);
  scripts.forEach(add);
  const featured = [...routes, ...services].filter(item => !records.has(item.url));
  [...shortcuts, ...routes, ...services].forEach(entry => add({
    type: "Resource", track: entry.type === "Research" ? "research" : "resources", ...entry
  }));
  const entries = [...records.values()];
  const featuredPaths = new Set(featured.map(entry => entry.url));
  return { tools, routes, services, entries, directory: entries.filter(entry => !featuredPaths.has(entry.url)) };
}

module.exports = {
  eleventyComputed: {
    hub: library,
    description: data => "Explore " + data.callScripts.length + " cold calling scripts, " +
      data.collections.articles.length + " sales guides and " + tools.length +
      " free B2B tools. Calculate lead generation ROI, check your script and compare real calling benchmarks."
  }
};
