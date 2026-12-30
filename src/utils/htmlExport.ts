import {
  ARTIST_STATEMENT,
  ASSIGNMENT_2_RUBRIC,
  ASSIGNMENT_3_METADATA,
  COLOR_SCHEMES,
  DIGITAL_ILLUSTRATION_DEF,
  FINAL_DRAFT,
  FINAL_PRESENTATION_CRITERIA,
  IDEATION_SKETCHES,
  REFLECTION,
  REFERENCE_SHEETS,
  STUDENT_INFO,
  TECHNOLOGY_SKILLS,
  VISUAL_LANGUAGE_NOTES,
} from '../data/portfolioData';
import { sanitizeExternalUrl } from './scoring';

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildIframeEmbedSnippet(portfolioUrl: string): string {
  const safeUrl = sanitizeExternalUrl(portfolioUrl) ?? STUDENT_INFO.defaultPortfolioUrl;
  const escaped = escapeHtml(safeUrl);
  return `<!-- Paste into Google Sites (Insert > Embed > Embed code) or Wix (Embed HTML) -->
<div style="width:100%;max-width:1280px;margin:0 auto;border:1px solid #E3DFD8;background:#F9F8F5;">
  <iframe
    src="${escaped}"
    title="${escapeHtml(`${STUDENT_INFO.courseCode} Final Presentation Portfolio — ${STUDENT_INFO.name}`)}"
    style="width:100%;height:880px;border:0;display:block;"
    loading="lazy"
    allow="clipboard-write; fullscreen"
  ></iframe>
</div>`;
}

export interface StandaloneHtmlOptions {
  baseUrl: string;
  videoUrl?: string;
  embeddedAssets?: Record<string, string>;
}

function resolveAsset(
  path: string,
  baseUrl: string,
  embeddedAssets?: Record<string, string>,
): string {
  if (embeddedAssets && embeddedAssets[path]) {
    return embeddedAssets[path];
  }
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildStandalonePortfolioHtml({
  baseUrl,
  videoUrl,
  embeddedAssets,
}: StandaloneHtmlOptions): string {
  const safeBase = sanitizeExternalUrl(baseUrl) ?? STUDENT_INFO.defaultPortfolioUrl;
  const safeVideo = videoUrl ? sanitizeExternalUrl(videoUrl) : null;
  const img = (path: string) => escapeHtml(resolveAsset(path, safeBase, embeddedAssets));
  const qrTarget = safeVideo ?? safeBase;
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=${encodeURIComponent(qrTarget)}`;

  const rubricRows = ASSIGNMENT_2_RUBRIC.map(
    (crit) => `
      <tr>
        <th>${escapeHtml(crit.title)}<br><small>Max: ${crit.maxScale} marks</small></th>
        ${crit.bands
          .map(
            (band) =>
              `<td><div class="band-range">${escapeHtml(band.rangeLabel)} marks</div><p>${escapeHtml(band.description)}</p></td>`,
          )
          .join('')}
      </tr>`,
  ).join('');

  const p4Rows = FINAL_PRESENTATION_CRITERIA.map(
    (item) => `
      <tr>
        <td class="mono">${escapeHtml(item.clo)}</td>
        <td><strong>${escapeHtml(item.item)}</strong><br><small>${escapeHtml(item.itemBm)} — ${escapeHtml(item.focus)}</small></td>
        <td class="num">${item.maxScale}</td>
        <td class="num">${item.weightage}</td>
        <td class="num">&nbsp;</td>
      </tr>`,
  ).join('');

  const refCards = REFERENCE_SHEETS.map(
    (sheet) => `
      <figure class="plate-card">
        <div class="img-box"><img src="${img(sheet.image)}" alt="${escapeHtml(sheet.title)}" loading="lazy"></div>
        <figcaption>
          <div class="cap-row"><strong>${escapeHtml(sheet.title)}</strong><span class="mono">${escapeHtml(sheet.figure)}</span></div>
          <small>${escapeHtml(sheet.sourceLabel)}</small>
          <ul>${sheet.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        </figcaption>
      </figure>`,
  ).join('');

  const sketchCards = IDEATION_SKETCHES.map(
    (sk) => `
      <figure class="plate-card">
        <div class="img-box sketch"><img src="${img(sk.image)}" alt="${escapeHtml(sk.title)}" loading="lazy"></div>
        <figcaption>
          <small class="mono">${escapeHtml(sk.figure)} · ${escapeHtml(sk.stage)}</small>
          <strong>${escapeHtml(sk.title)}</strong>
          <p>${escapeHtml(sk.caption)}</p>
        </figcaption>
      </figure>`,
  ).join('');

  const schemeCards = COLOR_SCHEMES.map(
    (scheme) => `
      <article class="plate-card">
        <div class="img-box"><img src="${img(scheme.fullSheetImage)}" alt="${escapeHtml(scheme.title)}" loading="lazy"></div>
        <div class="pad">
          <small class="mono">${escapeHtml(scheme.theoryLabel)}${scheme.chosenForFinal ? ' · Selected for Assignment 3' : ''}</small>
          <h3>${escapeHtml(scheme.title)}</h3>
          <p>${escapeHtml(scheme.description)}</p>
          <div class="swatch-grid">
            ${scheme.swatches
              .map(
                (sw) => `
              <div class="swatch">
                <span class="chip" style="background:${escapeHtml(sw.hex)}"></span>
                <div><div class="mono">${escapeHtml(sw.hex)}</div><small>${escapeHtml(sw.role)}</small></div>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </article>`,
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${escapeHtml(`${STUDENT_INFO.courseCode} Final Portfolio — ${STUDENT_INFO.name}`)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root{--paper:#F9F8F5;--surface:#FFFFFF;--wash:#F1EFEA;--line:#E3DFD8;--ink:#171614;--muted:#58544E;--crimson:#8E2A38;}
    *{box-sizing:border-box}
    body{margin:0;background:var(--paper);color:var(--ink);font-family:"Plus Jakarta Sans",sans-serif;line-height:1.6}
    h1,h2,h3{font-family:"Fraunces",Georgia,serif;font-weight:500;margin:0;line-height:1.15}
    .mono{font-family:"IBM Plex Mono",monospace;font-size:12px}
    .wrap{max-width:1140px;margin:0 auto;padding:40px 24px}
    section{border-bottom:1px solid var(--line)}
    .alt{background:var(--surface)}
    .top-meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-bottom:20px;border-bottom:1px solid var(--line);margin-bottom:32px}
    .logo-row{display:flex;align-items:center;gap:14px}
    .logo-row img{height:64px;width:auto;background:#fff;padding:4px;border:1px solid var(--line)}
    .hero-grid{display:grid;grid-template-columns:1.25fr 0.9fr;gap:36px;align-items:center}
    h1{font-size:clamp(2.2rem,4.5vw,3.4rem);margin:8px 0 12px}
    .kicker{color:var(--crimson);font-size:12px;font-weight:600;letter-spacing:.03em;margin:0}
    .dossier{display:flex;gap:18px;align-items:center;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0;margin:22px 0}
    .dossier img{width:88px;height:112px;object-fit:cover;object-position:top;border:1px solid var(--line)}
    .dl{display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;font-size:14px;flex:1}
    .dl small{display:block;color:var(--muted);font-size:11px}
    .qr-box{display:flex;gap:16px;align-items:center;background:var(--surface);border:1px solid var(--line);padding:14px}
    .qr-box img{width:92px;height:92px;background:#fff;border:1px solid var(--line)}
    .qr-box a{color:var(--crimson);word-break:break-all;font-size:12px}
    .hero-plate{border:1px solid var(--line);background:#fff;padding:18px;text-align:center}
    .hero-plate img{width:100%;max-height:480px;object-fit:contain}
    .grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-top:24px}
    .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:24px}
    .plate-card{margin:0;border:1px solid var(--line);background:var(--surface);display:flex;flex-direction:column}
    .img-box{background:#fff;padding:12px;border-bottom:1px solid var(--line);aspect-ratio:3/4;display:flex;align-items:center;justify-content:center}
    .img-box.sketch{aspect-ratio:4/3;background:var(--wash)}
    .img-box img{max-width:100%;max-height:100%;object-fit:contain}
    figcaption,.pad{padding:14px 16px;font-size:14px}
    figcaption p,.pad p{color:var(--muted);margin:6px 0 0;font-size:13px}
    figcaption ul{margin:8px 0 0;padding-left:18px;color:var(--muted);font-size:13px}
    .cap-row{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
    .swatch-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;border-top:1px solid var(--line);padding-top:12px}
    .swatch{display:flex;align-items:center;gap:10px}
    .chip{width:28px;height:28px;border:1px solid rgba(0,0,0,.15);flex-shrink:0}
    .table-wrap{overflow-x:auto;border:1px solid var(--line);margin-top:20px}
    table{width:100%;min-width:680px;border-collapse:collapse;font-size:13px;background:#fff}
    th,td{border:1px solid var(--line);padding:12px;text-align:left;vertical-align:top}
    thead th{background:var(--wash);font-weight:600}
    .num{text-align:right;font-family:"IBM Plex Mono",monospace}
    .band-range{font-family:"IBM Plex Mono",monospace;font-size:11px;color:var(--crimson);margin-bottom:4px}
    blockquote{font-family:"Fraunces",Georgia,serif;font-style:italic;font-size:1.25rem;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0;margin:20px 0}
    .nav{position:sticky;top:0;background:rgba(255,255,255,.95);border-bottom:1px solid var(--line);padding:12px 24px;display:flex;justify-content:space-between;align-items:center;gap:16px;z-index:20}
    .nav a{color:var(--muted);text-decoration:none;font-size:13px;margin-left:16px;font-weight:500}
    .nav a:hover{color:var(--ink)}
    .btn{background:var(--crimson);color:#fff;border:0;padding:8px 14px;font-size:12px;font-weight:600;cursor:pointer}
    @media(max-width:860px){.hero-grid,.grid-2,.grid-3,.dl{grid-template-columns:1fr}.nav-links{display:none}}
    @media print{.nav{display:none}section{page-break-after:always}}
  </style>
</head>
<body>
  <header class="nav">
    <strong style="font-family:'Fraunces',serif;font-size:18px">CMT3222 Portfolio</strong>
    <div class="nav-links">
      <a href="#cover">Cover</a>
      <a href="#rubric">Rubric</a>
      <a href="#scoring">Scoring</a>
      <a href="#journey">Journey</a>
      <a href="#artwork">Artwork</a>
      <a href="#reflection">Reflection</a>
    </div>
    <button class="btn" onclick="window.print()">Print / PDF</button>
  </header>

  <section id="cover">
    <div class="wrap">
      <div class="top-meta">
        <div class="logo-row">
          <img src="${img(STUDENT_INFO.umkLogo)}" alt="UMK logo">
          <div>
            <strong>${escapeHtml(STUDENT_INFO.institution)}</strong><br>
            <small>${escapeHtml(STUDENT_INFO.faculty)}</small><br>
            <span class="mono">${escapeHtml(`${STUDENT_INFO.courseCode} ${STUDENT_INFO.courseTitle} · ${STUDENT_INFO.assignment}`)}</span>
          </div>
        </div>
        <div class="mono">${escapeHtml(`${STUDENT_INFO.submissionWeek} Submission · Page 01`)}</div>
      </div>

      <div class="hero-grid">
        <div>
          <p class="kicker">${escapeHtml(`${STUDENT_INFO.projectSubtitle} · ${STUDENT_INFO.courseCode}`)}</p>
          <h1>${escapeHtml(STUDENT_INFO.projectTitle)}</h1>
          <p style="color:var(--muted);max-width:520px">A complete creative journey documenting ideation, line art construction, colour theory exploration, and final cel-shaded rendering for CMT3222 Digital Illustration.</p>
          <div class="dossier">
            <img src="${img(STUDENT_INFO.portrait)}" alt="${escapeHtml(STUDENT_INFO.name)}">
            <div class="dl">
              <div><small>Student Name</small><strong>${escapeHtml(STUDENT_INFO.name)}</strong></div>
              <div><small>Matric Number</small><strong class="mono">${escapeHtml(STUDENT_INFO.matricNo)}</strong></div>
              <div><small>Tutorial Group</small><span class="mono">${escapeHtml(STUDENT_INFO.tutorialGroup)}</span></div>
              <div><small>Lecturer</small><strong>${escapeHtml(STUDENT_INFO.lecturer)}</strong></div>
            </div>
          </div>
          <div class="qr-box">
            <img src="${escapeHtml(qrApiUrl)}" alt="Portfolio QR Code">
            <div>
              <strong style="font-size:13px">${safeVideo ? 'Presentation Video & Portfolio Link' : 'Web Portfolio Link & QR'}</strong><br>
              <a href="${escapeHtml(safeBase)}" target="_blank" rel="noopener">${escapeHtml(safeBase)}</a>
              ${safeVideo ? `<br><small>Video: <a href="${escapeHtml(safeVideo)}" target="_blank" rel="noopener">${escapeHtml(safeVideo)}</a></small>` : ''}
            </div>
          </div>
        </div>
        <div class="hero-plate">
          <img src="${img('/assets/portfolio/a3-final.png')}" alt="Assignment 3 Final Illustration">
          <div style="margin-top:10px;font-size:12px;color:var(--muted);font-style:italic">Plate 01 — Assignment 3 Final Illustration</div>
        </div>
      </div>
    </div>
  </section>

  <section id="rubric" class="alt">
    <div class="wrap">
      <p class="kicker mono">Page 02 · Evaluation Reference</p>
      <h2>Assignment 2 Rubric — Line Art &amp; Colour Schemes (30%)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item / Skala</th>
              <th>Very Poor (1)</th>
              <th>Poor (2)</th>
              <th>Satisfactory (3)</th>
              <th>Good (4)</th>
              <th>Very Good (5)</th>
            </tr>
          </thead>
          <tbody>${rubricRows}</tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="scoring">
    <div class="wrap">
      <p class="kicker mono">Page 03 · FTKW Examiner Sheet</p>
      <h2>Scoring Form for Final Presentation (30%)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>CLO</th><th>Item (Criteria)</th><th class="num">Scale</th><th class="num">Weightage</th><th class="num">Marks</th></tr>
          </thead>
          <tbody>${p4Rows}</tbody>
          <tfoot>
            <tr><th colspan="4" style="text-align:right">Jumlah Markah (Total Mark)</th><th class="num">/ 30</th></tr>
          </tfoot>
        </table>
      </div>
    </div>
  </section>

  <section id="journey" class="alt">
    <div class="wrap">
      <p class="kicker mono">01 · Foundation</p>
      <h2>${escapeHtml(DIGITAL_ILLUSTRATION_DEF.en.heading)}</h2>
      <p style="max-width:720px">${escapeHtml(DIGITAL_ILLUSTRATION_DEF.en.lead)}</p>
      <p style="max-width:720px;color:var(--muted);font-style:italic">${escapeHtml(DIGITAL_ILLUSTRATION_DEF.bm.lead)}</p>
      <div class="grid-2">
        ${DIGITAL_ILLUSTRATION_DEF.en.types
          .map(
            (t) =>
              `<div class="plate-card pad"><small class="mono">${escapeHtml(`${t.index} / ${t.subtitle}`)}</small><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.description)}</p></div>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <p class="kicker mono">02 · Concept Brief</p>
      <h2>Artist's Statement &amp; Abstract</h2>
      <blockquote>“${escapeHtml(ARTIST_STATEMENT.en)}”</blockquote>
      <p style="color:var(--muted);font-size:14px"><em>BM: ${escapeHtml(ARTIST_STATEMENT.bm)}</em></p>
    </div>
  </section>

  <section class="alt">
    <div class="wrap">
      <p class="kicker mono">03 · Visual Research</p>
      <h2>Reference Materials &amp; Artist Inspiration</h2>
      <div class="grid-2">${refCards}</div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <p class="kicker mono">04 · Ideation Sketches</p>
      <h2>Thumbnail Explorations &amp; Costume Studies</h2>
      <div class="grid-3">${sketchCards}</div>
    </div>
  </section>

  <section class="alt">
    <div class="wrap">
      <p class="kicker mono">05 · Selected Direction</p>
      <h2>${escapeHtml(FINAL_DRAFT.title)}</h2>
      <div class="hero-grid" style="margin-top:20px">
        <div class="hero-plate"><img src="${img(FINAL_DRAFT.image)}" alt="Final Pencil Draft"></div>
        <div>
          <p>${escapeHtml(FINAL_DRAFT.summary)}</p>
          <ol style="font-size:14px;color:var(--muted);line-height:1.7">
            ${FINAL_DRAFT.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>
  </section>

  <section id="artwork">
    <div class="wrap">
      <p class="kicker mono">07 · Assignment 2 Final</p>
      <h2>Clean Line Art &amp; Two Colour Schemes</h2>
      <div class="grid-3">
        <figure class="plate-card">
          <div class="img-box"><img src="${img('/assets/portfolio/a2-lineart.png')}" alt="Clean Vector Line Art" loading="lazy"></div>
          <figcaption><small class="mono">Plate 02.1</small><strong>Clean Vector Line Art</strong><p>Dynamic airborne line work prepared for flat colour blocking.</p></figcaption>
        </figure>
        ${schemeCards}
      </div>
    </div>
  </section>

  <section class="alt">
    <div class="wrap">
      <p class="kicker mono">08 · Assignment 3 Final</p>
      <h2>Final Rendered Digital Illustration</h2>
      <div class="hero-grid" style="margin-top:24px">
        <div class="hero-plate"><img src="${img('/assets/portfolio/a3-final.png')}" alt="Assignment 3 Final Render"></div>
        <div>
          <h3>Artwork Metadata</h3>
          <ul style="font-size:14px;color:var(--muted);padding-left:18px">
            ${ASSIGNMENT_3_METADATA.map((m) => `<li><strong>${escapeHtml(m.label)}:</strong> ${escapeHtml(m.value)}</li>`).join('')}
          </ul>
          <h3 style="margin-top:20px">Visual Language &amp; Literacy</h3>
          <ul style="font-size:14px;color:var(--muted);padding-left:18px">
            ${VISUAL_LANGUAGE_NOTES.map((v) => `<li><strong>${escapeHtml(v.title)}:</strong> ${escapeHtml(v.detail)}</li>`).join('')}
          </ul>
          <h3 style="margin-top:20px">Technology &amp; Digital Skills</h3>
          <ul style="font-size:14px;color:var(--muted);padding-left:18px">
            ${TECHNOLOGY_SKILLS.map((t) => `<li><strong>${escapeHtml(t.title)}:</strong> ${escapeHtml(t.detail)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="reflection">
    <div class="wrap">
      <p class="kicker mono">09 · Student Reflection</p>
      <h2>Course Summary &amp; Reflection</h2>
      <p style="max-width:740px">${escapeHtml(REFLECTION.en)}</p>
      <p style="max-width:740px;color:var(--muted);font-style:italic">${escapeHtml(REFLECTION.bm)}</p>
      <div class="grid-3">
        ${REFLECTION.takeaways.map((t) => `<div class="plate-card pad"><strong>${escapeHtml(t.label)}</strong><p>${escapeHtml(t.detail)}</p></div>`).join('')}
      </div>
      <p class="mono" style="margin-top:28px;color:var(--muted)">${escapeHtml(`${STUDENT_INFO.name} · ${STUDENT_INFO.matricNo} · ${STUDENT_INFO.tutorialGroup} · ${STUDENT_INFO.institution}`)}</p>
    </div>
  </section>
</body>
</html>`;
}
