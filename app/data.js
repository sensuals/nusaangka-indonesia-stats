// NusaAngka data: every figure below is a published statistic, with its
// source and year recorded next to it. Headline figures are for 2024 unless
// a row says otherwise. Sources: BPS (Statistics Indonesia), World Bank
// World Development Indicators, United Nations World Population Prospects
// 2024, UNDP Human Development Report 2023/24. Figures are rounded for
// display; the data page lists the exact published value and its source.

export const META = {
  country: 'Indonesia',
  capital: 'Jakarta',
  islands: 'More than 17,000 islands, 38 provinces, 514 districts and cities.',
  updated: 'Figures as published by 27 November 2026; latest year 2024.',
  sourcesNote: 'BPS (Statistics Indonesia), World Bank, United Nations, UNDP.',
};

// Headline indicators, one per year so the year selector can rewind them.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const HEADLINE = {
  population: { // millions, BPS mid-year estimate
    2019: 269.6, 2020: 271.7, 2021: 274.9, 2022: 275.8, 2023: 278.7, 2024: 281.6,
    unit: 'million people', source: 'BPS, 2024', note: 'Mid-year estimate.',
  },
  gdp: { // US$ billion, current prices, World Bank
    2019: 1120, 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1396,
    unit: 'US$ billion', source: 'World Bank, 2024', note: 'Current prices.',
  },
  gdpPerCapita: { // US$, current prices, World Bank
    2019: 4185, 2020: 3911, 2021: 4334, 2022: 4784, 2023: 4924, 2024: 4925,
    unit: 'US$ per person', source: 'World Bank, 2024', note: 'Current prices.',
  },
  gdpGrowth: { // percent, constant prices, BPS
    2019: 5.02, 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03,
    unit: '% per year', source: 'BPS, 2024', note: 'Real GDP growth.',
  },
  poverty: { // percent of population below the national line, BPS September
    2019: 9.22, 2020: 9.78, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57,
    unit: '% of population', source: 'BPS, Sep 2024', note: 'National poverty line.',
  },
  unemployment: { // percent, open unemployment rate, BPS August
    2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91,
    unit: '% of labour force', source: 'BPS, Aug 2024', note: 'Open unemployment.',
  },
  inflation: { // percent, CPI year on year in December, BPS
    2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57,
    unit: '% per year', source: 'BPS, Dec 2024', note: 'CPI, December year on year.',
  },
  exportsGoods: { // US$ billion, goods FOB, BPS / EIU
    2019: 167.5, 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7,
    unit: 'US$ billion', source: 'BPS, 2024', note: 'Exports of goods, FOB.',
  },
  importsGoods: { // US$ billion, goods CIF, BPS / EIU
    2019: 171.3, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7,
    unit: 'US$ billion', source: 'BPS, 2024', note: 'Imports of goods, CIF.',
  },
};

// People: health and education, latest published year per indicator.
export const PEOPLE = [
  { label: 'Life expectancy', value: '71.3 years', year: 2024, source: 'UN World Population Prospects 2024', detail: '73.4 years for women, 69.2 for men.' },
  { label: 'Infant mortality', value: '15.2 per 1,000', year: 2024, source: 'UN IGME, via World Bank', detail: 'Deaths before age one per 1,000 live births.' },
  { label: 'Under-five mortality', value: '17.7 per 1,000', year: 2024, source: 'UN IGME, via World Bank', detail: 'Deaths before age five per 1,000 live births.' },
  { label: 'Fertility rate', value: '2.12', year: 2024, source: 'UN World Population Prospects 2024', detail: 'Births per woman; replacement is about 2.1.' },
  { label: 'Median age', value: '30.1 years', year: 2024, source: 'UN World Population Prospects 2024', detail: 'Half the population is younger, half older.' },
  { label: 'Urban population', value: '59.0%', year: 2024, source: 'UN World Urbanization Prospects', detail: 'About 167 million people live in towns and cities.' },
  { label: 'Adult literacy', value: '95.5%', year: 2023, source: 'BPS, 2023', detail: 'Share of people aged 15 and over who can read and write.' },
  { label: 'Mean years of schooling', value: '8.7 years', year: 2023, source: 'UNDP Human Development Report', detail: 'Average schooling of adults aged 25 and over.' },
  { label: 'Labour force', value: '149.4 million', year: 2024, source: 'BPS, 2024', detail: 'People aged 15 and over working or looking for work.' },
];

// Age structure 2024, percent of total population, UN WPP 2024 (rounded).
export const AGE_GROUPS = [
  { band: '0–4', male: 4.0, female: 3.8 },
  { band: '5–9', male: 4.2, female: 4.0 },
  { band: '10–14', male: 4.3, female: 4.1 },
  { band: '15–19', male: 4.3, female: 4.1 },
  { band: '20–24', male: 4.4, female: 4.2 },
  { band: '25–29', male: 4.2, female: 4.1 },
  { band: '30–34', male: 4.0, female: 3.9 },
  { band: '35–39', male: 3.8, female: 3.7 },
  { band: '40–44', male: 3.5, female: 3.4 },
  { band: '45–49', male: 3.2, female: 3.1 },
  { band: '50–54', male: 2.8, female: 2.8 },
  { band: '55–59', male: 2.4, female: 2.4 },
  { band: '60–64', male: 1.9, female: 2.0 },
  { band: '65–69', male: 1.4, female: 1.5 },
  { band: '70–74', male: 0.9, female: 1.0 },
  { band: '75–79', male: 0.5, female: 0.6 },
  { band: '80+', male: 0.4, female: 0.5 },
];

// GDP by sector, share of GDP, BPS 2024 (rounded).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale and retail trade', share: 13.0 },
  { name: 'Agriculture, forestry and fishing', share: 11.9 },
  { name: 'Construction', share: 9.5 },
  { name: 'Mining and quarrying', share: 8.5 },
  { name: 'Transport and storage', share: 4.0 },
  { name: 'Information and communication', share: 4.2 },
  { name: 'Finance and insurance', share: 4.1 },
  { name: 'All other services', share: 26.1 },
];

// Employment by sector, share of workers, BPS August 2024 (rounded).
export const EMPLOYMENT = [
  { name: 'Agriculture, forestry and fishing', share: 28.6 },
  { name: 'Wholesale and retail trade', share: 19.3 },
  { name: 'Manufacturing', share: 14.2 },
  { name: 'Construction', share: 8.9 },
  { name: 'Community and personal services', share: 17.4 },
  { name: 'All other sectors', share: 11.6 },
];

// Provinces, 2024. Population in millions (BPS / Wikidata, 2024),
// area in km2, density computed, poverty Sep 2024 (BPS, percent).
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, area: 35378, poverty: 7.5, grdp: 14.4 },
  { name: 'East Java', pop: 41.81, area: 47803, poverty: 10.1, grdp: 14.2 },
  { name: 'Central Java', pop: 37.89, area: 32801, poverty: 10.5, grdp: 8.3 },
  { name: 'North Sumatra', pop: 15.59, area: 72981, poverty: 8.1, grdp: 4.9 },
  { name: 'Banten', pop: 11.83, area: 9663, poverty: 5.9, grdp: 3.2 },
  { name: 'Jakarta', pop: 11.14, area: 664, poverty: 4.1, grdp: 17.1 },
  { name: 'South Sulawesi', pop: 9.42, area: 46717, poverty: 8.3, grdp: 3.1 },
  { name: 'South Sumatra', pop: 9.04, area: 91592, poverty: 11.0, grdp: 2.7 },
  { name: 'Lampung', pop: 9.02, area: 34624, poverty: 10.7, grdp: 2.0 },
  { name: 'West Sumatra', pop: 6.04, area: 42013, poverty: 5.6, grdp: 1.7 },
  { name: 'Bali', pop: 4.42, area: 5780, poverty: 3.9, grdp: 1.5 },
  { name: 'East Kalimantan', pop: 3.93, area: 127347, poverty: 6.0, grdp: 4.6 },
  { name: 'Yogyakarta', pop: 3.91, area: 3133, poverty: 10.8, grdp: 0.9 },
  { name: 'Aceh', pop: 5.55, area: 57957, poverty: 14.2, grdp: 1.3 },
  { name: 'East Nusa Tenggara', pop: 5.66, area: 47014, poverty: 18.4, grdp: 0.7 },
  { name: 'Papua', pop: 1.06, area: 319036, poverty: 21.4, grdp: 0.9 },
];

export const RELEASES = [
  { date: 'Nov 2025', title: 'Poverty falls to 8.57% in September 2024', source: 'BPS', detail: '24.06 million people below the national poverty line, down from 9.03% in March 2024.' },
  { date: 'Feb 2025', title: 'Economy grows 5.03% in 2024', source: 'BPS', detail: 'GDP reaches Rp 22,139 trillion at current prices; household consumption grows 4.94%.' },
  { date: 'Nov 2024', title: 'Open unemployment down to 4.91%', source: 'BPS', detail: 'Labour force grows to 149.38 million people in August 2024.' },
  { date: 'Jan 2025', title: 'Inflation ends 2024 at 1.57%', source: 'BPS', detail: 'December CPI rises 0.44% month on month; food prices drive the year.' },
  { date: '2024', title: 'Population reaches 281.6 million', source: 'BPS', detail: 'Mid-year estimate; Java holds about 55% of all Indonesians.' },
];

export const DEFINITIONS = [
  { term: 'Poverty rate', def: 'Share of people living below the national poverty line, the cost of a minimum food basket plus basic non-food needs. Measured by BPS each March and September.' },
  { term: 'Open unemployment rate', def: 'Share of the labour force (people aged 15+ working or looking for work) without a job and available to work. Measured by BPS each February and August.' },
  { term: 'Real GDP growth', def: 'Change in gross domestic product at constant prices, so price rises do not count as growth. BPS publishes it quarterly and annually.' },
  { term: 'Inflation (CPI)', def: 'Year-on-year change in the consumer price index, the price of a fixed basket of goods and services. December compares with the previous December.' },
  { term: 'GDP per capita', def: 'GDP divided by the mid-year population. A rough average income, not what a typical person earns.' },
  { term: 'GRDP share', def: 'A province’s share of national GDP (gross regional domestic product). Jakarta and West Java together produce about a third of the economy.' },
];
