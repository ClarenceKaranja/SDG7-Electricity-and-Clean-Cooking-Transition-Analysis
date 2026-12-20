/* SDG 7 dashboard. Every figure shown comes from data.js, which src/build.py writes. */
(function () {
  "use strict";
  const { lineChart, scatter, bars, countryList, placeList, at, guess, dates } = window.SDGKit;
  const D = window.SDG_DATA, H = D.head;
  const $ = (id) => document.getElementById(id);
  const pct = (v) => `${v.toFixed(1)}%`;
  const LIGHT = "var(--c2)", STOVE = "var(--c3)";
  const POT = "M3 8h14v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM0 9h3v3H0ZM17 9h3v3h-3ZM2 5h16v2H2ZM9 2h2v3H9Z";

  guess({ shape: POT, size: [23, 24], columns: 20, truth: H.kenya_cook, near: 4,
    reveal: [`It is ${H.kenya_cook} of every 100.`, `In Uganda it is ${H.uganda_cook}, although ${H.uganda_power} of every 100 people there have electricity.`] });

  const place = $("place");
  placeList(place, D, (id, c) => (c.s.power || []).length && (c.s.cook || []).length);
  let chart;
  function draw() {
    const p = D.regions[place.value] || D.countries[place.value], a = at(p.s.power, H.last), b = at(p.s.cook, H.last);
    $("says").textContent = a === null || b === null ? `${p.name} has no figures for ${H.last}.` : `${p.name} in ${H.last}: ${pct(a)} of people have electricity and ${pct(b)} cook mainly with clean fuels.`;
    const view = { series: [{ name: "Electricity", colour: LIGHT, values: p.s.power }, { name: "Clean cooking", colour: STOVE, values: p.s.cook }], format: pct, tick: (t) => `${t}%`,
      from: H.first, to: H.last, max: 100, height: 320, label: `${p.name}: share of people with electricity and with clean cooking since ${H.first}.` };
    if (chart) chart.update(view); else chart = lineChart($("lines"), view);
  }
  place.value = "SSF"; place.addEventListener("change", draw); draw();

  const dots = Object.entries(D.countries).map(([id, c]) => ({ id, name: c.name, x: at(c.s.power, H.last), y: at(c.s.cook, H.last) })).filter((p) => p.x !== null && p.y !== null)
    .map((p) => ({ ...p, colour: p.x >= 50 && p.y < 50 ? "var(--c4)" : "var(--c1)" }));
  const country = $("country"), names = Object.fromEntries(Object.entries(D.regions).map(([k, r]) => [k, r.name]));
  countryList(country, D.countries, names, (id) => dots.some((p) => p.id === id));
  const plot = scatter($("scatter"), { points: dots, chosen: "KEN", x: [0, 100], y: [0, 100], xTicks: [0, 25, 50, 75, 100], yTicks: [0, 25, 50, 75, 100], xTick: (t) => `${t}%`, yTick: (t) => `${t}%`,
    xName: "People with electricity (up: clean cooking)", key: [["Half or more have electricity, under half cook clean", "var(--c4)"], ["Other countries", "var(--c1)"]],
    describe: (p) => `${pct(p.x)} have electricity and ${pct(p.y)} cook mainly with clean fuels.`,
    columns: [["Country", (p) => p.name], ["Electricity", (p) => pct(p.x)], ["Clean cooking", (p) => pct(p.y)]],
    label: `Electricity and clean cooking by country in ${H.last}.`, onPick: (id) => { country.value = id; plot.update({ chosen: id }); } });
  country.value = "KEN"; country.addEventListener("change", () => plot.update({ chosen: country.value }));

  bars($("widest"), { max: 100, rows: [...dots].sort((a, b) => b.x - b.y - a.x + a.y).slice(0, 10).map((p) => ({ name: p.name,
    values: [{ value: p.x, text: `${Math.round(p.x)} electricity`, colour: LIGHT }, { value: p.y, text: `${Math.round(p.y)} clean cooking`, colour: STOVE }] })) });

  $("dates").textContent = dates(D.sources);
})();
