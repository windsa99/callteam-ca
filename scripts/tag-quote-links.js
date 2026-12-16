'use strict';

const { parseDocument, DomUtils } = require('htmlparser2');
const destination = '/b2b-appointment-setting-quote/';

// Match a named section, not the order of links. This keeps the source stable
// even when a pricing card or customer review is moved.
function within(link, selector) {
  if (!selector) return true;
  const name = selector.slice(1);
  for (let parent = link.parent; parent?.attribs; parent = parent.parent) {
    if (selector.startsWith('#') && parent.attribs.id === name) return true;
    if (selector.startsWith('.') && (parent.attribs.class || '').split(/\s+/).includes(name)) return true;
  }
  return false;
}

module.exports = function tagQuoteLinks(content, path, source) {
  if (!source) return content;
  const doc = parseDocument(content, { withStartIndices: true });
  const links = DomUtils.findAll(node => node.name === 'a' &&
    [destination, destination + '#quote-builder'].includes(node.attribs.href), doc.children);
  const edits = source.links.map(({ id, within: selector }) => {
    const matches = links.filter(link => within(link, selector));
    if (matches.length !== 1) throw new Error(path + ': expected exactly one quote link for ' + id);
    const link = matches[0];
    const tag = content.slice(link.startIndex, content.indexOf('>', link.startIndex) + 1);
    const href = tag.match(/\shref\s*=\s*["']\/b2b-appointment-setting-quote\//i);
    if (!href) throw new Error(path + ': unexpected quote markup for ' + id);
    return { id, at: link.startIndex + href.index + href[0].length };
  });
  if (links.length !== edits.length || new Set(edits.map(e => e.at)).size !== links.length)
    throw new Error(path + ': quote placements are missing or overlap');
  // Insert the tag before any fragment. Preserve all HTML, including whitespace.
  for (const { id, at } of edits.sort((a,b) => b.at - a.at))
    content = content.slice(0, at) + '?via=' + id + content.slice(at);
  return content;
};
