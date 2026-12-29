const params = new URLSearchParams(location.search);
const pl = params.get("lang") === "pl";
const form = document.querySelector("form");
const {q, genre, platform, reddit} = form.elements;
const grid = document.querySelector("#games");
const genres = {strategy:"Strategia", racing:"Wyścigi", management:"Ekonomia", flight:"Lotnictwo", space:"Loty kosmiczne", tactics:"Taktyka", simulation:"Symulacja", action:"Akcja"};
const label = key => pl && genres[key] || key[0].toUpperCase()+key.slice(1);

if (pl) {
  document.documentElement.lang = "pl";
  document.title = "Games Enhanced — Porty i remaki klasycznych gier";
  document.querySelectorAll("[data-pl]").forEach(el => el.textContent = el.dataset.pl);
  document.querySelector(".languages").setAttribute("aria-label","Język");
  document.querySelector(".brand").href = "?lang=pl";
  grid.setAttribute("aria-label","Gry");
  q.placeholder = "Szukaj projektu lub oryginalnej gry…";
  q.setAttribute("aria-label","Szukaj gier");
  genre.setAttribute("aria-label","Gatunek");
  platform.setAttribute("aria-label","System");
}
for (const link of document.querySelectorAll(".languages a")) {
  if (link.lang === document.documentElement.lang) link.setAttribute("aria-current","page");
  else link.removeAttribute("aria-current");
}
for (const key of [...new Set(games.map(game => game.genre))].sort()) genre.add(new Option(label(key),key));
for (const os of [...new Set(games.flatMap(game => game.platforms))].sort()) platform.add(new Option(pl && os === "Browser" ? "Przeglądarka" : os,os));
for (const input of [q,genre,platform]) input.value = params.get(input.name) || "";

reddit.checked = params.get("source") === "reddit";

function element(parent, tag, value, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  parent.append(node);
  return node;
}

function card(game) {
  const article = element(grid,"article");
  const art = element(article,"div",null,"art");
  art.style.setProperty("--tint",game.color || "#ffcf56");
  const icon = element(art,"img");
  icon.alt = "";
  icon.src = "art/" + (game.art || "pad") + ".svg";
  const copy = element(article,"div",null,"copy");
  const meta = element(copy,"div",label(game.genre),"meta");
  element(meta,"span",game.year);
  const title = element(copy,"h3");
  element(title,"a",game.name).href = (pl && game.plUrl) || game.url;
  element(copy,"small",game.original);
  element(copy,"p",(pl && game.pl) || game.en);
  if (game.discussion) element(copy,"a",pl ? "Dyskusja ↗" : "Discussion ↗","discussion").href = game.discussion;
  element(copy,"div",game.platforms.map(os => pl && os === "Browser" ? "Przeglądarka" : os).join(" · "),"platforms");
}

function matches(game) {
  const normalize = str => str.toLowerCase().replace(/[’\x27]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const text = normalize([game.name,game.original,game.alias,game.year,game.genre,label(game.genre)].join(" "));
  return (!reddit.checked || game.source === "reddit")
    && (!genre.value || game.genre === genre.value)
    && (!platform.value || game.platforms.includes(platform.value))
    && normalize(q.value).split(/\s+/).every(word => text.includes(word));
}

const byName = new Intl.Collator(pl ? "pl" : "en", { sensitivity: "base", numeric: true });
const sortedGames = [...games].sort((a, b) => byName.compare(a.name, b.name));

function render() {
  const results = sortedGames.filter(matches);
  grid.replaceChildren();
  results.forEach(card);
  document.querySelector("output").textContent = results.length + " / " + games.length;
  document.querySelector("#empty").hidden = results.length !== 0;
  const filters = new URLSearchParams();
  if (reddit.checked) filters.set("source","reddit");
  for (const input of [q,genre,platform]) if (input.value) filters.set(input.name,input.value);
  for (const link of document.querySelectorAll(".languages a")) {
    filters.set("lang",link.lang);
    link.href = "?" + filters;
  }
  if (pl) filters.set("lang","pl");
  else filters.delete("lang");
  if (location.protocol !== "file:") history.replaceState(null,"",location.pathname + (filters.size ? "?" + filters : ""));
}
form.addEventListener("input",render);
form.addEventListener("submit",event => event.preventDefault());
form.addEventListener("reset",() => setTimeout(render,0));
render();
