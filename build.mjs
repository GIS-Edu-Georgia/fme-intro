// Build: slides (HTML) + printable cards (HTML + PDF) from src/content.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { meta, theory, practice, cheat, resources, quiz } from './src/content.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const L = (o) => `<span lang="ka">${esc(o.ka)}</span><span lang="en">${esc(o.en)}</span>`;
const ul = (o, cls = 'pts tight') =>
  ['ka', 'en'].map((l) => `<ul class="${cls}" lang="${l}">${o[l].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`).join('');
const chain = (c) =>
  `<div class="chain">${c.map((x, i) => `${i ? '<span class="arr">→</span>' : ''}<span class="blk">${esc(x)}</span>`).join('')}</div>`;

// ---------------- SLIDES ----------------
const slides = [];
const S = (inner, cls = '') => slides.push(`<section class="slide ${cls}">\n${inner}\n</section>`);
const kick = (o) => `<p class="kicker">${L(o)}</p>`;
const note = (o) => `<div class="note">${L(o)}</div>`;

S(`${kick({ ka: 'შესავალი ლექცია · 1 საათი', en: 'Introductory lecture · 1 hour' })}
<h1>${L(meta.title)}</h1>
<p class="lead" style="margin-top:16px">${L(meta.sub)}</p>
<p class="small muted" style="margin-top:14px">${L({ ka: 'კლავიში L — ენა · S — ლექტორის ხედი · N — ჩანაწერები', en: 'Key L — language · S — presenter view · N — notes' })}</p>
${note({ ka: 'მისალმება. ერთი კითხვა დარბაზს: ვის გამოუყენებია QGIS-ში Processing Toolbox? ვის აქვს მოგისმენიათ FME-ზე?', en: 'Welcome. One question to the room: who has used the QGIS Processing Toolbox? Who has heard of FME?' })}`, 'cover');

S(`${kick({ ka: 'გეგმა', en: 'Plan' })}
<h2>${L({ ka: 'ერთი საათი, სამი ნაწილი', en: 'One hour, three parts' })}</h2>
<div class="grid">
  <div class="card"><h3>${L({ ka: '1 · იდეა (20 წთ)', en: '1 · The idea (20 min)' })}</h3><p>${L({ ka: 'რა არის FME, ETL, ძირითადი ცნებები, რატომ და როდის', en: 'What FME is, ETL, core concepts, why and when' })}</p></div>
  <div class="card"><h3>${L({ ka: '2 · პრაქტიკა (30 წთ)', en: '2 · Practice (30 min)' })}</h3><p>${L({ ka: '12 workflow — ფორმატიდან ავტომატიზაციამდე; ცოცხალი დემო', en: '12 workflows — from formats to automation; live demo' })}</p></div>
  <div class="card"><h3>${L({ ka: '3 · დასკვნა (10 წთ)', en: '3 · Wrap-up (10 min)' })}</h3><p>${L({ ka: 'ქვიზი, რესურსები, შემდეგი ნაბიჯები', en: 'Quiz, resources, next steps' })}</p></div>
</div>
${note({ ka: 'დრო ორიენტირია: თუ დემო გაგრძელდა, P6–P12-დან ორი გამოტოვეთ.', en: 'Times are a guide: if the demo runs long, skip two of P6–P12.' })}`);


// T6: first three bullets become three side-by-side cards, the rest stay a list
const compare = (t) => {
  const card = (l) => t[l].slice(0, 3).map((x) => { const [h, ...r] = x.split(' — '); return `<div class="card" lang="${l}"><h3>${esc(h)}</h3><p>${esc(r.join(' — '))}</p></div>`; }).join('');
  const rest = { ka: t.ka.slice(3), en: t.en.slice(3) };
  return `<div class="grid g3">${card('ka')}${card('en')}</div>${ul(rest)}`;
};

theory.forEach((t, i) => {
  S(`${kick({ ka: `იდეა ${i + 1}/${theory.length}`, en: `Idea ${i + 1}/${theory.length}` })}
<h2>${L(t.title)}</h2>
${t.chain ? chain(t.chain) : ''}
${t.id === 'T6' ? compare(t) : ul(t)}
<div class="callout tip"><b>${L({ ka: 'დაფიქრდით', en: 'Think' })}</b>${L(t.task)}</div>`);
});

S(`${kick({ ka: 'პრაქტიკა', en: 'Practice' })}
<h2>${L({ ka: 'თორმეტი workflow, რომელიც ყველაფერს გვაჩვენებს', en: 'Twelve workflows that show it all' })}</h2>
<div class="grid cheat ov">${practice
  .map((p) => `<div class="mini"><b>${p.id}</b><span>${L(p.title)}</span></div>`)
  .join('')}</div>`);

practice.forEach((p) => {
  S(`${kick({ ka: `${p.id} · workflow`, en: `${p.id} · workflow` })}
<h2>${L(p.title)}</h2>
${chain(p.chain)}
<div class="two"><div>${ul(p)}</div>
<div><div class="callout warn"><b>${L({ ka: 'ყურადღება', en: 'Watch out' })}</b>${L(p.tip)}</div>
<div class="callout tip"><b>${L({ ka: 'სცადეთ', en: 'Try it' })}</b>${L(p.task)}</div></div></div>`);
});

S(`${kick({ ka: 'ცნობარი', en: 'Reference' })}
<h2>${L({ ka: '24 transformer, რომელიც ყველაზე ხშირად გამოგადგებათ', en: '24 transformers you will use most' })}</h2>
<div class="grid cheat">${cheat.map(([n, d]) => `<div class="mini"><b>${n}</b><span>${L(d)}</span></div>`).join('')}</div>`);

S(`${kick({ ka: 'ქვიზი', en: 'Quiz' })}
<h2>${L({ ka: 'შევამოწმოთ', en: 'Check yourself' })}</h2>
<div class="quiz">${quiz.map((x) => `<details><summary>${L(x.q)}</summary><div class="ans">${L(x.a)}</div></details>`).join('')}</div>`);

S(`${kick({ ka: 'შემდეგი ნაბიჯები', en: 'Next steps' })}
<h2>${L({ ka: 'სად ვისწავლოთ უფასოდ', en: 'Where to learn for free' })}</h2>
<ul class="pts tight">${resources.map(([n, u]) => `<li><b>${esc(n)}</b> — <code class="inl">${esc(u)}</code></li>`).join('')}</ul>
<div class="callout tip">${L({ ka: 'დაიწყეთ FME Accelerator-ით (90 წუთი), შემდეგ FME Form Basic.', en: 'Start with the FME Accelerator (90 minutes), then FME Form Basic.' })}</div>
${note({ ka: 'მასალა და ბარათები ამ რეპოშია; Safe-ის სასწავლო მასალის გამოყენების პირობები Terms of Use-ში იხილეთ.', en: 'The material and cards are in this repo; see the Terms of Use for Safe’s training material.' })}`);

S(`${kick({ ka: 'მადლობა', en: 'Thank you' })}
<h2>${L({ ka: 'კითხვები?', en: 'Questions?' })}</h2>
<p class="lead">${L({ ka: 'ყველა მასალა ორენოვანია და ღიაა.', en: 'All material is bilingual and open.' })}</p>
<p class="small muted">${esc(meta.repo)}</p>`, 'closing');

const deckHtml = `<!doctype html>
<html lang="ka">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(meta.title.ka)} · ${esc(meta.title.en)}</title>
<link rel="stylesheet" href="../assets/deck.css">
<link rel="stylesheet" href="../assets/fme.css">
</head>
<body>
<main class="deck">

${slides.join('\n\n')}

</main>
<script src="../assets/deck.js"></script>
</body>
</html>
`;
fs.mkdirSync(path.join(root, 'presentations'), { recursive: true });
fs.writeFileSync(path.join(root, 'presentations/fme-intro.html'), deckHtml);

// ---------------- CARDS ----------------
const cardBody = (c, kind) => `
<article class="cd ${kind}">
  <header><span class="id">${c.id}</span><span class="kind">${kind === 'th' ? 'IDEA · იდეა' : 'WORKFLOW'}</span></header>
  <h2><span class="ka">${esc(c.title.ka)}</span><span class="en">${esc(c.title.en)}</span></h2>
  ${c.chain ? chain(c.chain) : ''}
  <div class="cols">
    <ul class="ka">${c.ka.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <ul class="en">${c.en.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </div>
  <div class="cols boxes">
    <div class="box ka">${c.tip ? `<b>⚠ </b>${esc(c.tip.ka)}<br>` : ''}<b>✎ </b>${esc(c.task.ka)}</div>
    <div class="box en">${c.tip ? `<b>⚠ </b>${esc(c.tip.en)}<br>` : ''}<b>✎ </b>${esc(c.task.en)}</div>
  </div>
</article>`;

const cheatCard = `
<article class="cd ref">
  <header><span class="id">R1</span><span class="kind">CHEAT SHEET</span></header>
  <h2><span class="ka">24 transformer, რომელიც ყველაზე ხშირად გამოგადგებათ</span><span class="en">24 transformers you will use most</span></h2>
  <table class="cheat">${cheat
    .map(([n, d]) => `<tr><td><b>${n}</b></td><td class="ka">${esc(d.ka)}</td><td class="en">${esc(d.en)}</td></tr>`)
    .join('')}</table>
</article>`;

const resCard = `
<article class="cd ref">
  <header><span class="id">R2</span><span class="kind">RESOURCES · რესურსები</span></header>
  <h2><span class="ka">სად ვისწავლოთ უფასოდ</span><span class="en">Where to learn for free</span></h2>
  <ul class="res">${resources.map(([n, u]) => `<li><b>${esc(n)}</b><br><span>${esc(u)}</span></li>`).join('')}</ul>
  <div class="cols boxes">
    <div class="box ka">დაიწყეთ FME Accelerator-ით (90 წუთი), შემდეგ FME Form Basic.</div>
    <div class="box en">Start with the FME Accelerator (90 minutes), then FME Form Basic.</div>
  </div>
</article>`;

const cover = `
<article class="cd cover">
  <h1><span class="ka">${esc(meta.title.ka)}</span><span class="en">${esc(meta.title.en)}</span></h1>
  <p class="ka">${esc(meta.sub.ka)}</p>
  <p class="en">${esc(meta.sub.en)}</p>
  <p class="how"><b>ქართ.</b> ბარათები A5-ზეა: ორივე ენა გვერდიგვერდ. <b>EN</b> Cards are A5: both languages side by side.<br>
  <b>იდეა · IDEA</b> T1–T7 &nbsp; <b>WORKFLOW</b> P1–P12 &nbsp; <b>R</b> R1–R2</p>
  <p class="small">${esc(meta.repo)}</p>
</article>`;

const cardsHtml = `<!doctype html>
<html lang="ka">
<head>
<meta charset="utf-8">
<title>FME — printable cards / საბეჭდი ბარათები</title>
<link rel="stylesheet" href="../assets/cards.css">
</head>
<body>
${cover}
${theory.map((c) => cardBody(c, 'th')).join('\n')}
${practice.map((c) => cardBody(c, 'pr')).join('\n')}
${cheatCard}
${resCard}
</body>
</html>
`;
fs.mkdirSync(path.join(root, 'cards'), { recursive: true });
fs.writeFileSync(path.join(root, 'cards/fme-cards.html'), cardsHtml);

// ---------------- PDF ----------------
const chrome = process.env.CHROME || ['/usr/bin/chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
if (process.argv.includes('--no-pdf') || !chrome) {
  console.log('PDF skipped');
} else {
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  const pdf = (src, out) =>
    execFileSync(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, 'file://' + src], { stdio: 'ignore' });
  pdf(path.join(root, 'cards/fme-cards.html'), path.join(root, 'dist/FME_cards_KA_EN.pdf'));
  console.log('PDF done');
}
console.log(`slides: ${slides.length}, cards: ${theory.length + practice.length + 3}`);
