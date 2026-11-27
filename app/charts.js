// NusaAngka charts: small SVG chart builders, no library. Every chart is
// drawn from the data in data.js, with labelled axes and values on the bars
// so a screenshot stays readable when it is shrunk.

const TEAL = '#0e7c7b';
const NAVY = '#0f2a43';
const AMBER = '#e8a317';
const LIGHT = '#cfe8e7';
const GREY = '#5a6b76';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function fmt(value, decimals = 1) {
  return Number(value).toFixed(decimals);
}

// Horizontal bar chart. rows: [{label, value, suffix}]. Returns SVG text.
export function barChart(rows, options = {}) {
  const width = options.width || 560;
  const barHeight = options.barHeight || 26;
  const gap = options.gap || 10;
  const labelWidth = options.labelWidth || 150;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const height = rows.length * (barHeight + gap) + 8;
  const valueWidth = 64;
  const plotWidth = width - labelWidth - valueWidth - 8;
  let parts = [`<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${esc(options.title || 'Bar chart')}"><title>${esc(options.title || 'Bar chart')}</title>`];
  rows.forEach((row, i) => {
    const y = 4 + i * (barHeight + gap);
    const w = Math.max(2, (row.value / max) * plotWidth);
    const color = row.color || (i === 0 ? AMBER : TEAL);
    parts.push(
      `<text x="0" y="${y + barHeight * 0.68}" font-size="13" fill="${NAVY}">${esc(row.label)}</text>`,
      `<rect x="${labelWidth}" y="${y}" width="${w}" height="${barHeight}" rx="4" fill="${color}"/>`,
      `<text x="${labelWidth + w + 6}" y="${y + barHeight * 0.68}" font-size="13" font-weight="600" fill="${NAVY}">${esc(row.valueLabel || fmt(row.value))}${row.suffix || ''}</text>`,
    );
  });
  parts.push('</svg>');
  return parts.join('');
}

// Line chart with labelled points. points: [{x (label), y (number)}].
export function lineChart(points, options = {}) {
  const width = options.width || 560;
  const height = options.height || 240;
  const padL = 44, padR = 16, padT = 18, padB = 30;
  const values = points.map((p) => p.y);
  let min = Math.min(...values), max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min || 1;
  min -= span * 0.15; max += span * 0.15;
  const px = (i) => padL + (i * (width - padL - padR)) / (points.length - 1 || 1);
  const py = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  const area = `${line} L${px(points.length - 1).toFixed(1)},${height - padB} L${px(0).toFixed(1)},${height - padB} Z`;
  let parts = [`<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${esc(options.title || 'Line chart')}">`];
  parts.push(`<path d="${area}" fill="${LIGHT}" opacity="0.55"/>`);
  parts.push(`<path d="${line}" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);
  points.forEach((p, i) => {
    parts.push(
      `<circle cx="${px(i)}" cy="${py(p.y)}" r="4.5" fill="#fff" stroke="${TEAL}" stroke-width="2.5"/>`,
      `<text x="${px(i)}" y="${py(p.y) - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="${NAVY}">${esc(p.label || fmt(p.y))}</text>`,
      `<text x="${px(i)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="${GREY}">${esc(p.x)}</text>`,
    );
  });
  parts.push('</svg>');
  return parts.join('');
}

// Population pyramid: bands with male share to the left, female to the right.
export function pyramid(bands, options = {}) {
  const width = options.width || 560;
  const rowH = options.rowHeight || 17;
  const height = bands.length * rowH + 34;
  const mid = width / 2;
  const max = Math.max(...bands.map((b) => Math.max(b.male, b.female)), 1);
  const scale = (mid - 34) / max;
  let parts = [`<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Population pyramid, 2024">`];
  parts.push(
    `<text x="${mid - 40}" y="16" text-anchor="end" font-size="12" font-weight="700" fill="${NAVY}">Men</text>`,
    `<text x="${mid + 40}" y="16" text-anchor="start" font-size="12" font-weight="700" fill="${TEAL}">Women</text>`,
  );
  bands.forEach((b, i) => {
    const y = 22 + i * rowH;
    const mw = b.male * scale, fw = b.female * scale;
    parts.push(
      `<rect x="${mid - mw}" y="${y}" width="${mw}" height="${rowH - 3}" fill="${NAVY}"/>`,
      `<rect x="${mid}" y="${y}" width="${fw}" height="${rowH - 3}" fill="${TEAL}"/>`,
      `<text x="${mid}" y="${y + rowH * 0.62}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${esc(b.band)}</text>`,
    );
  });
  parts.push(`<text x="8" y="${height - 6}" font-size="12" fill="${GREY}">Share of population, %, 2024. Source: UN World Population Prospects 2024.</text>`);
  parts.push('</svg>');
  return parts.join('');
}

// Donut chart for sector shares. slices: [{name, share}].
export function donut(slices, options = {}) {
  const size = options.size || 220;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, hole = r * 0.58;
  const colors = [TEAL, NAVY, AMBER, '#3a9e9d', '#7fb3b2', '#d97b29', '#8aa8b8', '#5b7a8c', '#b7c9d1'];
  let parts = [`<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${esc(options.title || 'Share chart')}">`];
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const a0 = angle, a1 = angle + (s.share / 100) * Math.PI * 2;
    angle = a1;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + hole * Math.cos(a1), yi1 = cy + hole * Math.sin(a1);
    const xi0 = cx + hole * Math.cos(a0), yi0 = cy + hole * Math.sin(a0);
    parts.push(`<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${hole},${hole} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`);
  });
  parts.push(`<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${NAVY}">${esc(options.center || '')}</text>`);
  parts.push(`<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="${GREY}">${esc(options.centerSub || '')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}

// Small inline sparkline for a KPI card.
export function sparkline(values, options = {}) {
  const width = options.width || 120, height = options.height || 36;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const px = (i) => (i * width) / (values.length - 1 || 1);
  const py = (v) => 4 + (1 - (v - min) / span) * (height - 8);
  const d = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true"><path d="${d}" fill="none" stroke="${TEAL}" stroke-width="2"/></svg>`;
}
