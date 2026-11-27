// NusaAngka views: one renderer per page, all driven by the data in
// data.js. Every number on a page is followed by its source and year.

import { AGE_GROUPS, DEFINITIONS, EMPLOYMENT, HEADLINE, META, PEOPLE, PROVINCES, RELEASES, SECTORS, YEARS } from './data.js';
import { barChart, donut, lineChart, pyramid, sparkline } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function num(value, decimals = 1) {
  return Number(value).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function sourceLine(source, year) {
  return `<p class="src">Source: ${esc(source)} · ${year}</p>`;
}

function kpiCard(key, label, format, year) {
  const item = HEADLINE[key];
  const value = item[year];
  const series = YEARS.map((y) => item[y]);
  const change = value - item[year - 1];
  const changeText = year > YEARS[0] ? `${change >= 0 ? '+' : ''}${num(change, 2)} vs ${year - 1}` : 'First year shown';
  return `<article class="kpi">
    <h3>${esc(label)}</h3>
    <p class="kpi-value">${format(value)}</p>
    <p class="kpi-unit">${esc(item.unit)}</p>
    ${sparkline(series)}
    <p class="kpi-change">${esc(changeText)}</p>
    <p class="src">${esc(item.source)}</p>
  </article>`;
}

function overview(state) {
  const y = state.year;
  const topProvinces = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  const growth = YEARS.map((yr) => ({ x: String(yr), y: HEADLINE.gdpGrowth[yr], label: `${HEADLINE.gdpGrowth[yr]}%` }));
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">Indonesia · Official statistics, plainly explained</p>
      <h1>Indonesia in numbers</h1>
      <p class="lede">281.6 million people, the world’s fourth largest population and Southeast Asia’s largest economy — every figure here comes from a named source, with its year.</p>
    </div>
    <div class="year-pick">
      <label for="year-select">Show figures for</label>
      <select id="year-select" data-action="year">${yearOptions(y)}</select>
      <p class="hint">Pick a year and the cards and charts on this page update.</p>
    </div>
  </section>

  <section class="kpis" aria-label="Key indicators">
    ${kpiCard('population', 'Population', (v) => `${num(v)}m`, y)}
    ${kpiCard('gdp', 'GDP', (v) => `$${num(v, 0)}bn`, y)}
    ${kpiCard('gdpPerCapita', 'GDP per person', (v) => `$${num(v, 0)}`, y)}
    ${kpiCard('poverty', 'Poverty rate', (v) => `${num(v, 2)}%`, y)}
    ${kpiCard('unemployment', 'Unemployment', (v) => `${num(v, 2)}%`, y)}
    ${kpiCard('inflation', 'Inflation', (v) => `${num(v, 2)}%`, y)}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Who lives here: age and sex, ${y}</h2>
      <p class="card-sub">A young country: the median age is 30.1 years and about two in three Indonesians are of working age.</p>
      ${pyramid(AGE_GROUPS)}
      ${sourceLine('UN World Population Prospects 2024', 2024)}
      <p><a class="btn" href="#/population">Explore population →</a></p>
    </article>
    <article class="card">
      <h2>How fast the economy grows</h2>
      <p class="card-sub">Real GDP growth, 2019–${y}. The 2020 fall is the pandemic year; growth has held near 5% since.</p>
      ${lineChart(growth.filter((p) => Number(p.x) <= y), { title: 'Real GDP growth' })}
      ${sourceLine('BPS (Statistics Indonesia)', y)}
      <p><a class="btn" href="#/economy">Explore the economy →</a></p>
    </article>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Where people live</h2>
      <p class="card-sub">The six largest provinces hold about two in three Indonesians. Java alone holds about 55%.</p>
      ${barChart(topProvinces.map((p) => ({ label: p.name, value: p.pop, valueLabel: `${num(p.pop)}m` })), { title: 'Largest provinces by population' })}
      ${sourceLine('BPS, 2024', 2024)}
      <p><a class="btn" href="#/regions">Compare provinces →</a></p>
    </article>
    <article class="card">
      <h2>Latest releases</h2>
      <ul class="releases">
        ${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><strong>${esc(r.title)}</strong><span>${esc(r.detail)}</span><em>${esc(r.source)}</em></li>`).join('')}
      </ul>
      <p><a class="btn" href="#/data">Sources and methods →</a></p>
    </article>
  </section>`;
}

function ageTable() {
  return `<table class="data-table">
    <thead><tr><th>Age group</th><th>Men (%)</th><th>Women (%)</th><th>All (%)</th></tr></thead>
    <tbody>${AGE_GROUPS.map((g) => `<tr><td>${g.band}</td><td>${num(g.male)}</td><td>${num(g.female)}</td><td>${num(g.male + g.female)}</td></tr>`).join('')}</tbody>
  </table>`;
}

function provinceRows(state) {
  let list = PROVINCES.map((p) => ({ ...p, density: Math.round((p.pop * 1000000) / p.area) }));
  const q = (state.popQuery || '').trim().toLowerCase();
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
  const key = state.popSort || 'pop';
  list.sort((a, b) => (key === 'name' ? a.name.localeCompare(b.name) : b[key] - a[key]));
  if (!list.length) return '<tr><td colspan="5">No province matches that search. Try another name.</td></tr>';
  return list.map((p) => `<tr><td>${esc(p.name)}</td><td>${num(p.pop)}m</td><td>${num(p.density, 0)}</td><td>${num(p.poverty)}%</td><td>${num(p.grdp)}%</td></tr>`).join('');
}

function population(state) {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `
  <section class="page-head">
    <h1>Population</h1>
    <p class="lede">281.6 million people in 2024 (BPS), the world’s fourth largest population, spread over 17,000 islands and 38 provinces.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Age and sex, 2024</h2>
      ${pyramid(AGE_GROUPS)}
      ${sourceLine('UN World Population Prospects 2024', 2024)}
    </article>
    <article class="card">
      <h2>Age groups in full</h2>
      <p class="card-sub">Children under 15 are about 24% of the population; people 65 and over are about 7%.</p>
      ${ageTable()}
      ${sourceLine('UN World Population Prospects 2024', 2024)}
    </article>
  </section>
  <section class="card">
    <h2>Provinces, 2024</h2>
    <p class="card-sub">Population in millions, density in people per km², poverty in September 2024, GRDP as a share of national GDP. Search or sort the table.</p>
    <div class="controls">
      <label>Search <input id="pop-search" type="search" placeholder="Type a province name" value="${esc(state.popQuery || '')}" data-action="pop-search"></label>
      <label>Sort by
        <select id="pop-sort" data-action="pop-sort">
          <option value="pop"${state.popSort === 'pop' ? ' selected' : ''}>Largest population</option>
          <option value="density"${state.popSort === 'density' ? ' selected' : ''}>Highest density</option>
          <option value="poverty"${state.popSort === 'poverty' ? ' selected' : ''}>Highest poverty</option>
          <option value="name"${state.popSort === 'name' ? ' selected' : ''}>Name A–Z</option>
        </select>
      </label>
    </div>
    <table class="data-table">
      <thead><tr><th>Province</th><th>Population</th><th>Density</th><th>Poverty</th><th>GRDP share</th></tr></thead>
      <tbody>${provinceRows(state)}</tbody>
    </table>
    <p class="src">Population: BPS 2024 (16 provinces shown, ${num(total)}m of 281.6m people). Poverty: BPS, September 2024. Density: population divided by land area.</p>
  </section>`;
}

function economy(state) {
  const y = state.year;
  const growth = YEARS.filter((yr) => yr <= y).map((yr) => ({ x: String(yr), y: HEADLINE.gdpGrowth[yr], label: `${HEADLINE.gdpGrowth[yr]}%` }));
  const trade = YEARS.filter((yr) => yr <= y).map((yr) => ({ x: String(yr), y: HEADLINE.exportsGoods[yr], label: `$${HEADLINE.exportsGoods[yr]}bn` }));
  const view = state.gdpView || 'growth';
  const chart = view === 'growth'
    ? lineChart(growth, { title: 'Real GDP growth' })
    : barChart(trade.map((p) => ({ label: p.x, value: p.y, valueLabel: `$${p.y}bn` })), { title: 'Exports of goods', labelWidth: 60 });
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">GDP of $1.40 trillion in 2024 (World Bank), growing 5.03% in real terms (BPS). Manufacturing is the largest sector; household consumption is the largest driver of demand.</p>
  </section>
  <section class="card">
    <div class="controls">
      <label>Show figures for <select id="year-select" data-action="year">${yearOptions(y)}</select></label>
      <span class="toggle" role="group" aria-label="Chart view">
        <button type="button" data-action="gdp-view" data-view="growth"${view === 'growth' ? ' class="active" aria-pressed="true"' : ''}>Growth</button>
        <button type="button" data-action="gdp-view" data-view="exports"${view === 'exports' ? ' class="active" aria-pressed="true"' : ''}>Exports</button>
      </span>
    </div>
    <h2>${view === 'growth' ? `Real GDP growth, 2019–${y}` : `Exports of goods, 2019–${y}`}</h2>
    <div class="chart-wide">${chart}</div>
    ${sourceLine(view === 'growth' ? 'BPS (Statistics Indonesia)' : 'BPS, goods FOB', y)}
    <p class="kpi-line"><strong>${y}:</strong> GDP $${num(HEADLINE.gdp[y], 0)}bn · GDP per person $${num(HEADLINE.gdpPerCapita[y], 0)} · growth ${num(HEADLINE.gdpGrowth[y], 2)}% · inflation ${num(HEADLINE.inflation[y], 2)}% · exports $${num(HEADLINE.exportsGoods[y], 1)}bn · imports $${num(HEADLINE.importsGoods[y], 1)}bn.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>What the economy makes</h2>
      <p class="card-sub">Share of GDP by sector, 2024.</p>
      <div class="donut-wrap">${donut(SECTORS.slice(0, 5), { center: '18.7%', centerSub: 'manufacturing' })}
      <ul class="legend">${SECTORS.map((s) => `<li><span>${esc(s.name)}</span><strong>${num(s.share)}%</strong></li>`).join('')}</ul></div>
      ${sourceLine('BPS, 2024', 2024)}
    </article>
    <article class="card">
      <h2>Where people work</h2>
      <p class="card-sub">Share of workers by sector, August 2024.</p>
      ${barChart(EMPLOYMENT.map((s) => ({ label: s.name, value: s.share, valueLabel: `${num(s.share)}%` })), { title: 'Employment by sector', labelWidth: 190 })}
      ${sourceLine('BPS, August 2024', 2024)}
      <p>Unemployment in ${y} is ${num(HEADLINE.unemployment[y], 2)}% of the labour force; the labour force is ${num(149.4, 1)} million people (BPS, 2024).</p>
    </article>
  </section>
  <section class="card">
    <h2>Prices and trade</h2>
    <p class="card-sub">Inflation (CPI, December year on year) and goods trade, 2019–${y}.</p>
    <div class="chart-wide">${lineChart(YEARS.filter((yr) => yr <= y).map((yr) => ({ x: String(yr), y: HEADLINE.inflation[yr], label: `${HEADLINE.inflation[yr]}%` })), { title: 'Inflation' })}</div>
    ${sourceLine('BPS, December', y)}
    <p>Exports of goods were $${num(HEADLINE.exportsGoods[y], 1)}bn in ${y} and imports $${num(HEADLINE.importsGoods[y], 1)}bn — a goods surplus of $${num(HEADLINE.exportsGoods[y] - HEADLINE.importsGoods[y], 1)}bn (BPS, ${y}).</p>
  </section>`;
}

function people() {
  return `
  <section class="page-head">
    <h1>People: health and education</h1>
    <p class="lede">How long Indonesians live, how healthy their children are, and how much schooling they get — the figures behind the averages.</p>
  </section>
  <section class="kpis people-kpis" aria-label="People indicators">
    ${PEOPLE.map((p) => `<article class="kpi">
      <h3>${esc(p.label)}</h3>
      <p class="kpi-value">${esc(p.value)}</p>
      <p class="kpi-unit">${esc(p.detail)}</p>
      <p class="src">${esc(p.source)} · ${p.year}</p>
    </article>`).join('')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Life expectancy, 2024</h2>
      ${barChart([
        { label: 'Women', value: 73.4, valueLabel: '73.4 years', color: '#0e7c7b' },
        { label: 'All', value: 71.3, valueLabel: '71.3 years', color: '#0f2a43' },
        { label: 'Men', value: 69.2, valueLabel: '69.2 years', color: '#e8a317' },
      ], { title: 'Life expectancy by sex', labelWidth: 70 })}
      ${sourceLine('UN World Population Prospects 2024', 2024)}
      <p>Life expectancy rose from 69.9 years in 2010 to 71.3 in 2024 — about four extra years of life in a generation (UN).</p>
    </article>
    <article class="card">
      <h2>Child survival, 2024</h2>
      ${barChart([
        { label: 'Under-five deaths', value: 17.7, valueLabel: '17.7', color: '#0e7c7b' },
        { label: 'Infant deaths', value: 15.2, valueLabel: '15.2', color: '#0f2a43' },
        { label: 'Neonatal deaths', value: 9.2, valueLabel: '9.2', color: '#e8a317' },
      ], { title: 'Deaths per 1,000 live births', labelWidth: 150 })}
      ${sourceLine('UN IGME, via World Bank', 2024)}
      <p>Under-five deaths fell from 33 per 1,000 in 2000 to 17.7 in 2024 — nearly halved in a generation (UN IGME).</p>
    </article>
  </section>
  <section class="card">
    <h2>Schooling</h2>
    <p class="card-sub">Adults average 8.7 years of schooling (UNDP, 2023) — about the end of junior secondary school — while 95.5% of adults can read and write (BPS, 2023). A child starting school today can expect about 13 years of education (UNESCO, 2023).</p>
    <p>What this means in practice: nearly every child now finishes primary school, but fewer than half of young adults reach university, and schooling varies sharply between Jakarta and the eastern provinces. See <a href="#/regions">Regions</a> for the provincial picture.</p>
  </section>`;
}

function provinceCard(p) {
  const density = Math.round((p.pop * 1000000) / p.area);
  return `<article class="kpi">
    <h3>${esc(p.name)}</h3>
    <p class="kpi-value">${num(p.pop)}m</p>
    <p class="kpi-unit">people · density ${num(density, 0)}/km²</p>
    <p class="kpi-line">Poverty ${num(p.poverty)}% · GRDP ${num(p.grdp)}% of GDP</p>
    <p class="src">BPS, 2024 · poverty Sep 2024</p>
  </article>`;
}

function provinceOptions(selected) {
  return PROVINCES.map((p) => `<option value="${esc(p.name)}"${p.name === selected ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
}

function regions(state) {
  const a = PROVINCES.find((p) => p.name === state.provinceA) || PROVINCES[0];
  const b = PROVINCES.find((p) => p.name === state.provinceB) || PROVINCES[1];
  const densityA = Math.round((a.pop * 1000000) / a.area);
  const densityB = Math.round((b.pop * 1000000) / b.area);
  return `
  <section class="page-head">
    <h1>Regions</h1>
    <p class="lede">38 provinces, from Jakarta — 11.1 million people in 664 km² — to Papua — 1.1 million in 319,036 km². Pick two provinces and compare them.</p>
  </section>
  <section class="card">
    <h2>Compare two provinces</h2>
    <div class="controls">
      <label>First province <select id="prov-a" data-action="prov-a">${provinceOptions(a.name)}</select></label>
      <label>Second province <select id="prov-b" data-action="prov-b">${provinceOptions(b.name)}</select></label>
    </div>
    <div class="kpis compare">${provinceCard(a)}${provinceCard(b)}</div>
    <p class="kpi-line">${esc(a.name)} is ${num(a.pop / b.pop, 1)}× the population of ${esc(b.name)}, and its density is ${num(densityA / densityB, 1)}× as high. Poverty is ${num(a.poverty)}% in ${esc(a.name)} against ${num(b.poverty)}% in ${esc(b.name)} (BPS, 2024).</p>
  </section>
  <section class="card">
    <h2>All provinces in the table</h2>
    <p class="card-sub">Population, density, poverty and GRDP share. Sort it on the <a href="#/population">Population</a> page.</p>
    ${barChart([...PROVINCES].sort((x, y) => y.pop - x.pop).slice(0, 10).map((p) => ({ label: p.name, value: p.pop, valueLabel: `${num(p.pop)}m` })), { title: 'Ten largest provinces' })}
    ${sourceLine('BPS, 2024', 2024)}
    <table class="data-table">
      <thead><tr><th>Province</th><th>Population</th><th>Density /km²</th><th>Poverty</th><th>GRDP share</th></tr></thead>
      <tbody>${[...PROVINCES].sort((x, y) => y.pop - x.pop).map((p) => `<tr><td>${esc(p.name)}</td><td>${num(p.pop)}m</td><td>${num(Math.round((p.pop * 1000000) / p.area), 0)}</td><td>${num(p.poverty)}%</td><td>${num(p.grdp)}%</td></tr>`).join('')}</tbody>
    </table>
    ${sourceLine('BPS, 2024; poverty September 2024', 2024)}
  </section>`;
}

function dataPage() {
  const rows = [
    ['Population', '281.6 million', '2024', 'BPS mid-year estimate'],
    ['GDP', 'US$ 1,396 billion', '2024', 'World Bank, current prices'],
    ['GDP per person', 'US$ 4,925', '2024', 'World Bank, current prices'],
    ['Real GDP growth', '5.03%', '2024', 'BPS, constant prices'],
    ['Poverty rate', '8.57%', 'Sep 2024', 'BPS, national line'],
    ['Open unemployment', '4.91%', 'Aug 2024', 'BPS'],
    ['Inflation (CPI)', '1.57%', 'Dec 2024', 'BPS, year on year'],
    ['Life expectancy', '71.3 years', '2024', 'UN World Population Prospects'],
    ['Infant mortality', '15.2 per 1,000', '2024', 'UN IGME'],
    ['Adult literacy', '95.5%', '2023', 'BPS'],
    ['Mean years of schooling', '8.7 years', '2023', 'UNDP'],
    ['Exports of goods', 'US$ 264.7 billion', '2024', 'BPS, FOB'],
    ['Imports of goods', 'US$ 233.7 billion', '2024', 'BPS, CIF'],
    ['Urban population', '59.0%', '2024', 'UN'],
    ['Median age', '30.1 years', '2024', 'UN World Population Prospects'],
  ];
  return `
  <section class="page-head">
    <h1>Data, sources and methods</h1>
    <p class="lede">Every figure on this site, in one table, with its source and year. Nothing here is estimated by NusaAngka: figures are published statistics, rounded for display.</p>
  </section>
  <section class="card">
    <h2>Headline figures</h2>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody>
    </table>
    <p><a class="btn" href="data.csv" download>Download the figures as CSV</a></p>
    <p class="src">The CSV holds the same headline figures, one row per indicator and year. Province figures are in the tables on the Population and Regions pages.</p>
  </section>
  <section class="card">
    <h2>Definitions</h2>
    <dl class="defs">${DEFINITIONS.map((d) => `<dt>${esc(d.term)}</dt><dd>${esc(d.def)}</dd>`).join('')}</dl>
  </section>
  <section class="card">
    <h2>Methods and limits</h2>
    <ul class="methods">
      <li>Population uses the BPS mid-year estimate (281.6 million, 2024). The UN estimate for the same year is 283.5 million; the two differ because they use different methods, and this site uses the national figure.</li>
      <li>Provincial populations are the 2024 figures published for each province; the 16 provinces shown cover about 97% of the country. Density is population divided by land area.</li>
      <li>Provincial poverty rates are BPS figures for September 2024, rounded to one decimal place.</li>
      <li>GDP in US dollars comes from the World Bank; GDP growth, poverty, unemployment and inflation come from BPS. Where sources disagree, the page says which source it uses.</li>
      <li>Figures are rounded for display. Small differences from other publications are usually rounding, or a later revision by the source.</li>
    </ul>
    <h2>Sources</h2>
    <ul class="methods">
      <li>BPS — Statistics Indonesia (bps.go.id): population, GDP growth, poverty, unemployment, inflation, trade, literacy.</li>
      <li>World Bank — World Development Indicators (data.worldbank.org): GDP, GDP per person, mortality via UN IGME.</li>
      <li>United Nations — World Population Prospects 2024 (population.un.org): population structure, life expectancy, fertility, urban share.</li>
      <li>UNDP — Human Development Report 2023/24: mean years of schooling.</li>
    </ul>
  </section>`;
}

export function render(route, state) {
  if (route === 'population') return population(state);
  if (route === 'economy') return economy(state);
  if (route === 'people') return people(state);
  if (route === 'regions') return regions(state);
  if (route === 'data') return dataPage(state);
  return overview(state);
}

export { META };
