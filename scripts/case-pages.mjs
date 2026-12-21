import {base,button,esc,icon,picture,jagroDiagram,documentPage} from '../src/layout.js';

const headings = [['challenge','The design problem'],['approach','Information architecture'],['design','Interface evidence'],['decisions','Design decisions'],['delivery','Delivery and reflection']];
function contents(p){
 const items=p.aiWorkflow?[...headings.slice(0,4),['ai-workflow','How I used AI'],headings[4]]:headings;
 const links=items.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('');
 return `<aside class="contents"><nav class="desktop-contents" aria-label="Case study contents"><strong>In this case study</strong>${links}</nav><details class="mobile-contents"><summary>In this case study ${icon('plus')}</summary><nav aria-label="Case study contents">${links}</nav></details></aside>`;
}
function buyerJourney(p){
 const screens=[
  ['catalog','Healthcare category with product counts, a lab coat and two scrub sets.',1905,983],
  ['detail','Lab coat detail panel over the catalog showing the product code, sizes and photos.',1920,991],
  ['specs','The specification table for the lab coat, including lead time and order quantity.',1920,991]
 ];
 const panels=screens.map(([key,alt,w,h],i)=>{
  const file='../assets/portfolio/kamblis-'+key+'.jpg';
  const [title,copy]=p.callouts[i];
  return `<details class="buyer-step" ${i===0?'open':''}><summary>${esc(title)} ${icon('plus')}</summary><p>${esc(copy)}</p><figure class="annotated"><a href="${file}" data-zoom aria-label="Enlarge ${key} screenshot"><img src="${file}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></a><figcaption>Kamblis · Live site capture · <a data-zoom href="${file}">View full size</a></figcaption></figure></details>`;
 }).join('');
 return `<p>Follow a hospital buyer through the live catalog. Select a step to inspect the screen.</p><div class="buyer-journey">${panels}</div><a class="inline" href="https://kamblis.com/products?Prefix=HCU">Explore the healthcare catalog ${icon('external')}</a>`;
}
function evidence(p){
 if(p.slug==='kamblis')return buyerJourney(p);
 const file='../assets/portfolio/'+p.slug+'-1280.webp';
 const note=p.slug==='nutalink'?'Approved landing-page design':p.slug==='parking-spot'?'Designed concept website':p.slug==='flyingroots'?'Working concept website':'Public website capture';
 const annotations=p.callouts.map(([heading,copy],i)=>`<li><span class="marker" aria-hidden="true">${i+1}</span><div><strong>${esc(heading)}</strong><p>${esc(copy)}</p></div></li>`).join('');
 if(p.slug==='jagro')return `<p class="meta">Documented interface behavior from the project report, with the sourcing journey illustrated below.</p>${jagroDiagram()}<ol class="annotations">${annotations}</ol>`;
 if(p.slug==='parking-spot')return `<p class="meta">Selected Figma screens using demonstration data. Explore, reserve and arrive.</p><figure class="annotated"><div class="pins"><img src="${file}" width="1280" height="800" loading="lazy" alt="${esc(p.alt)}"></div><figcaption>Discovery, details and confirmation · <a data-zoom href="${file}">Open full-size design</a></figcaption></figure><figure class="annotated"><div class="pins"><img src="../assets/portfolio/parking-spot-session.webp" width="1280" height="800" loading="lazy" alt="Parking Spot Figma screens for payment retry, active parking session and completed receipt."></div><figcaption>Payment recovery, session management and receipt · <a data-zoom href="../assets/portfolio/parking-spot-session.webp">Open full-size design</a></figcaption></figure><ol class="annotations">${annotations}</ol><div class="actions">${button(p.url,'Explore the complete Figma design '+icon('external'),'primary')}</div>`;
 const image=`<figure class="annotated"><div class="pins ${p.slug}"><img src="${file}" width="${p.ratio[0]}" height="${p.ratio[1]}" alt="${esc(p.alt)}" loading="lazy">${p.callouts.map((_,i)=>`<span class="marker pin p${i+1}" aria-hidden="true">${i+1}</span>`).join('')}</div><figcaption>${note} · <a data-zoom href="${file}">Open full-size image</a></figcaption></figure>`;
 let extra='';
 if(p.slug==='flyingroots')extra=`<h3>From category to enquiry preview</h3><div class="evidence-pair">${[['detail','Indian Spices detail drawer with formats and selection controls.','The detail drawer keeps product formats next to the selection action.'],['enquiry','Editable buyer enquiry preview with fictional sample data.','The local preview displays fictional example entries and offers an edit action.']].map(([s,alt,caption])=>`<figure><a href="../assets/portfolio/flyingroots-${s}.webp" data-zoom aria-label="Enlarge ${esc(alt)}"><img src="../assets/portfolio/flyingroots-${s}.webp" loading="lazy" width="1280" height="840" alt="${esc(alt)}"></a><figcaption>${caption}</figcaption></figure>`).join('')}</div>`;
 if(p.slug==='flyingroots')extra+=`<details class="orbit"><summary>How the enquiry form handles errors and edits ${icon('plus')}</summary><div class="implementation-notes"><h3>Selection</h3><p>A selected ingredient becomes a removable chip. Removing an item updates the selection without clearing the other product interests.</p><h3>Validation</h3><p>Submitting with an empty required field or an invalid address produces a field-specific message. The form associates the message with its input and marks the field invalid. A buyer also needs at least one product interest.</p><h3>Preview and return</h3><p>The preview lists the proposed enquiry and any requested specification sheet. Edit enquiry takes the buyer back to the populated form. The screenshots above show this path using fictional sample data.</p><a class="inline" href="https://github.com/Aakash1325/flyingroots/blob/8cd7f2c2ae9cb5585e1d2071d9fa655802a0501a/dist/site.js">Inspect the implemented form states</a><a class="inline" href="https://github.com/Aakash1325/flyingroots/blob/8cd7f2c2ae9cb5585e1d2071d9fa655802a0501a/FlyingRoots_Design_Decisions.txt">Read the original design notes</a></div></details>`;
 return image+`<ol class="annotations">${annotations}</ol>`+extra;
}
export function renderCasePage(p,projects,version){
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 const hero=`<section class="case-head wrap"><a class="backlink" href="../index.html#work">← All work</a><div class="case-identity">${esc(p.name)} <span> / </span> ${esc(p.category)}</div><h1>${esc(p.title)}</h1><p class="lede">${esc(p.desc)}</p><dl class="facts"><div><dt>My contribution</dt><dd>${esc(p.role)}</dd></div><div><dt>Project type</dt><dd>${p.kind}</dd></div><div><dt>Delivery status</dt><dd>${p.status}</dd></div></dl>${p.slug==='kamblis'?`<div class="actions" style="margin-top:24px">${button('#design','Explore the buyer journey','primary')}${button('Kamblis_Product_Design.pdf','View case study (PDF)')}${button(p.url,'Visit Kamblis '+icon('external'))}</div>`:['parking-spot','jagro'].includes(p.slug)?`<div class="actions" style="margin-top:24px">${button(p.url,esc(p.action)+' '+icon('external'),'primary')}${p.slug==='jagro'?button('../assets/portfolio/jagro-1280.webp','View homepage capture','secondary'):''}</div>`:''}</section>
 <figure class="opening-figure wrap"><div class="screen-mat ${p.slug}">${picture(p,'../','(max-width: 800px) 90vw, 1000px',true)}</div><figcaption>${p.slug==='jagro'?'Hosted homepage capture':p.slug==='parking-spot'?'Selected mobile Figma screens':p.slug==='nutalink'?'Approved company landing page':p.kind==='Independent concept'?'Independent concept website':'Public product website'} · ${p.name}</figcaption></figure>`;
 const narrative=`<div class="story-layout wrap">${contents(p)}<div class="story">
 <section id="challenge"><h2>The design problem</h2><p>${esc(p.context)}</p><blockquote>${esc(p.challenge)}</blockquote></section>
 <section id="approach"><h2>Information architecture</h2><p class="meta">${p.flowLabel}</p><ol class="flow">${p.flow.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></section>
 <section id="design"><h2>${p.slug==='jagro'?'Documented interface behavior':'Interface evidence'}</h2>${evidence(p)}</section>
 <section id="decisions"><h2>Design decisions</h2><p class="meta">A retrospective reading of the delivered work and its trade-offs.</p>${p.decisions.map(([h,d])=>`<article class="decision"><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}</section>
${p.aiWorkflow?`<section id="ai-workflow"><h2>How I used AI</h2><p>Product direction remains my responsibility. ChatGPT was part of translating the brief into implementation.</p>${p.aiWorkflow.map(([h,d])=>`<article class="decision"><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}</section>`:''}
 <section id="delivery"><h2>Delivery and reflection</h2><h3>What I delivered</h3><p>${esc(p.delivery)}</p><h3>What I took from the work</h3><p>${esc(p.reflect)}</p><h3>Edge cases</h3><p>${esc(p.edge)}</p><div class="validation"><h3>What I would test next</h3><p>${esc(p.test)}</p></div><div class="actions">${p.url?button(p.url,esc(p.action)+' '+icon('external'),'primary'):''}${p.slug==='flyingroots'?button('https://github.com/Aakash1325/flyingroots','Inspect source','secondary'):''}${button('../index.html#contact','Discuss this project','secondary')}</div></section></div></div>`;
 const nextBlock=`<nav class="next-project" aria-label="Continue exploring"><div class="wrap"><div><a class="inline" href="../index.html#work">All work</a><h2>Next project</h2></div><a class="next-card" href="${next.slug}.html">${picture(next,'../','160px')}<div><h3>${next.name}</h3><p>${esc(next.title)}</p><span class="case-link">View case study ${icon('arrow')}</span></div></a></div></nav>`;
 const page = documentPage({title:p.name+' — '+p.title+' | Aakash P',description:p.desc,path:'projects/'+p.slug+'.html',image:'assets/portfolio/'+p.slug+'-1280.webp',version,schema:{'@context':'https://schema.org','@type':'CreativeWork',name:p.name+' case study',description:p.desc,url:base+'projects/'+p.slug+'.html',author:{'@type':'Person','@id':base+'#person',name:'Aakash P'},image:base+'assets/portfolio/'+p.slug+'-1280.webp'},content:'<main id="main" tabindex="-1">'+hero+narrative+nextBlock+'</main><dialog id="image-viewer" aria-label="Enlarged project image"><form method="dialog"><button class="button secondary">Close image</button></form><img alt=""></dialog>'});
 return p.slug==='kamblis' ? page.replace('</head>',`<style>
 .buyer-journey{margin:24px 0;border-top:1px solid var(--line)}
 .buyer-step{border-bottom:1px solid var(--line);padding:4px 0}
 .buyer-step summary{padding:16px 4px;cursor:pointer;font:600 clamp(18px,2vw,23px)/1.35 Instrument,sans-serif}
 .buyer-step summary svg{color:#be4417}
 .buyer-step[open] summary{color:var(--accent)}
 .buyer-step .annotated{margin:20px 0 12px}
 .buyer-step figure>a{display:block;cursor:zoom-in}
 .buyer-step img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:14px}
 </style></head>`) : page;
}
