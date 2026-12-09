/* Правки для «Расписания 25-ПРО-1» (2026-12-09), все добавочные, без них компонент ведёт себя как раньше:
   - CSS-переменные --seg-size, --seg-weight, --seg-lh, --seg-ls, --seg-icon, --seg-gap, --seg-dir у <glass-tab-bar>
     (размер/вес подписи и иконки, зазор, порядок «иконка над подписью» или наоборот);
   - атрибут no-selection: прячет индикатор и активный слой, когда ни одна вкладка не выбрана. */
(() => {
  const f2 = (v) => (Math.round(v * 100) / 100).toString();
  const fill = (d, evenodd) => `<path d="${d}" fill="currentColor"${evenodd ? ' fill-rule="evenodd"' : ''}/>`;
  const line = (d, w) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const gearPath = () => {
    const n = 8, R = 10.4, r = 8.2, pts = [];
    for (let i = 0; i < n; i++) {
      const t = (Math.PI * 2 * i) / n;
      [[r, -0.27], [R, -0.15], [R, 0.15], [r, 0.27]].forEach(([rr, w]) => pts.push(`${f2(12 + rr * Math.cos(t + w))} ${f2(12 + rr * Math.sin(t + w))}`));
    }
    return `M${pts.join('L')}Z`;
  };
  const gearFill = () => `<path d="${gearPath()} M15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0Z" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/>`;
  const gearLine = () => line(`${gearPath()} M15.2 12a3.2 3.2 0 1 0-6.4 0 3.2 3.2 0 1 0 6.4 0Z`, 1.5);

  const aperture = () => {
    let d = 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z';
    const v = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      v.push([12 + 3.7 * Math.cos(a), 12 + 3.7 * Math.sin(a)]);
      d += `M${f2(v[i][0])} ${f2(v[i][1])}L${f2(12 + 9 * Math.cos(a + 1.25))} ${f2(12 + 9 * Math.sin(a + 1.25))}`;
    }
    d += `M${v.map((p) => p.map(f2).join(' ')).join('L')}Z`;
    return line(d, 1.6);
  };

  const ICONS = {
    house: fill('M12 2.9a1.2 1.2 0 0 0-.8.3L2.6 10.6a1 1 0 0 0 1.3 1.5l.9-.8V19a2 2 0 0 0 2 2h3.4v-5.3c0-.6.4-1 1-1h1.6c.6 0 1 .4 1 1V21h3.4a2 2 0 0 0 2-2v-7.7l.9.8a1 1 0 0 0 1.3-1.5l-8.6-7.4a1.2 1.2 0 0 0-.8-.3Z'),
    bell: fill('M12 2.4c-.8 0-1.4.6-1.4 1.4v.7A6.1 6.1 0 0 0 5.9 10.5v3.9l-1.6 2.4a.9.9 0 0 0 .8 1.4h13.8a.9.9 0 0 0 .8-1.4l-1.6-2.4v-3.9a6.1 6.1 0 0 0-4.7-6v-.7c0-.8-.6-1.4-1.4-1.4ZM9.3 19.2a2.8 2.8 0 0 0 5.4 0Z'),
    gearshape: gearFill(),
    plus: line('M12 4.5v15M4.5 12h15', 2),
    'plus.thin': line('M12 4.8v14.4M4.8 12h14.4', 1.5),
    'tray.full': fill('M6.3 4h11.4c.9 0 1.6.6 1.9 1.4L21.5 12v5.8a2.2 2.2 0 0 1-2.2 2.2H4.7a2.2 2.2 0 0 1-2.2-2.2V12l1.9-6.6C4.7 4.6 5.4 4 6.3 4ZM4.6 12.4h4.3c.5 0 .8.4.9.8a2.2 2.2 0 0 0 4.4 0c.1-.4.4-.8.9-.8h4.3l-1.6-6c-.1-.3-.3-.4-.6-.4H6.8c-.3 0-.5.1-.6.4ZM8 7.4h8v1.5H8ZM7.4 9.9h9.2v1.5H7.4Z', true),
    'cloud.moon': fill('M15.2 2.3a6.3 6.3 0 1 0 6.6 8.6 5.1 5.1 0 0 1-6.6-8.6Z') + fill('M7.4 21.5h8.8a3.6 3.6 0 0 0 .5-7.2 5.1 5.1 0 0 0-9.6-1A4.1 4.1 0 0 0 7.4 21.5Z'),
    'square.stack': fill('M7.4 3h9.2c.7 0 1.3.5 1.4 1.2H6c.1-.7.7-1.2 1.4-1.2ZM5.4 5.9h13.2c.8 0 1.5.6 1.6 1.4H3.8c.1-.8.8-1.4 1.6-1.4ZM4.8 8.8h14.4a2.3 2.3 0 0 1 2.3 2.3v7.6a2.3 2.3 0 0 1-2.3 2.3H4.8a2.3 2.3 0 0 1-2.3-2.3v-7.6a2.3 2.3 0 0 1 2.3-2.3Z'),
    person: fill('M12 11.8a4.4 4.4 0 1 0 0-8.8 4.4 4.4 0 0 0 0 8.8ZM4.3 20.2c0-3.4 3.4-6.1 7.7-6.1s7.7 2.7 7.7 6.1c0 .5-.4.8-.9.8H5.2c-.5 0-.9-.3-.9-.8Z'),
    'camera.aperture': aperture(),
    bag: fill('M8 8V7.2a4 4 0 0 1 8 0V8h2.3c.5 0 .9.4 1 .9l1 11a1.9 1.9 0 0 1-1.9 2.1H5.6a1.9 1.9 0 0 1-1.9-2.1l1-11c.1-.5.5-.9 1-.9Zm1.7 0h4.6v-.8a2.3 2.3 0 0 0-4.6 0Z', true),
    waveform: line('M3.5 10.5v3M7 7.5v9M10.5 4v16M14 8v8M17.5 5.5v13M21 10v4', 2),
    checkmark: line('M5 12.6l4.4 4.4L19 7.4', 3),
  };

  const OUTLINE = {
    house: line('M3.4 11.2 12 3.9l8.6 7.3M5.6 9.6v9.3c0 .9.7 1.6 1.6 1.6h3.1v-5.2c0-.4.3-.7.7-.7h2c.4 0 .7.3.7.7v5.2h3.1c.9 0 1.6-.7 1.6-1.6V9.6', 1.6),
    bell: line('M6.6 10.6a5.4 5.4 0 0 1 10.8 0v3.9l1.7 2.5c.2.3 0 .7-.4.7H5.3c-.4 0-.6-.4-.4-.7l1.7-2.5ZM9.8 19.6a2.3 2.3 0 0 0 4.4 0M12 3.1v2', 1.6),
    gearshape: gearLine(),
    'square.stack': line('M7.3 3.8h9.4M5.4 6.7h13.2M5 9.6h14c1 0 1.8.8 1.8 1.8v7c0 1-.8 1.8-1.8 1.8H5c-1 0-1.8-.8-1.8-1.8v-7c0-1 .8-1.8 1.8-1.8Z', 1.6),
    person: line('M12 11.4a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8ZM5 20.3c0-3.2 3.1-5.6 7-5.6s7 2.4 7 5.6', 1.6),
    bag: line('M8.6 8V7.2a3.4 3.4 0 0 1 6.8 0V8M6 8.6h12l1 11.3c.1.7-.5 1.3-1.2 1.3H6.2c-.7 0-1.3-.6-1.2-1.3Z', 1.6),
  };

  const svg = (inner, cls) => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${inner}</svg>`;
  const key = (name) => String(name || '').replace(/\.fill$/, '');
  const isRaw = (name) => String(name || '').trim().startsWith('<');
  const icon = (name) => (!name ? '' : isRaw(name) ? name : svg(ICONS[key(name)] || ''));
  const dualIcon = (name, outlineName) => {
    if (!name) return '';
    const k = key(name);
    const f = isRaw(name) ? name : svg(ICONS[k] || '');
    const o = outlineName ? (isRaw(outlineName) ? outlineName : svg(OUTLINE[key(outlineName)] || ICONS[key(outlineName)] || '')) : isRaw(name) ? name : svg(OUTLINE[k] || ICONS[k] || '');
    return `<span class="dual"><span class="f">${f}</span><span class="o">${o}</span></span>`;
  };

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const haptic = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
  const canRefract = (() => {
    try {
      const b = navigator.userAgentData && navigator.userAgentData.brands;
      return !!(b && b.some((x) => /Chromium/.test(x.brand)));
    } catch (e) { return false; }
  })();

  const maps = new Map();
  const MAP_K = 0.6;
  const lensMap = (aspect) => {
    const key = Math.max(0.6, Math.round(aspect * 10) / 10);
    if (maps.has(key)) return maps.get(key);
    const H = 120, W = Math.round(H * key), c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d'), img = ctx.createImageData(W, H);
    const r = Math.min(W, H) / 2, ax = Math.max(W / 2 - r, 0), ay = Math.max(H / 2 - r, 0), band = r * 0.42, mag = 1 - 1 / 1.18;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const px = x + 0.5 - W / 2, py = y + 0.5 - H / 2;
        const qx = Math.max(Math.abs(px) - ax, 0), qy = Math.max(Math.abs(py) - ay, 0), dist = Math.hypot(qx, qy), d = r - dist;
        let dx = 0, dy = 0;
        if (d > 0) {
          dx = -px * mag;
          dy = -py * mag;
          if (d < band && dist > 0) {
            const t = 1 - d / band, k = t * t * 0.62 * r;
            dx += (Math.sign(px) * qx / dist) * k;
            dy += (Math.sign(py) * qy / dist) * k;
          }
        }
        const i = (y * W + x) * 4;
        img.data[i] = clamp(128 + (dx / (MAP_K * r)) * 127, 0, 255);
        img.data[i + 1] = clamp(128 + (dy / (MAP_K * r)) * 127, 0, 255);
        img.data[i + 2] = 128;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const url = c.toDataURL('image/png');
    maps.set(key, url);
    return url;
  };

  const LUM = '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .2126 .7152 .0722 0 0';
  const BOOST = '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.25 0';
  const dm = (k, res) => `<feDisplacementMap class="dm" data-k="${k}" in="SourceGraphic" in2="m" scale="20" xChannelSelector="R" yChannelSelector="G" result="${res}"/>`;
  const lensFilter = (mode) => mode === 'warm' ? `
  <feImage class="map" x="0" y="0" width="100" height="50" preserveAspectRatio="none" result="m"/>
  ${dm(1, 'm0')}${dm(1.14, 'm1')}
  <feColorMatrix in="m0" type="matrix" values="${LUM}" result="l0"/>
  <feColorMatrix in="m1" type="matrix" values="${LUM}" result="l1"/>
  <feComposite in="l1" in2="l0" operator="arithmetic" k2="1" k3="-1" result="a1"/>
  <feComposite in="l0" in2="l1" operator="arithmetic" k2="1" k3="-1" result="b1"/>
  <feMerge result="e1"><feMergeNode in="a1"/><feMergeNode in="b1"/></feMerge>
  <feColorMatrix in="e1" type="matrix" values="${BOOST}" result="k1"/>
  <feFlood flood-color="#ff9a3c" flood-opacity=".45"/>
  <feComposite in2="k1" operator="in" result="w1"/>
  <feMerge><feMergeNode in="m0"/><feMergeNode in="w1"/></feMerge>` : `
  <feImage class="map" x="0" y="0" width="100" height="50" preserveAspectRatio="none" result="m"/>
  ${dm(1.08, 'd1')}
  <feColorMatrix in="d1" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/>
  ${dm(0.96, 'd2')}
  <feColorMatrix in="d2" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" result="gb"/>
  <feComposite in="r" in2="gb" operator="arithmetic" k2="1" k3="1"/>`;

  const capsule = (x, y, w, h) => {
    const r = Math.min(h, w) / 2;
    return `M${f2(x + r)} ${f2(y)}H${f2(x + w - r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x + w - r)} ${f2(y + h)}H${f2(x + r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x + r)} ${f2(y)}Z`;
  };

  const rubber = (o) => 0.3 * (1 - 1 / (1 + o * 1.8));

  const fillet = (ax, r1, bx, r2, spacing) => {
    const D = bx - ax;
    if (D <= 0) return null;
    const rm = (r1 + r2) / 2, Rn = spacing / 2 + (spacing * spacing) / (8 * rm);
    const a1 = r1 + Rn, a2 = r2 + Rn, fx = (a1 * a1 - a2 * a2 + D * D) / (2 * D), fy2 = a1 * a1 - fx * fx;
    if (fy2 <= 0) return null;
    const Fy = Math.sqrt(fy2);
    if (Fy <= Rn + 0.3) return null;
    return { Rn, Fx: ax + fx, Fy, t1x: ax + (fx * r1) / a1, t1y: (Fy * r1) / a1, t2x: bx + ((fx - D) * r2) / a2, t2y: (Fy * r2) / a2 };
  };

  const capLayers = (x, y, w, h, out) => {
    const r = Math.min(w, h) / 2;
    const circ = 'radial-gradient(closest-side,#000 calc(100% - .75px),transparent)';
    if (w - 2 * r < 0.5) { out.push([circ, x, y, w, h]); return; }
    out.push([circ, x, y, 2 * r, h], [circ, x + w - 2 * r, y, 2 * r, h], ['linear-gradient(#000,#000)', x + r, y, w - 2 * r, h]);
  };

  class Spring {
    constructor(v, k, c) { this.x = v; this.t = v; this.v = 0; this.k = k; this.c = c; }
    step(dt) {
      const a = -this.k * (this.x - this.t) - this.c * this.v;
      this.v += a * dt;
      this.x += this.v * dt;
      if (Math.abs(this.v) < 0.002 && Math.abs(this.x - this.t) < 0.0015) { this.x = this.t; this.v = 0; return false; }
      return true;
    }
    snap(v) { this.x = this.t = v; this.v = 0; }
  }

  let uid = 0;


  const sheets = new Map();
  const canAdopt = (() => {
    try { return 'adoptedStyleSheets' in Document.prototype && 'replaceSync' in CSSStyleSheet.prototype && !!new CSSStyleSheet(); } catch (e) { return false; }
  })();
  const applyCSS = (root, css) => {
    if (canAdopt) {
      let sh = sheets.get(css);
      if (!sh) { sh = new CSSStyleSheet(); sh.replaceSync(css); sheets.set(css, sh); }
      root.adoptedStyleSheets = [sh];
    } else {
      const st = document.createElement('style');
      st.textContent = css;
      root.prepend(st);
    }
  };

  const BASE = `
:host{--ink:#000;--muted:var(--ink);--tint:var(--ink);--tint-dur:.22s;--tint-ease:ease;display:block;position:relative;-webkit-tap-highlight-color:transparent;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter",system-ui,sans-serif;color:var(--ink)}
@supports (color:light-dark(#000,#fff)){:host{--ink:light-dark(#000,#fff)}}
:host([theme=light]){color-scheme:light}
:host([theme=dark]){color-scheme:dark}
:host([hidden]){display:none}
*{box-sizing:border-box}
svg{display:block;overflow:visible}
button{all:unset;box-sizing:border-box;cursor:pointer}
.track,button,.seg{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
.liq{position:absolute;inset:-28px;pointer-events:none;z-index:0}
.liq>svg,.liq>.gl{position:absolute;inset:0;width:100%;height:100%}
.sh{color:rgb(0 0 0/.13)}
.hl{fill:none;stroke:rgb(0 0 0/.085);stroke-width:1.2}
.rim>path{fill:none;stroke:currentColor;stroke-width:2}
.gl{background:rgb(250 250 252/.6);-webkit-backdrop-filter:blur(14px) saturate(1.9);backdrop-filter:blur(14px) saturate(1.9);overflow:hidden;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
.glow{position:absolute;inset:0;background:radial-gradient(90px circle at var(--hx,50%) var(--hy,50%),rgb(255 255 255/.8),transparent);opacity:var(--g,0)}
.rim{color:rgb(255 255 255/.95);-webkit-mask:linear-gradient(#000,rgb(0 0 0/.35) 55%,rgb(0 0 0/.75));mask:linear-gradient(#000,rgb(0 0 0/.35) 55%,rgb(0 0 0/.75))}
.lens{background:rgb(255 255 255/.12)}
@supports (color:light-dark(#000,#fff)){
.sh{color:light-dark(rgb(0 0 0/.13),rgb(0 0 0/.5))}
.hl{stroke:light-dark(rgb(0 0 0/.085),rgb(255 255 255/.07))}
.gl{background:light-dark(rgb(250 250 252/.6),rgb(30 30 33/.55))}
.glow{background:radial-gradient(90px circle at var(--hx,50%) var(--hy,50%),light-dark(rgb(255 255 255/.8),rgb(255 255 255/.2)),transparent)}
.rim{color:light-dark(rgb(255 255 255/.95),rgb(255 255 255/.32))}
.lens{background:light-dark(rgb(255 255 255/.12),rgb(255 255 255/.05));--lens-edge:light-dark(rgb(0 0 0/.16),rgb(255 255 255/.24))}
}
.fg{position:relative;z-index:1}
.track{position:relative;display:flex;height:100%;touch-action:none;cursor:pointer;outline:none}
.ind,.lens{position:absolute;left:0;top:0;width:0;height:0;border-radius:999px;pointer-events:none;contain:layout style}
.ind{z-index:0;background:var(--bar-tint);opacity:calc(1 - var(--lift,0))}
.lens{z-index:2;opacity:var(--lift,0);visibility:hidden;box-shadow:inset 0 0 0 1px var(--lens-edge,rgb(0 0 0/.16)),inset 0 1.5px 1px rgb(255 255 255/.95),inset 0 -1px 1px rgb(255 255 255/.6),inset 0 12px 12px -12px rgb(0 0 0/.14),inset 3px 0 3px -1px var(--rim-a,rgb(255 90 170/.14)),inset -3px 0 3px -1px var(--rim-b,rgb(70 180 255/.16)),0 6px 18px rgb(0 0 0/.12)}
:host([dispersion=warm]) .lens{--rim-a:rgb(255 175 70/.16);--rim-b:rgb(255 125 60/.14)}
.lens.on{visibility:visible;-webkit-backdrop-filter:saturate(1.4) brightness(1.05);backdrop-filter:saturate(1.4) brightness(1.05)}
.lens.on.refract{-webkit-backdrop-filter:var(--rf) saturate(1.4) brightness(1.05);backdrop-filter:var(--rf) saturate(1.4) brightness(1.05)}
.seg{position:relative;z-index:1;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:999px;outline:none;white-space:nowrap}
.seg span{max-width:100%;padding:0 3px;overflow:hidden;text-overflow:ellipsis}
.dual{position:relative;display:grid}
.layer{position:absolute;inset:0;display:flex;pointer-events:none}
.base{z-index:1}
.hi{z-index:1;color:var(--tint)}
.dual>span{grid-area:1/1;display:grid}
.base .dual>.f,.hi .dual>.o{display:none}
:host([symbol-variant=fill]) .base .dual>.f{display:grid}:host([symbol-variant=fill]) .base .dual>.o{display:none}
:host([symbol-variant=outline]) .hi .dual>.o{display:grid}:host([symbol-variant=outline]) .hi .dual>.f{display:none}
:host([variant=overlay]) .hi .seg{opacity:0;transition:opacity .25s ease-in-out}
:host([variant=overlay]) .hi .seg.on{opacity:1}
:host([no-selection]) .ind,:host([no-selection]) .hi{visibility:hidden}
.track:focus-visible .base .seg.on{box-shadow:inset 0 0 0 2px var(--focus,#0a84ff)}
.defs{position:absolute;width:0;height:0;overflow:hidden}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01s!important}}
`;

  const GLASS_CSS = BASE + `
:host{padding-bottom:var(--safe-bottom,env(safe-area-inset-bottom,0px))}
:host([fixed]){position:fixed;left:0;right:0;bottom:0;z-index:50}
:host{--h:55px;--pad:20px;--tint:#0a84ff;--bar-tint:rgb(142 142 147/.15)}
:host([variant=overlay]) .row{--tint-dur:.25s;--tint-ease:ease-in-out}
.edge{position:absolute;left:0;right:0;top:-34px;bottom:0;pointer-events:none;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);-webkit-mask:linear-gradient(transparent,#000 55%);mask:linear-gradient(transparent,#000 55%);background:linear-gradient(transparent,rgb(255 255 255/.55))}
@supports (color:light-dark(#000,#fff)){.edge{background:linear-gradient(transparent,light-dark(rgb(255 255 255/.55),rgb(0 0 0/.55)))}}
:host(:not([scroll-edge])) .edge{display:none}
.row{position:relative;display:flex;gap:10px;height:var(--h);padding:0 var(--pad);max-width:var(--max,none);margin:0 auto}
.bar{flex:1;min-width:0;height:100%}
.seg{gap:var(--seg-gap,3px);flex-direction:var(--seg-dir,column)}
.base .seg{color:var(--muted)}
.hi .seg{color:var(--tint)}
.seg svg{width:var(--seg-icon,21px);height:var(--seg-icon,21px)}
.seg span{font-size:var(--seg-size,10px);font-weight:var(--seg-weight,500);line-height:var(--seg-lh,12px);letter-spacing:var(--seg-ls,.005em)}
.act{flex:none;width:var(--h);height:var(--h);display:grid;place-items:center;color:var(--ink)}
.act .ai{grid-area:1/1;display:grid;transition:filter .55s cubic-bezier(.32,.72,0,1),opacity .55s cubic-bezier(.32,.72,0,1)}
.act .ai:not(.on){filter:blur(10px);opacity:0}
.act svg{width:22px;height:22px}
.act:focus-visible{outline:2px solid var(--focus,#0a84ff);outline-offset:3px}
:host([no-action]) .act{display:none}
`;

  const PROM_CSS = BASE + `
:host{padding:0 25px 25px}
:host{--bar-tint:rgb(142 142 147/.18)}
.row{position:relative;display:flex;gap:10px;align-items:center}
.wrap{flex:1;min-width:0;display:flex;justify-content:center}
:host([compact]) .wrap{justify-content:flex-start}
.bar{padding:2px;width:100%}
:host([compact]) .bar{width:var(--cw)}
.track{height:60px}
.seg{gap:4px;color:var(--ink)}
.seg svg{width:21px;height:21px}
.seg .ic{height:25px;display:grid;place-items:center}
.seg span{font-size:11px;font-weight:400;line-height:13px;letter-spacing:.06px}
.pw{position:relative;z-index:1;flex:none;width:64px;height:64px}
.pb{width:64px;height:64px;display:grid;place-items:center;color:var(--ink);touch-action:none;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .2s}
.pb svg{width:27px;height:27px}
.pb:focus-visible{outline:2px solid var(--focus,#0a84ff);outline-offset:3px}
:host([open]) .pb{opacity:0;transform:scale(.85)}
.scrim{position:absolute;inset:-4000px;display:none;z-index:9}
:host([open]) .scrim{display:block}
.pop{position:absolute;z-index:10;right:0;bottom:0;min-width:250px;border-radius:34px;transform-origin:calc(100% - 32px) calc(100% - 32px);transform:scale(.26);opacity:0;pointer-events:none;background:rgb(255 255 255/.8);-webkit-backdrop-filter:blur(30px) saturate(2);backdrop-filter:blur(30px) saturate(2);box-shadow:inset 0 1px .5px rgb(255 255 255/.95),inset 0 0 0 .5px rgb(0 0 0/.06),0 24px 60px rgb(0 0 0/.18),0 2px 6px rgb(0 0 0/.08);transition:transform .34s cubic-bezier(.32,.72,0,1),opacity .2s ease .06s}
@supports (color:light-dark(#000,#fff)){.pop{background:light-dark(rgb(255 255 255/.8),rgb(38 38 41/.8));box-shadow:inset 0 1px .5px light-dark(rgb(255 255 255/.95),rgb(255 255 255/.22)),inset 0 0 0 .5px light-dark(rgb(0 0 0/.06),rgb(255 255 255/.12)),0 24px 60px light-dark(rgb(0 0 0/.18),rgb(0 0 0/.55)),0 2px 6px rgb(0 0 0/.08)}}
:host([open]) .pop{transform:none;opacity:1;pointer-events:auto;transition:transform .55s cubic-bezier(.34,1.3,.5,1),opacity .16s ease}
@supports (transition-timing-function:linear(0,1)){:host([open]) .pop{transition:transform .55s linear(0,.07 3%,.26 7%,.55 13%,.8 19%,.96 25%,1.05 31%,1.08 37%,1.07 43%,1.03 52%,1 63%,.993 75%,1),opacity .16s ease}}
.cnt{opacity:0;filter:blur(8px);transition:opacity .15s,filter .2s}
:host([open]) .cnt{opacity:1;filter:none;transition:opacity .22s ease .08s,filter .35s ease .05s}
.menu{display:flex;flex-direction:column;gap:8px;padding:16px 12px}
.mi{display:flex;align-items:center;gap:18px;padding:10px 14px;border-radius:22px;font-size:20px;letter-spacing:-.2px;color:var(--ink);transition:background .15s,transform .2s cubic-bezier(.32,.72,0,1),opacity .15s}
.mi:hover,.mi:focus-visible,.mi.hot{background:rgb(0 0 0/.06)}
@supports (color:light-dark(#000,#fff)){.mi:hover,.mi:focus-visible,.mi.hot{background:light-dark(rgb(0 0 0/.06),rgb(255 255 255/.1))}}
.mi.hot{transform:scale(1.03)}
.mi:active{opacity:.45}
.mi i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--b,#8e8e93);color:var(--f,#fff);box-shadow:inset 0 1px 1px rgb(255 255 255/.35),inset 0 -1px 2px rgb(0 0 0/.15)}
.mi i svg{width:17px;height:17px}
`;

  const motionMQ = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  class LiquidSegments extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._tabs = [];
      this._i = 0;
      this._drag = null;
      this._ready = false;
      this._id = `lg${++uid}`;
      this._s = {
        pos: new Spring(0, 300, 24),
        lift: new Spring(0, 420, 28),
        st: new Spring(0, 500, 40),
        gb: new Spring(0, 360, 24),
        gt: new Spring(0, 360, 24),
        vis: new Spring(1, 300, 26),
        oy: new Spring(0, 420, 30),
        sy: new Spring(0, 500, 40),
      };
      this._raf = 0;
      this._last = 0;
      this._ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { this._geo = null; this._onResize && this._onResize(); this._kick(); }) : null;
    }

    get tabs() { return this._tabs.slice(); }
    set tabs(v) {
      this._tabs = Array.isArray(v) ? v.filter(Boolean).map((t) => ({ ...t, value: String(t.value) })) : [];
      if (this._tabs.length && !this._tabs.some((t) => t.value === this.value)) this._silent(() => this.setAttribute('value', this._tabs[0].value));
      if (this.isConnected) this._render();
    }

    get value() { return this.getAttribute('value'); }
    set value(v) { this.setAttribute('value', String(v)); }

    _upgrade(prop) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        const v = this[prop];
        delete this[prop];
        this[prop] = v;
      }
    }

    connectedCallback() {
      this._upgrade('actions');
      this._upgrade('value');
      if (Object.prototype.hasOwnProperty.call(this, 'tabs')) { this._upgrade('tabs'); return; }
      if (!this._tabs.length && this.hasAttribute('tabs')) {
        try { this.tabs = JSON.parse(this.getAttribute('tabs')); return; } catch (e) {}
      }
      this._render();
    }

    disconnectedCallback() {
      this._ro && this._ro.disconnect();
      cancelAnimationFrame(this._raf);
      this._raf = 0;
      clearTimeout(this._lt);
      this._drag = null;
    }

    attributeChangedCallback(name, oldV, newV) {
      if (oldV === newV || !this._ready || this._mute) return;
      if (name === 'value') this._sync();
      else if (name === 'tabs') { try { this.tabs = JSON.parse(newV); } catch (e) {} }
      else this._attr(name);
    }

    _silent(fn) { this._mute = true; try { fn(); } finally { this._mute = false; } }

    _index() {
      const i = this._tabs.findIndex((t) => t.value === this.value);
      return i < 0 ? 0 : i;
    }

    _liquidHTML() {
      const id = this._id;
      return `
<div class="liq" aria-hidden="true">
  <svg class="sh"><defs><filter id="${id}s" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="9"/><feOffset dy="6" result="b"/><feFlood flood-color="currentColor"/><feComposite in2="b" operator="in" result="c"/><feComposite in="c" in2="SourceAlpha" operator="out"/></filter></defs><path class="p" filter="url(#${id}s)"/></svg>
  <svg class="hl"><path class="p"/></svg>
  <div class="gl"><div class="glow"></div></div>
  <svg class="rim"><defs><clipPath id="${id}c"><path class="p"/></clipPath></defs><path class="p" clip-path="url(#${id}c)"/></svg>
</div>
<svg class="defs" aria-hidden="true"><filter id="${id}l" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="100" height="50" color-interpolation-filters="sRGB">${lensFilter(this.getAttribute('dispersion'))}</filter></svg>`;
    }

    _wire(bar, track, btn, geoBtn) {
      const sr = this.shadowRoot;
      this._row = sr.querySelector('.row');
      this._liq = sr.querySelector('.liq');
      this._gl = sr.querySelector('.gl');
      this._glow = sr.querySelector('.glow');
      this._paths = [...sr.querySelectorAll('.liq .p')];
      this._ind = sr.querySelector('.ind');
      this._lens = sr.querySelector('.lens');
      this._segs = [...sr.querySelectorAll('.base .seg')];
      this._asegs = [...sr.querySelectorAll('.hi .seg')];
      this._actL = sr.querySelector('.hi');
      this._barEl = bar;
      this._track = track;
      this._btn = geoBtn || btn;
      this._drag = null;
      clearTimeout(this._lt);
      const sp = this._s;
      sp.pos.k = 300; sp.pos.c = 24;
      for (const k of ['lift', 'st', 'gb', 'gt', 'oy', 'sy']) sp[k].snap(0);
      this._geo = null;
      this._last$ = {};
      this._lite = this.getAttribute('quality') === 'lite';
      this._slow = 0;
      this._fe = sr.querySelector('.defs filter');
      this._map = sr.querySelector('.defs .map');
      this._dms = [...sr.querySelectorAll('.defs .dm')];
      this._d = null;
      this._mapKey = null;
      if (canRefract) this._lens.style.setProperty('--rf', `url(#${this._id}l)`);
      this._bindTrack(track);
      btn.addEventListener('pointerdown', (e) => { if (e.button > 0) return; this._geo = null; this._glowAt(e, true); this._s.gt.t = 1; this._kick(); });
      ['pointerup', 'pointerleave', 'pointercancel', 'lostpointercapture'].forEach((ev) => btn.addEventListener(ev, () => { this._s.gt.t = 0; this._kick(); }));
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
      track.addEventListener('contextmenu', (e) => e.preventDefault());
      if (this._ro) { this._ro.disconnect(); this._ro.observe(this); }
      this._ready = true;
    }

    _dispersion() {
      if (!this._fe) return;
      this._last$ = {};
      this._fe.innerHTML = lensFilter(this.getAttribute('dispersion'));
      this._map = this._fe.querySelector('.map');
      this._dms = [...this._fe.querySelectorAll('.dm')];
      this._mapKey = null;
      this._kick();
    }

    _set(el, key, prop, v) {
      if (this._last$[key] === v) return;
      this._last$[key] = v;
      el.style.setProperty(prop, v);
    }

    _measure() {
      const L = this._liq.getBoundingClientRect();
      const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - L.left, y: r.top - L.top, w: r.width, h: r.height }; };
      this._geo = { w: L.width, h: L.height, bar: rel(this._barEl), btn: rel(this._btn), tr: rel(this._track) };
      return this._geo;
    }

    _var(prop, v) {
      if (!this._row) return;
      if (v == null || v === '') this._row.style.removeProperty(prop);
      else this._row.style.setProperty(prop, v);
    }

    _sync(instant) {
      if (!this._ready) return;
      this._i = this._index();
      this._s.pos.t = this._i;
      if (instant) this._s.pos.snap(this._i);
      this._asegs.forEach((s, k) => s.classList.toggle('on', k === this._i));
      this._segs.forEach((s, k) => {
        s.classList.toggle('on', k === this._i);
        s.setAttribute('aria-selected', k === this._i ? 'true' : 'false');
        s.tabIndex = -1;
      });
      this._track.setAttribute('aria-activedescendant', `t${this._i}`);
      this._afterSync && this._afterSync();
      this._kick();
    }

    _select(idx, user) {
      if (!this._tabs.length) return;
      idx = clamp(idx, 0, this._tabs.length - 1);
      const tab = this._tabs[idx];
      if (tab.value !== this.value) {
        this._silent(() => this.setAttribute('value', tab.value));
        this._sync();
        if (user) {
          haptic();
          this.dispatchEvent(new CustomEvent('change', { detail: { value: tab.value, index: idx, tab }, bubbles: true, composed: true }));
        }
      } else {
        this._sync();
        if (user) this.dispatchEvent(new CustomEvent('reselect', { detail: { value: tab.value, index: idx, tab }, bubbles: true, composed: true }));
      }
    }

    _glowAt(e, fresh) {
      if (fresh || !this._liqR) this._liqR = this._liq.getBoundingClientRect();
      const L = this._liqR;
      this._glow.style.setProperty('--hx', `${e.clientX - L.left}px`);
      this._glow.style.setProperty('--hy', `${e.clientY - L.top}px`);
    }

    _bindTrack(track) {
      const n = () => this._tabs.length;
      const rect = () => (this._drag && this._drag.r) || track.getBoundingClientRect();
      const segAt = (x) => {
        const r = rect();
        return clamp(Math.floor((x - r.left) / (r.width / n())), 0, n() - 1);
      };
      const rawPos = (x) => {
        const r = rect(), w = (r.width - 2 * this._in) / n();
        return clamp((x - r.left - this._in) / w - 0.5, -0.9, n() - 1 + 0.9);
      };
      const s = this._s;
      const pullY = (dy) => {
        const m = rect().height * 0.26;
        return Math.sign(dy) * m * (1 - 1 / (1 + Math.abs(dy) / 40));
      };
      const end = (e, cancel) => {
        const d = this._drag;
        if (!d || d.id !== e.pointerId) return;
        this._drag = null;
        s.pos.k = 300; s.pos.c = 24;
        s.gb.t = 0;
        s.oy.t = 0;
        s.lift.t = 0;
        if (cancel) { this._sync(); return; }
        const idx = d.moved ? Math.round(clamp(s.pos.x, 0, n() - 1)) : segAt(e.clientX);
        const held = performance.now() - d.t0;
        if (Math.abs(s.pos.x - idx) > 0.3 || held < 220) {
          s.lift.t = 1;
          clearTimeout(this._lt);
          this._lt = setTimeout(() => { s.lift.t = 0; this._kick(); }, Math.max(140, 280 - held));
        }
        this._select(idx, true);
        this._kick();
      };
      track.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || !n() || this._drag) return;
        try { track.setPointerCapture(e.pointerId); } catch (err) {}
        this._geo = null;
        this._drag = null;
        const r = track.getBoundingClientRect();
        const at = segAt(e.clientX);
        this._drag = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, t0: performance.now(), r };
        this._glowAt(e, true);
        clearTimeout(this._lt);
        s.gb.t = 1;
        s.lift.t = 1;
        s.pos.t = at;
        this._kick();
      });
      track.addEventListener('pointermove', (e) => {
        const d = this._drag;
        if (!d || d.id !== e.pointerId) return;
        this._glowAt(e);
        if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
          d.moved = true;
          s.pos.k = 700; s.pos.c = 46;
        }
        if (d.moved) {
          s.pos.t = rawPos(e.clientX);
          s.oy.t = pullY(e.clientY - d.y);
          this._kick();
        }
      });
      track.addEventListener('pointerup', (e) => end(e, false));
      track.addEventListener('pointercancel', (e) => end(e, true));
      track.addEventListener('lostpointercapture', (e) => { if (this._drag && this._drag.id === e.pointerId) end(e, true); });
      track.addEventListener('keydown', (e) => {
        const k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
        if (k) { e.preventDefault(); this._select(this._i + k, true); }
        else if (e.key === 'Home') { e.preventDefault(); this._select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); this._select(n() - 1, true); }
      });
    }

    _kick() {
      if (this._raf || !this._ready || !this.isConnected) return;
      this._last = performance.now();
      this._raf = requestAnimationFrame((t) => this._loop(t));
    }

    _loop(t) {
      this._raf = 0;
      if (!this.isConnected) return;
      const s = this._s;
      const raw = t - this._last;
      const dt = clamp(raw / 1000, 0, 1 / 30);
      this._last = t;
      if (!this._lite && canRefract && this.getAttribute('quality') !== 'high' && raw > 0) {
        this._slow = raw > 24 ? this._slow + 1 : Math.max(0, this._slow - 1);
        if (this._slow > 18) { this._lite = true; this._last$.refract = null; }
      }
      let active = false;
      if (motionMQ.matches) {
        Object.values(s).forEach((sp) => sp.snap(sp.t));
      } else {
        const lifted = clamp(s.lift.x, 0, 1);
        s.st.t = this._drag && this._drag.moved ? clamp(Math.abs(s.pos.v) * 0.035, 0, 0.22) * lifted : 0;
        s.sy.t = this._drag && this._drag.moved ? clamp(Math.abs(s.oy.v) * 0.0009, 0, 0.12) * lifted : 0;
        for (let i = 0; i < 2; i++) Object.values(s).forEach((sp) => { if (sp.step(dt / 2)) active = true; });
      }
      this._paint();
      if (active || this._drag) this._raf = requestAnimationFrame((tt) => this._loop(tt));
    }

    _paint() {
      const g = this._geo || this._measure();
      if (!g.w || !g.h) { this._geo = null; return; }
      const s = this._s, n = Math.max(this._tabs.length, 1), tr = g.tr, inset = this._in;
      const segW = Math.max(0, (tr.w - 2 * inset) / n), baseH = Math.max(0, tr.h - 2 * inset);
      const x = s.pos.x;
      let vis = x, eL = 0, eR = 0;
      if (x < 0) { const o = rubber(-x); vis = -o; eL = o * segW * 0.6; }
      else if (x > n - 1) { const o = rubber(x - n + 1); vis = n - 1 + o; eR = o * segW * 0.6; }
      const lift = Math.max(0, s.lift.x), st = s.st.x, sy = s.sy.x;
      const pullMax = tr.h * 0.26, q = pullMax ? clamp(s.oy.x / pullMax, -1.3, 1.3) : 0, aq = Math.abs(q);
      const sc = 1 + 0.25 * lift;
      const w = segW * sc * (1 + st) * (1 - sy * 0.35) * (1 - 0.09 * aq), h = baseH * sc * (1 - st * 0.35) * (1 + sy) * (1 + 0.15 * aq);
      const left = inset + vis * segW + segW / 2 - w / 2, top = tr.h / 2 + s.oy.x - h / 2;
      const box = `${f2(left)},${f2(top)},${f2(w)},${f2(h)}`;
      if (box !== this._last$.box) {
        this._last$.box = box;
        for (const el of [this._ind, this._lens]) {
          el.style.left = `${f2(left)}px`;
          el.style.top = `${f2(top)}px`;
          el.style.width = `${f2(w)}px`;
          el.style.height = `${f2(h)}px`;
        }
        this._actL.style.clipPath = this.getAttribute('variant') === 'overlay' ? 'none' : `inset(${f2(top)}px ${f2(tr.w - left - w)}px ${f2(tr.h - top - h)}px ${f2(left)}px round ${f2(Math.min(h, w) / 2)}px)`;
      }
      const liftC = clamp(lift, 0, 1);
      this._set(this._track, 'lift', '--lift', liftC.toFixed(2));
      const on = liftC > 0.01, refract = on && canRefract && !this._lite;
      if (on !== this._last$.on) { this._last$.on = on; this._lens.classList.toggle('on', on); }
      if (refract !== this._last$.refract) { this._last$.refract = refract; this._lens.classList.toggle('refract', refract); }
      if (refract) {
        const W = Math.max(1, Math.round(w)), H = Math.max(1, Math.round(h));
        const S = Math.round(2 * MAP_K * (Math.min(w, h) / 2) * 2) / 2;
        if (W !== this._last$.W || H !== this._last$.H) {
          this._last$.W = W; this._last$.H = H;
          this._fe.setAttribute('width', W); this._fe.setAttribute('height', H);
          this._map.setAttribute('width', W); this._map.setAttribute('height', H);
        }
        if (S !== this._last$.S) {
          this._last$.S = S;
          for (const el of this._dms) el.setAttribute('scale', f2(S * Number(el.dataset.k)));
        }
        const key = Math.max(0.6, Math.round((w / h) * 5) / 5);
        if (key !== this._mapKey) {
          this._mapKey = key;
          const u = lensMap(key);
          this._map.setAttribute('href', u);
          this._map.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', u);
        }
      }
      const bar = g.bar, btn = g.btn;
      const gb = s.gb.x, gt = s.gt.x, v = clamp(s.vis.x, 0, 1.2);
      const bx = 7 * gb, by = 2 * gb;
      const B = { x: bar.x - bx - eL, y: bar.y - by, w: bar.w + 2 * bx + eL + eR, h: bar.h + 2 * by };
      if (aq > 0.001) {
        const kw = q < 0 ? 1 - 0.045 * aq : 1 + 0.04 * aq, kh = q < 0 ? 1 + 0.08 * aq : 1 - 0.07 * aq;
        const cxB = B.x + B.w / 2, cyB = B.y + B.h / 2 + s.oy.x * (q < 0 ? 0.3 : 0.18);
        B.w *= kw; B.h *= kh; B.x = cxB - B.w / 2; B.y = cyB - B.h / 2;
      }
      const bt = 4 * gt;
      const Cw = (btn.w + 2 * bt) * v, Ch = (btn.h + 2 * bt) * v;
      const C = { x: btn.x + btn.w / 2 - Cw / 2, y: btn.y + btn.h / 2 - Ch / 2, w: Cw, h: Ch };
      const layers = [];
      let d = '';
      const hasB = B.w > 0 && B.h > 0, hasC = v > 0.04 && C.w > 0.5 && btn.w > 0;
      if (hasB) capLayers(B.x, B.y, B.w, B.h, layers);
      if (hasC) capLayers(C.x, C.y, C.w, C.h, layers);
      const r1 = B.h / 2, r2 = C.h / 2, cy = (B.y + r1 + C.y + r2) / 2, ax = B.x + B.w - r1, bcx = C.x + C.w / 2;
      const fl = hasB && hasC && C.x > B.x ? fillet(ax, r1, bcx, r2, this._spacing) : null;
      if (fl) {
        const x0 = fl.t1x, ww = Math.max(0, fl.t2x - fl.t1x), hx = fl.Fx - x0, Rn = fl.Rn;
        layers.push([`radial-gradient(circle ${f2(Rn)}px at ${f2(hx)}px 0px,transparent calc(${f2(Rn)}px - .5px),#000 calc(${f2(Rn)}px + .5px))`, x0, cy - fl.Fy, ww, fl.Fy]);
        layers.push([`radial-gradient(circle ${f2(Rn)}px at ${f2(hx)}px 100%,transparent calc(${f2(Rn)}px - .5px),#000 calc(${f2(Rn)}px + .5px))`, x0, cy, ww, fl.Fy]);
        const ty1 = cy - fl.t1y, ty2 = cy - fl.t2y, by1 = cy + fl.t1y, by2 = cy + fl.t2y, lx = B.x + r1;
        d = `M${f2(lx)} ${f2(cy - r1)}H${f2(ax)}A${f2(r1)} ${f2(r1)} 0 0 1 ${f2(fl.t1x)} ${f2(ty1)}A${f2(Rn)} ${f2(Rn)} 0 0 0 ${f2(fl.t2x)} ${f2(ty2)}A${f2(r2)} ${f2(r2)} 0 1 1 ${f2(fl.t2x)} ${f2(by2)}A${f2(Rn)} ${f2(Rn)} 0 0 0 ${f2(fl.t1x)} ${f2(by1)}A${f2(r1)} ${f2(r1)} 0 0 1 ${f2(ax)} ${f2(cy + r1)}H${f2(lx)}A${f2(r1)} ${f2(r1)} 0 0 1 ${f2(B.x)} ${f2(cy)}A${f2(r1)} ${f2(r1)} 0 0 1 ${f2(lx)} ${f2(cy - r1)}Z`;
      } else {
        if (hasB) d += capsule(B.x, B.y, B.w, B.h);
        if (hasC) d += capsule(C.x, C.y, C.w, C.h);
      }
      if (d !== this._last$.d) {
        this._last$.d = d;
        const img = layers.map((l) => l[0]).join(',');
        const pos = layers.map((l) => `${f2(l[1])}px ${f2(l[2])}px`).join(',');
        const size = layers.map((l) => `${f2(l[3])}px ${f2(l[4])}px`).join(',');
        const st$ = this._gl.style;
        st$.webkitMaskImage = img; st$.maskImage = img;
        st$.webkitMaskPosition = pos; st$.maskPosition = pos;
        st$.webkitMaskSize = size; st$.maskSize = size;
        for (const p of this._paths) p.setAttribute('d', d);
      }
      this._set(this._glow, 'g', '--g', clamp(Math.max(gb, gt), 0, 1).toFixed(2));
    }

    _segHTML(renderLabel) {
      const base = this._tabs.map((t, k) => `<div class="seg" role="tab" id="t${k}" aria-label="${esc(t.title)}">${renderLabel(t)}</div>`).join('');
      const act = this._tabs.map((t) => `<div class="seg">${renderLabel(t)}</div>`).join('');
      return `<div class="layer base">${base}</div><div class="layer hi" aria-hidden="true">${act}</div>`;
    }
  }

  class GlassTabBar extends LiquidSegments {
    static get observedAttributes() { return ['value', 'tabs', 'variant', 'active-tint', 'inactive-tint', 'bar-tint', 'height', 'padding', 'symbol-variant', 'theme', 'no-action', 'max-width', 'dispersion', 'quality']; }

    _render() {
      const tabs = this._tabs;
      this._in = 3;
      this._spacing = 10;
      applyCSS(this.shadowRoot, GLASS_CSS);
      const html = `
<div class="edge" part="edge"></div>
<div class="row" part="row">
  ${this._liquidHTML()}
  <div class="bar fg" part="bar">
    <div class="track" role="tablist" tabindex="0" aria-orientation="horizontal">
      <div class="ind" part="indicator"></div>
      ${this._segHTML((t) => `${dualIcon(t.icon, t.outlineIcon)}<span>${esc(t.title)}</span>`)}
      <div class="lens" part="lens"></div>
    </div>
  </div>
  <button class="act fg" part="action" type="button" aria-label="Action">
    ${tabs.map((t, k) => `<span class="ai" data-k="${k}">${icon(t.actionIcon)}</span>`).join('')}
  </button>
</div>`;
      const keep = canAdopt ? null : this.shadowRoot.querySelector('style');
      this.shadowRoot.innerHTML = html;
      if (keep) this.shadowRoot.prepend(keep);
      const sr = this.shadowRoot;
      this._ais = [...sr.querySelectorAll('.ai')];
      this._act = sr.querySelector('button.act');
      this._wire(sr.querySelector('.bar'), sr.querySelector('.track'), this._act);
      this._act.addEventListener('click', () => {
        const tab = this._tabs[this._i];
        if (tab) this.dispatchEvent(new CustomEvent('action', { detail: { value: tab.value, index: this._i, tab }, bubbles: true, composed: true }));
      });
      ['active-tint', 'inactive-tint', 'bar-tint', 'height', 'padding', 'max-width'].forEach((a) => this._attr(a));
      this._sync(true);
    }

    _afterSync() {
      this._ais.forEach((a, k) => a.classList.toggle('on', k === this._i));
      const t = this._tabs[this._i];
      if (t) this._act.setAttribute('aria-label', t.actionLabel || `${t.title} action`);
    }

    _attr(name) {
      this._geo = null;
      if (this._last$) this._last$ = {};
      if (name === 'dispersion') return this._dispersion();
      if (name === 'quality') { this._lite = this.getAttribute('quality') === 'lite'; this._slow = 0; this._last$.refract = null; return this._kick(); }
      const map = { 'active-tint': '--tint', 'inactive-tint': '--muted', 'bar-tint': '--bar-tint', height: '--h', padding: '--pad', 'max-width': '--max' };
      const prop = map[name];
      if (prop) {
        const v = this.getAttribute(name);
        this._var(prop, v && /^\d+(\.\d+)?$/.test(v) ? `${v}px` : v);
      }
      this._kick();
    }
  }

  class ProminentTabBar extends LiquidSegments {
    static get observedAttributes() { return ['value', 'tabs', 'symbol', 'open', 'bar-tint', 'symbol-variant', 'theme', 'hold-delay', 'dispersion', 'quality']; }

    constructor() {
      super();
      this._actions = [];
      this._onKey = (e) => { if (e.key === 'Escape') this.close(); };
      this._onResize = () => this._layout();
    }

    get actions() { return this._actions.slice(); }
    set actions(v) { this._actions = Array.isArray(v) ? v.filter(Boolean) : []; if (this._ready) this._menu(); }

    get open() { return this.hasAttribute('open'); }
    set open(v) { this.toggleAttribute('open', !!v); }
    show() { this.open = true; }
    close() { this.open = false; }

    disconnectedCallback() {
      super.disconnectedCallback();
      document.removeEventListener('keydown', this._onKey);
      clearTimeout(this._ht);
      this._scrub = null;
    }

    _render() {
      this._in = 2;
      this._spacing = 10;
      applyCSS(this.shadowRoot, PROM_CSS);
      const html = `
<div class="row" part="row">
  ${this._liquidHTML()}
  <div class="wrap fg">
    <div class="bar" part="bar">
      <div class="track" role="tablist" tabindex="0" aria-orientation="horizontal">
        <div class="ind" part="indicator"></div>
        ${this._segHTML((t) => `<div class="ic">${dualIcon(t.icon, t.outlineIcon)}</div><span>${esc(t.title)}</span>`)}
        <div class="lens" part="lens"></div>
      </div>
    </div>
  </div>
  <div class="pw">
    <button class="pb" part="button" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(this.getAttribute('label') || 'More')}">${icon(this.getAttribute('symbol') || 'plus.thin')}</button>
    <div class="scrim"></div>
    <div class="pop" part="popover" role="dialog"><div class="cnt"><slot name="popover"><div class="menu" role="menu"></div></slot></div></div>
  </div>
</div>`;
      const keep = canAdopt ? null : this.shadowRoot.querySelector('style');
      this.shadowRoot.innerHTML = html;
      if (keep) this.shadowRoot.prepend(keep);
      const sr = this.shadowRoot;
      this._pb = sr.querySelector('.pb');
      this._wire(sr.querySelector('.bar'), sr.querySelector('.track'), this._pb, sr.querySelector('.pw'));
      this._bindScrub(this._pb);
      sr.querySelector('.scrim').addEventListener('pointerdown', (e) => { e.preventDefault(); this.close(); });
      this._menu();
      this._attr('bar-tint');
      this._layout();
      this._sync(true);
      this._openState(true);
    }

    _items() {
      const own = [...this.shadowRoot.querySelectorAll('.mi')];
      if (own.length && this.shadowRoot.querySelector('slot[name=popover]').assignedElements().length === 0) return own;
      const out = [];
      this.querySelectorAll('[slot=popover]').forEach((root) => {
        const list = root.querySelectorAll('[data-menu-item], [role=menuitem], button, a[href]');
        (list.length ? list : [root]).forEach((el) => out.push(el));
      });
      return out;
    }

    _hot(el) {
      if (this._hotEl === el) return;
      if (this._hotEl) { this._hotEl.classList.remove('hot'); this._hotEl.removeAttribute('data-hot'); }
      this._hotEl = el;
      if (el) { el.classList.add('hot'); el.setAttribute('data-hot', ''); haptic(); }
    }

    _bindScrub(pb) {
      const hit = (x, y) => this._items().find((el) => {
        const r = el.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      }) || null;
      const begin = () => {
        if (!this._scrub || this._scrub.on) return;
        this._scrub.on = true;
        clearTimeout(this._ht);
        haptic();
        this.show();
      };
      pb.addEventListener('pointerdown', (e) => {
        if (e.button > 0 || this.open) return;
        try { pb.setPointerCapture(e.pointerId); } catch (err) {}
        this._scrub = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
        const delay = Number(this.getAttribute('hold-delay')) || 300;
        clearTimeout(this._ht);
        this._ht = setTimeout(begin, delay);
      });
      pb.addEventListener('pointermove', (e) => {
        const sc = this._scrub;
        if (!sc || sc.id !== e.pointerId) return;
        if (!sc.on && Math.hypot(e.clientX - sc.x, e.clientY - sc.y) > 10) begin();
        if (sc.on) this._hot(hit(e.clientX, e.clientY));
      });
      const finish = (e, cancel) => {
        const sc = this._scrub;
        if (!sc || sc.id !== e.pointerId) return;
        clearTimeout(this._ht);
        this._scrub = null;
        if (!sc.on) return;
        this._skipClick = true;
        const el = cancel ? null : hit(e.clientX, e.clientY);
        this._hot(null);
        if (el) el.click();
      };
      pb.addEventListener('pointerup', (e) => finish(e, false));
      pb.addEventListener('pointercancel', (e) => finish(e, true));
      pb.addEventListener('click', () => {
        if (this._skipClick) { this._skipClick = false; return; }
        haptic();
        this.show();
      });
      pb.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); this.show(); }
      });
    }

    _menu() {
      const m = this.shadowRoot.querySelector('.menu');
      if (!m) return;
      m.innerHTML = this._actions.map((a, k) => `<button class="mi" type="button" role="menuitem" data-k="${k}"><i>${icon(a.icon)}</i><span>${esc(a.title)}</span></button>`).join('');
      m.querySelectorAll('.mi').forEach((b) => {
        const a = this._actions[+b.dataset.k];
        const i = b.querySelector('i');
        if (a.background) i.style.setProperty('--b', a.background);
        if (a.color) i.style.setProperty('--f', a.color);
        b.addEventListener('click', () => {
          this.close();
          this.dispatchEvent(new CustomEvent('action', { detail: { action: a, index: +b.dataset.k }, bubbles: true, composed: true }));
        });
      });
      m.addEventListener('keydown', (e) => {
        const items = [...m.querySelectorAll('.mi')];
        const i = items.indexOf(this.shadowRoot.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const j = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          items[j] && items[j].focus();
        }
      });
    }

    _layout() {
      if (!this._ready) return;
      const n = this._tabs.length;
      const c = n <= 2 || this.clientWidth >= 700;
      if (c !== this.hasAttribute('compact')) { this.toggleAttribute('compact', c); this._geo = null; }
      this.shadowRoot.querySelector('.bar').style.setProperty('--cw', `${n * 90 + 4}px`);
    }

    _openState(silent) {
      const o = this.open;
      this._pb.setAttribute('aria-expanded', o ? 'true' : 'false');
      this._s.vis.t = o ? 0 : 1;
      this._kick();
      if (o) {
        document.addEventListener('keydown', this._onKey);
        if (!this._scrub) setTimeout(() => { const f = this._items()[0]; f && f.focus && f.focus({ preventScroll: true }); }, 60);
      } else {
        document.removeEventListener('keydown', this._onKey);
        this._hot(null);
        if (!silent && this.shadowRoot.activeElement && this.shadowRoot.activeElement !== this._pb) this._pb.focus({ preventScroll: true });
      }
      if (!silent) this.dispatchEvent(new CustomEvent(o ? 'open' : 'close', { bubbles: true, composed: true }));
    }

    _attr(name) {
      this._geo = null;
      if (this._last$) this._last$ = {};
      if (name === 'open') return this._openState();
      if (name === 'dispersion') return this._dispersion();
      if (name === 'quality') { this._lite = this.getAttribute('quality') === 'lite'; this._slow = 0; this._last$.refract = null; return this._kick(); }
      if (name === 'symbol') { this._pb.innerHTML = icon(this.getAttribute('symbol') || 'plus.thin'); return; }
      if (name === 'bar-tint') this._var('--bar-tint', this.getAttribute('bar-tint'));
      this._kick();
    }
  }

  if (!customElements.get('glass-tab-bar')) customElements.define('glass-tab-bar', GlassTabBar);
  if (!customElements.get('prominent-tab-bar')) customElements.define('prominent-tab-bar', ProminentTabBar);
  window.GlassTabIcons = { fill: ICONS, outline: OUTLINE };
})();
