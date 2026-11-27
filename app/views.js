// HTML for the list and deal pages, built from the deal data.
// Every value from the data is escaped before it reaches the page.

import { VERDICTS } from "./data.js";
import { discountOf } from "./filters.js";

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

const checkedAt = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

export function verdictChip(deal) {
  return `<span class="verdict verdict-${escape(deal.verdict)}">${escape(VERDICTS[deal.verdict].label)}</span>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <h2><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h2>
  <p class="meta">${escape(deal.store)} &middot; ${escape(deal.category)}</p>
  <p class="price"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s>
    <span class="off">${discountOf(deal)}% off</span></p>
  <p>${verdictChip(deal)}</p>
  <p class="checked">Checked ${checkedAt(deal.checked)} &middot; ${escape(deal.source)}</p>
  <p><a class="store-link" href="${escape(deal.url)}" target="_blank" rel="noopener">See it at ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

export function dealList(shown, total) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. <a href="#/">Clear the filters</a> to see all ${total} deals.</p>`;
  }
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${total} deals</p>
<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

export function dealPage(deal) {
  const alsoAt =
    deal.alsoAt && deal.alsoAt.length
      ? `<h2>Same product, other stores</h2>
<table class="compare">
  <tr><th>Store</th><th>Price</th><th>Against this deal</th></tr>
  ${deal.alsoAt
    .map(
      (row) =>
        `<tr><td>${escape(row.store)}</td><td>${usd(row.price)}</td><td>${
          row.price < deal.price
            ? `${usd(deal.price - row.price)} cheaper there`
            : row.price > deal.price
              ? `${usd(row.price - deal.price)} more there`
              : "Same price"
        }</td></tr>`,
    )
    .join("")}
</table>`
      : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(deal.title)}</h1>
  <p class="meta">${escape(deal.store)} &middot; ${escape(deal.category)}</p>
  <p class="price big"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s>
    <span class="off">${discountOf(deal)}% off</span></p>
  <p>${verdictChip(deal)} <span class="note">${escape(deal.verdictNote)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Sale price</dt><dd>${usd(deal.price)}</dd>
    <dt>Usual price</dt><dd>${usd(deal.was)}</dd>
    <dt>You save</dt><dd>${usd(deal.was - deal.price)}</dd>
    <dt>Checked</dt><dd>${checkedAt(deal.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(deal.source)}</dd>
  </dl>
  ${alsoAt}
  <p><a class="store-link big-link" href="${escape(deal.url)}" target="_blank" rel="noopener">See it at ${escape(deal.store)} &rarr;</a></p>
  <p class="fineprint">No code needed. Prices move during Black Friday — check the price at the store before you buy.</p>
</article>`;
}

export function notFound() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
