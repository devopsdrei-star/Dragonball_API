const API_URL = "https://dragonball-api.com/api/characters";
const resultsEl = document.getElementById("results");
const statusText = document.getElementById("status-text");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const cardTemplate = document.getElementById("card-template");


renderState("Search to load characters.", "empty");
statusText.textContent = "Type a name and hit search.";


function renderState(message, className) {
  resultsEl.innerHTML = "";
  const el = document.createElement("div");
  el.className = className;
  el.textContent = message;
  resultsEl.appendChild(el);
}

function mapPayload(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];
  return payload.items || payload.characters || payload.data || payload.results || [];
}

function parseNumber(value) {
  if (value === null || value === undefined) return null;
  const num = Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) ? num : null;
}

function setBar(valueEl, barEl, rawValue, rawMax) {
  valueEl.textContent = rawValue ?? "-";
  const valueNum = parseNumber(rawValue);
  const maxNum = parseNumber(rawMax) || valueNum || 100;
  const pct = valueNum && maxNum ? Math.min(100, Math.max(6, Math.round((valueNum / maxNum) * 100))) : 0;
  barEl.style.width = valueNum ? `${pct}%` : "6%";
  barEl.classList.toggle("is-empty", !valueNum);
}

async function fetchCharacters(query = "") {
  const url = query ? `${API_URL}?name=${encodeURIComponent(query)}` : API_URL;
  statusText.textContent = "Loading...";
  resultsEl.setAttribute("aria-busy", "true");
  renderState("Fetching characters...", "loading");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    const payload = await response.json();
    const list = mapPayload(payload);

    if (!list || list.length === 0) {
      renderState("No characters found. Try another name.", "empty");
      statusText.textContent = "No results.";
      return;
    }

    resultsEl.innerHTML = "";
    const fragment = document.createDocumentFragment();

    list.forEach((item) => {
      const card = cardTemplate.content.cloneNode(true);
      const imgEl = card.querySelector(".card__img");
      const titleEl = card.querySelector(".card__title");
      const metaEl = card.querySelector(".card__meta");
      const descEl = card.querySelector(".card__desc");

      imgEl.src = item.image || item.imageUrl || "";
      imgEl.alt = item.name ? `${item.name} portrait` : "Character portrait";
      titleEl.textContent = item.name || "Unknown";
      metaEl.textContent = [item.race || "Race unknown", item.affiliation || ""].filter(Boolean).join(" • ");
      descEl.textContent = item.description || "No description available.";

      const kiValueEl = card.querySelector(".stat-ki");
      const kiFillEl = card.querySelector(".stat-ki-fill");
      const maxKiValueEl = card.querySelector(".stat-max-ki");
      const maxKiFillEl = card.querySelector(".stat-max-ki-fill");

      setBar(kiValueEl, kiFillEl, item.ki, item.maxKi || item.ki);
      setBar(maxKiValueEl, maxKiFillEl, item.maxKi, item.maxKi || item.ki);

      card.querySelector(".stat-gender").textContent = item.gender || "-";

      card.querySelector(".stat-affiliation").textContent = item.affiliation || "-";
      card.querySelector(".stat-origin").textContent = item.originPlanet || item.planet || "-";

      fragment.appendChild(card);
    });

    resultsEl.appendChild(fragment);
    statusText.textContent = `Showing ${list.length} characters.`;
  } catch (err) {
    console.error(err);
    renderState("Something went wrong. Please try again.", "error");
    statusText.textContent = "Error loading characters.";
  } finally {
    resultsEl.setAttribute("aria-busy", "false");
  }
}

function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    renderState("Please enter a name to search.", "empty");
    statusText.textContent = "Waiting for a search term.";
    return;
  }
  fetchCharacters(query);
}

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});
