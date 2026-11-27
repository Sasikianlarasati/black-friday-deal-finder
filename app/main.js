// Wiring for the deal finder: hash routes, live search and filters.
// The list re-renders from filters.js on every keystroke or change, so
// what the page shows is always what the controls say.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its verdict and store comparison
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { deals, CHECKED_DAY } from "./data.js";
import { applyFilters, sortDeals, categories, stores, bestEverCount } from "./filters.js";
import { dealList, dealPage, notFound } from "./views.js";

const app = document.getElementById("app");

const state = { query: "", category: "", store: "", verdict: "", minDiscount: 0, sort: "verdict" };

function option(value, label, selected) {
  return `<option value="${value}"${selected ? " selected" : ""}>${label}</option>`;
}

function filterBar() {
  return `<form class="filters" id="filters">
  <label>Search <input type="search" id="q" value="" placeholder="Try “airpods” or “TV”" autocomplete="off"></label>
  <label>Category <select id="category">
    ${option("", "All categories")}
    ${categories().map((c) => option(c, c)).join("")}
  </select></label>
  <label>Store <select id="store">
    ${option("", "All stores")}
    ${stores().map((s) => option(s, s)).join("")}
  </select></label>
  <label>Verdict <select id="verdict">
    ${option("", "Any verdict")}
    ${option("best-ever", "Best price ever")}
    ${option("strong", "Strong deal")}
    ${option("routine", "Routine sale")}
  </select></label>
  <label>Discount <select id="minDiscount">
    ${option("0", "Any discount")}
    ${option("25", "25% off or more")}
    ${option("40", "40% off or more")}
    ${option("50", "50% off or more")}
  </select></label>
  <label>Sort <select id="sort">
    ${option("verdict", "Best verdict first")}
    ${option("discount", "Biggest discount")}
    ${option("price-low", "Lowest price")}
    ${option("price-high", "Highest price")}
  </select></label>
</form>`;
}

function renderList() {
  const shown = sortDeals(applyFilters(state), state.sort);
  app.innerHTML = `<h1>Real Deal Friday</h1>
<p class="intro">${deals.length} Black Friday deals, each price checked on ${CHECKED_DAY} at the store or in a deals source that names it. ${bestEverCount()} of them are the lowest price their source has ever seen.</p>
${filterBar()}
<div id="results">${dealList(shown, deals.length)}</div>`;
  const rerender = () => {
    document.getElementById("results").innerHTML = dealList(
      sortDeals(applyFilters(state), state.sort),
      deals.length,
    );
  };
  document.getElementById("q").addEventListener("input", (e) => {
    state.query = e.target.value;
    rerender();
  });
  for (const [id, key] of [
    ["category", "category"],
    ["store", "store"],
    ["verdict", "verdict"],
    ["minDiscount", "minDiscount"],
    ["sort", "sort"],
  ]) {
    document.getElementById(id).addEventListener("change", (e) => {
      state[key] = key === "minDiscount" ? Number(e.target.value) : e.target.value;
      rerender();
    });
  }
  // Restore the controls after a re-render keeps the list in sync.
  document.getElementById("q").value = state.query;
  document.getElementById("category").value = state.category;
  document.getElementById("store").value = state.store;
  document.getElementById("verdict").value = state.verdict;
  document.getElementById("minDiscount").value = String(state.minDiscount);
  document.getElementById("sort").value = state.sort;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  const filterMatch = location.hash.match(/^#\/\?(.+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Real Deal Friday`;
    app.innerHTML = found ? dealPage(found) : notFound();
  } else {
    // A filtered view can be linked to, e.g. #/?verdict=best-ever&sort=discount.
    if (filterMatch) {
      const params = new URLSearchParams(filterMatch[1]);
      state.query = params.get("q") ?? "";
      state.category = params.get("category") ?? "";
      state.store = params.get("store") ?? "";
      state.verdict = params.get("verdict") ?? "";
      state.minDiscount = Number(params.get("minDiscount") ?? 0) || 0;
      state.sort = params.get("sort") ?? "verdict";
    }
    document.title = "Real Deal Friday — Black Friday deals, checked";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
