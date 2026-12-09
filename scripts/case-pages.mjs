import {base,button,esc,icon,signal,documentPage} from '../src/layout.js';

const headings = [['challenge','The design problem'],['approach','Information architecture'],['design','Interface walkthrough'],['decisions','Design decisions'],['delivery','Delivery and reflection']];
function contents(){
 const links=headings.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('');
 return `<aside class="contents"><nav class="desktop-contents" aria-label="Case study contents"><strong>In this case study</strong>${links}</nav><details class="mobile-contents"><summary>In this case study ${icon('plus')}</summary><nav aria-label="Case study contents">${links}</nav></details></aside>`;
}
function evidence(p){
 const annotations=p.callouts.map(([heading,copy],i)=>`<li><span class="marker" aria-hidden="true">${i+1}</span><div><strong>${esc(heading)}</strong><p>${esc(copy)}</p></div></li>`).join('');
 let extra='';
 if(p.slug==='flyingroots')extra=`<h3>From category to enquiry preview</h3><ul class="evidence-pair"><li>The detail drawer keeps product formats next to the selection action.</li><li>The local preview displays fictional example entries and offers an edit action.</li></ul>`;
 if(p.slug==='flyingroots')extra+=`<details class="orbit"><summary>How the enquiry form handles errors and edits ${icon('plus')}</summary><div class="implementation-notes"><h3>Selection</h3><p>A selected ingredient becomes a removable chip. Removing an item updates the selection without clearing the other product interests.</p><h3>Validation</h3><p>Submitting with an empty required field or an invalid address produces a field-specific message. The form associates the message with its input and marks the field invalid. A buyer also needs at least one product interest.</p><h3>Preview and return</h3><p>The preview lists the proposed enquiry and any requested specification sheet. Edit enquiry takes the buyer back to the populated form. The preview uses fictional sample data.</p><a class="inline" href="https://github.com/Aakash1325/flyingroots/blob/8cd7f2c2ae9cb5585e1d2071d9fa655802a0501a/dist/site.js">Inspect the implemented form states</a><a class="inline" href="https://github.com/Aakash1325/flyingroots/blob/8cd7f2c2ae9cb5585e1d2071d9fa655802a0501a/FlyingRoots_Design_Decisions.txt">Read the original design notes</a></div></details>`;
 return `<ol class="annotations">${annotations}</ol>`+extra;
}
export function renderCasePage(p,projects,version){
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 const hero=`<section class="case-head wrap"><a class="backlink" href="../index.html#work">← All work</a><div class="case-identity">${esc(p.name)} <span> / </span> ${esc(p.category)}</div><h1>${esc(p.title)}</h1><p class="lede">${esc(p.desc)}</p><dl class="facts"><div><dt>My contribution</dt><dd>${esc(p.role)}</dd></div><div><dt>Project type</dt><dd>${p.kind}</dd></div><div><dt>Delivery status</dt><dd>${p.status}</dd></div></dl></section>
 <div class="opening-figure wrap">${signal(p.slug)}</div>`;
 const narrative=`<div class="story-layout wrap">${contents()}<div class="story">
 <section id="challenge"><h2>The design problem</h2><p>${esc(p.context)}</p><blockquote>${esc(p.challenge)}</blockquote></section>
 <section id="approach"><h2>Information architecture</h2><p class="meta">${p.flowLabel}</p><ol class="flow">${p.flow.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></section>
 <section id="design"><h2>Interface walkthrough</h2>${evidence(p)}</section>
 <section id="decisions"><h2>Design decisions</h2><p class="meta">A retrospective reading of the delivered work and its trade-offs.</p>${p.decisions.map(([h,d])=>`<article class="decision"><h3>${esc(h)}</h3><p>${esc(d)}</p></article>`).join('')}</section>
 <section id="delivery"><h2>Delivery and reflection</h2><h3>What I delivered</h3><p>${esc(p.delivery)}</p><h3>What I took from the work</h3><p>${esc(p.reflect)}</p><h3>Edge cases</h3><p>${esc(p.edge)}</p><div class="validation"><h3>What I would test next</h3><p>${esc(p.test)}</p></div><div class="actions">${p.url?button(p.url,esc(p.action)+' '+icon('external'),'primary'):''}${p.slug==='flyingroots'?button('https://github.com/Aakash1325/flyingroots','Inspect source','secondary'):''}${button('../index.html#contact','Discuss this project','secondary')}</div></section></div></div>`;
 const nextBlock=`<nav class="next-project" aria-label="Continue exploring"><div class="wrap"><div><a class="inline" href="../index.html#work">All work</a><h2>Next project</h2></div><a class="next-card" href="${next.slug}.html"><div><h3>${next.name}</h3><p>${esc(next.title)}</p><span class="case-link">View case study ${icon('arrow')}</span></div></a></div></nav>`;
 return documentPage({title:p.name+' — '+p.title+' | Aakash P',description:p.desc,path:'projects/'+p.slug+'.html',version,schema:{'@context':'https://schema.org','@type':'CreativeWork',name:p.name+' case study',description:p.desc,url:base+'projects/'+p.slug+'.html',author:{'@type':'Person','@id':base+'#person',name:'Aakash P'}},content:'<main id="main" tabindex="-1">'+hero+narrative+nextBlock+'</main>'});
}
