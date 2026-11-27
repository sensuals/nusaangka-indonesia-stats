// NusaAngka boot: hash routing plus the page controls. Every control on a
// page does something visible, and re-renders only that page.

import { render } from './views.js';

const app = document.getElementById('app');

const state = {
  year: 2024,
  gdpView: 'growth',
  popSort: 'pop',
  popQuery: '',
  provinceA: 'West Java',
  provinceB: 'Jakarta',
};

function route() {
  const hash = window.location.hash || '#/';
  const name = hash.replace(/^#\/?/, '').split('/')[0] || '';
  return ['population', 'economy', 'people', 'regions', 'data'].includes(name) ? name : '';
}

function draw() {
  const current = route();
  app.innerHTML = render(current, state);
  // Keep the year selector and the search box usable after every re-render:
  // their values live in `state`, so a re-render never wipes what was typed.
  document.querySelectorAll('.nav a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', target === current);
    a.setAttribute('aria-current', target === current ? 'page' : 'false');
  });
  document.title = current
    ? `NusaAngka — ${current.charAt(0).toUpperCase() + current.slice(1)} · Indonesia in Numbers`
    : 'NusaAngka — Indonesia in Numbers';
  window.scrollTo(0, 0);
}

function rerender(keepFocus) {
  const id = keepFocus ? document.activeElement && document.activeElement.id : null;
  draw();
  if (id) {
    const next = document.getElementById(id);
    if (next) {
      next.focus();
      if (next.tagName === 'INPUT' && next.type === 'search') {
        next.setSelectionRange(next.value.length, next.value.length);
      }
    }
  }
}

document.addEventListener('change', (event) => {
  const el = event.target;
  const action = el.dataset && el.dataset.action;
  if (action === 'year') {
    state.year = Number(el.value);
    draw();
  } else if (action === 'pop-sort') {
    state.popSort = el.value;
    draw();
  } else if (action === 'prov-a') {
    state.provinceA = el.value;
    draw();
  } else if (action === 'prov-b') {
    state.provinceB = el.value;
    draw();
  }
});

document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.dataset && el.dataset.action === 'pop-search') {
    state.popQuery = el.value;
    rerender('pop-search');
  }
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="gdp-view"]');
  if (!button) return;
  state.gdpView = button.dataset.view;
  draw();
});

window.addEventListener('hashchange', draw);

draw();
