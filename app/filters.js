// Search, filter and sort for the deal list. Pure functions over the
// deals in data.js: no DOM here, so the list page and the detail page
// share one set of rules.

import { deals, VERDICTS } from "./data.js";

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function verdictRank(deal) {
  return VERDICTS[deal.verdict].rank;
}

export function categories() {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores() {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function matchQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  return `${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(q);
}

export function applyFilters({ query = "", category = "", store = "", verdict = "", minDiscount = 0 }) {
  return deals.filter(
    (d) =>
      matchQuery(d, query) &&
      (category === "" || d.category === category) &&
      (store === "" || d.store === store) &&
      (verdict === "" || d.verdict === verdict) &&
      discountOf(d) >= minDiscount,
  );
}

export function sortDeals(list, sort) {
  const copy = [...list];
  if (sort === "discount") return copy.sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
  if (sort === "price-low") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return copy.sort((a, b) => b.price - a.price);
  if (sort === "verdict")
    return copy.sort((a, b) => verdictRank(a) - verdictRank(b) || discountOf(b) - discountOf(a));
  return copy.sort((a, b) => discountOf(b) - discountOf(a));
}

export function bestEverCount() {
  return deals.filter((d) => d.verdict === "best-ever").length;
}

export function biggestSaving() {
  return deals.reduce((best, d) => (d.was - d.price > best.was - best.price ? d : best), deals[0]);
}
