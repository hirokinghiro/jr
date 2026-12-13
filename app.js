"use strict";

const routeOptions = document.querySelector("#route-options");
const scopeLabel = document.querySelector("#route-scope");
const routeSegments = document.querySelector("#route-segments");
const routeMap = document.querySelector("#route-map");
const details = document.querySelector("#details");
const searchForm = document.querySelector("#station-search");
const searchInput = document.querySelector("#station-query");
const searchResults = document.querySelector("#search-results");

const stationDirectory = "https://www.jr-odekake.net/railroad/eki/";
const trainGuide = "https://www.train-guide.westjr.co.jp/";
const routePlanner = "https://www.jr-odekake.net/railroad/mydia/";
const stationCodes = {
  osaka: "0610130", kyobashi: "0610511", tennoji: "0620831",
  otori: "0621913", "higashi-hagoromo": "0621951", wakayama: "0622091",
  hineno: "0621924", "rinku-town": "0622601", "kansai-airport": "0622602"
};

let route = railwayRoutes[0];
let stationId = route.stations[0][0];

function renderRoutes() {
  const activeRouteId = route.parentId ?? route.id;
  routeOptions.innerHTML = railwayRoutes.filter((item) => !item.parentId).map((item) => `
    <button class="route-option" type="button" data-route="${item.id}"
      aria-pressed="${item.id === activeRouteId}" style="--route-color:${item.color}">
      <span class="line-code" aria-hidden="true">${item.code}</span>
      <span class="route-name">${item.name}<small>${item.extent}</small></span>
      <span class="route-arrow" aria-hidden="true">›</span>
    </button>`).join("");

  routeSegments.hidden = activeRouteId !== "hanwa";
  routeSegments.innerHTML = routeSegments.hidden ? "" : railwayRoutes
    .filter((item) => item.id === "hanwa" || item.parentId === "hanwa")
    .map((item) => `<button type="button" data-route="${item.id}" aria-pressed="${item.id === route.id}">
      ${item.parentId ? `羽衣支線 ${item.extent}` : item.extent}
    </button>`).join("");
}

function renderMap() {
  const mapItems = route.stations.map(([id, name], index) => `
    <li class="map-item${index === route.stations.length - 1 && !route.circular ? " last" : ""}">
      <button type="button" data-station="${id}" class="station-button" aria-pressed="${stationId === id}">
        <span class="station-dot" aria-hidden="true"></span>
        <span>${name}<span class="station-suffix">駅</span></span>
        <span class="station-arrow" aria-hidden="true">›</span>
      </button>
    </li>`);
  if (route.circular) {
    mapItems.push(`<li class="map-item last loop-return"><span class="station-dot" aria-hidden="true"></span>
      大阪駅に戻る</li>`);
  }
  routeMap.innerHTML = mapItems.join("");
}

function renderDetails() {
  const [, name, reading, connections] = route.stations.find(([id]) => id === stationId);
  const stationCode = stationCodes[stationId];
  const stationUrl = stationCode ? `https://eki.jr-odekake.net/top?id=${stationCode}` : stationDirectory;
  details.innerHTML = `
    <div class="detail-top">
      <div class="detail-kicker">駅情報</div>
      <div class="detail-title"><h2 id="detail-heading" tabindex="-1">${name}<span>駅</span></h2></div>
      <p class="station-reading">${reading} ／ ${route.name}</p>
      ${connections.length ? `<p class="station-reading">主な乗り換え　${connections.join("・")}</p>` : ""}
      <a class="official-station" href="${stationUrl}" target="_blank" rel="noopener">${stationCode ? "この駅の時刻表・構内図" : "JR西日本の駅情報検索"} ↗</a>
    </div>
    <div class="official-section">
      <h3>列車位置・到着時刻</h3>
      <p class="official-description">リアルタイムの列車位置と各駅への到着予測は未連携です。</p>
      <div class="official-options">
        <a href="${trainGuide}" target="_blank" rel="noopener">
          <strong>列車の走行位置・遅れ <span aria-hidden="true">↗</span></strong>
          <small>JR西日本で「近畿エリア」から路線を選択</small>
        </a>
        <a href="${routePlanner}" target="_blank" rel="noopener">
          <strong>時刻表で到着時刻を調べる <span aria-hidden="true">↗</span></strong>
          <small>JRおでかけネットの時刻・運賃検索</small>
        </a>
      </div>
      <button type="button" class="back-to-station" id="back-to-station">路線図の選択駅へ ↑</button>
    </div>`;
}

function focusDetails() {
  document.querySelector("#detail-heading").focus({preventScroll: true});
  if (window.matchMedia("(max-width: 760px)").matches) details.scrollIntoView({block: "start"});
}

function selectRoute(id, selectedStation) {
  route = railwayRoutes.find((item) => item.id === id);
  stationId = selectedStation ?? route.stations[0][0];
  document.documentElement.style.setProperty("--active-line", route.color);
  scopeLabel.textContent = `${route.name}　${route.extent}`;
  renderRoutes();
  renderMap();
  renderDetails();
}

function normalizeSearch(value) {
  return value.normalize("NFKC").trim().replace(/駅$/, "")
    .replace(/[ァ-ヶ]/g, (character) => String.fromCharCode(character.charCodeAt(0) - 0x60));
}

function updateSearch() {
  const query = normalizeSearch(searchInput.value);
  searchResults.hidden = !query;
  if (!query) {
    searchResults.replaceChildren();
    return [];
  }
  const results = railwayRoutes.flatMap((item) => item.stations
    .filter(([, name, reading]) => normalizeSearch(name).includes(query) || reading.includes(query))
    .map(([id, name]) => ({route: item, id, name})));
  searchResults.innerHTML = `<p role="status">${results.length ? `${results.length}件の駅` : "掲載路線に一致する駅がありません"}</p>` +
    results.map(({route: item, id, name}) => `<button type="button" data-route="${item.id}" data-station="${id}">${name}駅 <small>${item.name}</small></button>`).join("");
  return results;
}

function openSearchResult(routeId, id) {
  selectRoute(routeId, id);
  searchInput.value = "";
  updateSearch();
  focusDetails();
}

routeOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-route]");
  if (!button || (route.parentId ?? route.id) === button.dataset.route) return;
  selectRoute(button.dataset.route);
  routeOptions.querySelector('[aria-pressed="true"]').focus();
});
routeSegments.addEventListener("click", (event) => {
  const button = event.target.closest("[data-route]");
  if (!button || route.id === button.dataset.route) return;
  selectRoute(button.dataset.route);
  routeSegments.querySelector('[aria-pressed="true"]').focus();
});
routeMap.addEventListener("click", (event) => {
  const button = event.target.closest("[data-station]");
  if (!button) return;
  stationId = button.dataset.station;
  renderMap();
  renderDetails();
  focusDetails();
});
details.addEventListener("click", (event) => {
  if (event.target.id === "back-to-station") routeMap.querySelector('[aria-pressed="true"]').focus();
});
searchInput.addEventListener("input", updateSearch);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = updateSearch();
  if (results.length === 1) {
    openSearchResult(results[0].route.id, results[0].id);
  } else {
    searchResults.querySelector("button")?.focus();
  }
});
searchResults.addEventListener("click", (event) => {
  const button = event.target.closest("[data-station]");
  if (button) openSearchResult(button.dataset.route, button.dataset.station);
});
searchInput.closest(".route-card").addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || searchResults.hidden) return;
  searchInput.value = "";
  updateSearch();
  searchInput.focus();
});

selectRoute(route.id);
