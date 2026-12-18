// Runs inside the page. Returns a list of problems plus a few facts.
(() => {
  const W = document.documentElement.clientWidth;
  const out = { problems: [], facts: {} };
  const p = (m) => out.problems.push(m);
  const de = document.documentElement;
  if (de.scrollWidth > W + 1) p(`horizontal scroll: page ${de.scrollWidth}px wide in ${W}px`);
  // Elements poking past the right edge (ignore the deliberately scrolling nav strip and hidden text)
  const wide = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('.nav-wrap') || el.closest('.sr') || el.classList.contains('sr')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width && r.right > W + 1) wide.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} right=${Math.round(r.right)}`);
  }
  if (wide.length) p(`overflowing elements: ${wide.slice(0, 5).join('; ')}`);
  // Stylesheet and fonts actually applied
  const ff = getComputedStyle(document.body).fontFamily;
  if (!/Barlow/.test(ff)) p(`body font not applied: ${ff}`);
  out.facts.fontsLoaded = document.fonts ? [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight).filter((v, i, a) => a.indexOf(v) === i) : 'n/a';
  if (Array.isArray(out.facts.fontsLoaded) && !out.facts.fontsLoaded.some(f => /Barlow Condensed/.test(f))) p('Barlow Condensed not loaded');
  // Hero scene renders with size
  const hero = document.querySelector('[data-hero-graphic]');
  if (hero) { const r = hero.getBoundingClientRect(); out.facts.hero = [Math.round(r.width), Math.round(r.height)]; if (r.height < 100) p(`hero scene collapsed: ${r.height}px tall`); }
  // Glyph SVGs have size
  const glyphs = [...document.querySelectorAll('svg')].filter(s => { const r = s.getBoundingClientRect(); return getComputedStyle(s).display !== 'none' && (r.width < 4 || r.height < 4) && !s.closest('.sr'); });
  if (glyphs.length) p(`${glyphs.length} svg(s) render at near-zero size`);
  // Topic header wash (color-mix) actually painted
  const th = document.querySelector('.topic-head');
  if (th) { const bg = getComputedStyle(th).backgroundColor; out.facts.topicHeadBg = bg; if (/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) p('topic header background not painted (color-mix unsupported?)'); }
  // Tap targets: links and buttons outside running text
  const small = [];
  for (const a of document.querySelectorAll('a, button, summary')) {
    if (a.closest('p, li p, td, .disclosure, .notice') || a.classList.contains('skip')) continue;
    const cs = getComputedStyle(a); if (cs.display === 'none') continue;
    const r = a.getBoundingClientRect(); if (!r.width) continue;
    if (r.height < 44 || r.width < 24) small.push(`${(a.textContent || '').trim().slice(0, 24)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  if (W < 500 && small.length) p(`small tap targets: ${small.slice(0, 6).join('; ')}`);
  // Text smaller than 12px
  let tiny = 0; for (const el of document.querySelectorAll('body *')) { if (el.childElementCount === 0 && el.textContent.trim() && !el.closest('svg') && !el.closest('.sr') && parseFloat(getComputedStyle(el).fontSize) < 12) tiny++; }
  if (tiny) p(`${tiny} text elements under 12px`);
  // Images without size
  for (const img of document.querySelectorAll('img')) if (!img.complete || !img.naturalWidth) p(`image failed: ${img.src}`);
  // details/summary opens
  const d = document.querySelector('details'); if (d) { d.open = true; const h = d.getBoundingClientRect().height; d.open = false; out.facts.detailsOpens = h > 60; if (h <= 60) p('details does not expand'); }
  out.facts.width = W; out.facts.ua = navigator.userAgent;
  out.facts.errors = window.__errs || [];
  if ((window.__errs || []).length) p(`script errors: ${window.__errs.join(' | ')}`);
  return out;
})()
