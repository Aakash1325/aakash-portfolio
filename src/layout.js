export const base = 'https://aakash1325.github.io/aakash-portfolio/';
export const email = 'aakashh.contact@gmail.com';
export const linkedIn = 'https://www.linkedin.com/in/designeraakash01/';
export const github = 'https://github.com/Aakash1325';
export const resume = 'resume/Aakash_Resume.pdf';
export const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const shapes = {
  external:'<path d="M7 17 17 7M7 7h10v10"/>', down:'<path d="M12 4v16m-6-6 6 6 6-6"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  menu:'<path d="M3 8h18M3 16h18"/>', pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  route:'<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h8a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8"/>',
  code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 18"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><circle cx="12" cy="12" r="3"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  plus:'<path d="M5 12h14m-7-7v14"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>'
};
export const icon = name => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
export const button = (href,label,style='secondary',extras='') => `<a class="button ${style}" href="${esc(href)}" ${extras}>${label}</a>`;
export function header(prefix, home) {
  const root=home?'':prefix+'index.html';
  const links=['Work','About','Experience'].map(s=>`<a data-section="${s.toLowerCase()}" href="${root}#${s.toLowerCase()}" ${!home&&s==='Work'?'aria-current="location"':''}>${s}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a><header class="site-nav${home?' on-film':''}"><div class="nav-inner wrap"><a class="wordmark" href="${root}#top"><img class="brand-mark" src="${prefix}assets/portfolio/aakash-mark.png" width="30" height="30" alt="">Aakash P</a><nav id="main-nav" aria-label="Main navigation">${links}<a class="menu-resume" href="${prefix+resume}" download>Download résumé</a></nav><div class="nav-actions"><a class="nav-resume" href="${prefix+resume}" download>Résumé ${icon('download')}</a>${button(root+'#contact','Let’s talk','nav-cta')}<button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Open menu" hidden>${icon('menu')}</button></div></div></header>`;
}
export function footer(prefix,home){
  return `<footer class="footer"><div class="wrap"><div><strong>Aakash P</strong><span>Product Designer · © <span data-year>2026</span></span></div><nav aria-label="Footer"><a href="mailto:${email}">Email</a><a href="${linkedIn}">LinkedIn</a><a href="${github}">GitHub</a><a href="${prefix+resume}" download>Résumé</a><a href="#top">Back to top ↑</a>${home?'':'<a href="../index.html#work">All work</a>'}</nav></div></footer>`;
}
// This is an editorial workflow diagram, not a screenshot of the restricted site.
export function jagroDiagram(compact=false) {
  if (compact) return '<span class="jagro-mini" aria-hidden="true">JAGRO</span>';
  return `<div class="jagro-diagram" aria-label="Illustrative JAGRO sourcing journey">
    <div class="jagro-diagram-head"><strong>JAGRO</strong><span>Workflow illustration</span></div>
    <p class="jagro-diagram-title">From ingredients<br>to sourcing intent.</p>
    <div class="jagro-diagram-metrics"><div><strong>10</strong><span>Ingredients documented</span></div><div><strong>4</strong><span>Trade request types</span></div></div>
    <ol class="jagro-diagram-flow"><li>Discover</li><li>Specify volume</li><li>Send enquiry</li><li>Keep reference</li></ol>
    <p>Enquiry → commercial review</p>
  </div>`;
}
export function picture(p,prefix='',size='(min-width: 900px) 570px, 92vw',early=false){
  if (p.slug==='jagro') return jagroDiagram(size==='160px');
  const file=prefix+'assets/portfolio/'+p.slug;
  return `<img src="${file}-640.webp" srcset="${file}-640.webp 640w, ${file}-1280.webp 1280w" sizes="${size}" width="${p.ratio[0]}" height="${p.ratio[1]}" loading="${early?'eager':'lazy'}" ${early?'fetchpriority="high"':''} decoding="async" alt="${esc(p.alt)}">`;
}
export function documentPage({title,description,path='',image='og.png',schema,content,version,home=false}){
  const prefix=home?'./':'../', url=base+path;
  return `<!doctype html>
<html lang="en" id="top"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#FAFAF9">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">
<meta property="og:type" content="${home?'profile':'article'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base+image}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${prefix}assets/portfolio/aakash-mark.png"><link rel="preload" as="font" href="${prefix}assets/portfolio/spectral-medium.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${prefix}styles.css?v=${version}"><script defer src="${prefix}script.js?v=${version}"></script>
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head><body class="${home?'home':'case'}">${header(prefix,home)}${content}${footer(prefix,home)}</body></html>\n`;
}
