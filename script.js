// All reading, project navigation and downloads are available in the original HTML.
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 1023px)');
  const header = one('.site-nav');
  const toggle = one('.menu-toggle');
  const nav = one('#main-nav');
  function closeMenu(restoreFocus = false) {
    header.classList.remove('open');
    document.body.classList.remove('locked');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open menu');
    if (restoreFocus) toggle.focus();
  }
  function adaptMenu() {
    closeMenu();
    header.classList.toggle('has-menu',mobile.matches);
    toggle.hidden = !mobile.matches;
  }
  adaptMenu();
  mobile.addEventListener('change',adaptMenu);
  toggle.addEventListener('click',() => {
    if (header.classList.contains('open')) return closeMenu(true);
    header.classList.add('open');
    document.body.classList.add('locked');
    toggle.setAttribute('aria-expanded','true');
    toggle.setAttribute('aria-label','Close menu');
    nav.querySelector('a').focus();
  });
  header.addEventListener('click',event => {
    const link = event.target.closest('a');
    if (!link || !header.classList.contains('open')) return;
    closeMenu();
    if (link.hash && link.pathname === location.pathname) {
      const destination = document.getElementById(link.hash.slice(1));
      if (destination) { destination.tabIndex = -1; destination.focus({preventScroll:true}); }
    } else if (link.hasAttribute('download')) toggle.focus();
  });
  document.addEventListener('keydown',event => {
    if (!header.classList.contains('open')) return;
    if (event.key === 'Escape') return closeMenu(true);
    if (event.key !== 'Tab') return;
    const links = [...header.querySelectorAll('button,a')].filter(item=>item.getClientRects().length);
    if (event.shiftKey && document.activeElement === links[0]) { event.preventDefault(); links.at(-1).focus(); }
    if (!event.shiftKey && document.activeElement === links.at(-1)) { event.preventDefault(); links[0].focus(); }
  });
  const isHome = document.body.classList.contains('home');
  const anchors = isHome ? all('#main-nav [data-section]') : all('.contents a');
  const sections = [...new Set(anchors.map(a=>document.getElementById(a.hash.slice(1))))].filter(Boolean);
  let scheduled = false;
  function updateScroll() {
    scheduled = false;
    if (isHome) header.classList.toggle('scrolled',window.scrollY > 48);
    const line = header.getBoundingClientRect().height + 56;
    const active = sections.filter(s=>s.getBoundingClientRect().top <= line).at(-1);
    for (const a of anchors) {
      if (active && a.hash === '#'+active.id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll',() => { if (!scheduled) { scheduled=true;requestAnimationFrame(updateScroll); } },{passive:true});
  updateScroll();
  const video = one('.hero-video');
  if (video) {
    const control = one('.video-control');
    const connection = navigator.connection;
    let wanted = !reduced.matches && !connection?.saveData;
    let visible = true;
    let blocked = false;
    function syncVideo() {
      if (!wanted || !visible || document.hidden || blocked) { video.pause(); return; }
      if (!video.hasAttribute('src')) video.src=video.dataset.src;
      video.play().catch(error => { if (error.name !== 'AbortError') { blocked=true; control.textContent='Play film'; } });
    }
    control.hidden=false;
    video.muted=true; video.loop=true;
    video.addEventListener('playing',()=>{video.classList.add('playing');control.textContent='Pause film';});
    video.addEventListener('pause',()=>{control.textContent='Play film';});
    video.addEventListener('error',()=>{video.classList.remove('playing');control.hidden=true;});
    control.addEventListener('click',()=>{wanted=video.paused;blocked=false;syncVideo();});
    function preferenceChange(){wanted=!reduced.matches && !connection?.saveData;blocked=false;syncVideo();}
    reduced.addEventListener('change',preferenceChange);
    connection?.addEventListener('change',preferenceChange);
    document.addEventListener('visibilitychange',syncVideo);
    if ('IntersectionObserver' in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncVideo();}).observe(one('.hero'));
    else syncVideo();
  }
  const copy = one('[data-copy]');
  if (copy) {
    copy.hidden=false;
    copy.addEventListener('click',async()=>{
      const status=one('.contact [role="status"]');
      try {await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='Email address copied.';}
      catch {
        const range=document.createRange();range.selectNodeContents(one('.email'));
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        status.textContent='Email address selected. Use your device’s Copy command.';
      }
    });
  }
  const dialog = one('#image-viewer');
  if (dialog?.showModal) {
    all('[data-zoom]').forEach(link=>link.addEventListener('click',event=>{
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img=dialog.querySelector('img');
      img.src=link.href;
      img.alt=link.querySelector('img')?.alt || link.closest('figure')?.querySelector('img')?.alt || 'Project interface';
      dialog.showModal();
    }));
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  }
  const toc=one('.mobile-contents');
  toc?.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if (!link) return;
    const target=document.querySelector(link.hash);toc.open=false;target.tabIndex=-1;target.focus({preventScroll:true});
  });
  // A single pointer ripple on a deliberate press, without trails across reading text.
  const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
  let ripple;
  document.addEventListener('pointerdown',event=>{
    if(!finePointer.matches || reduced.matches || navigator.connection?.saveData || navigator.hardwareConcurrency < 4 || event.pointerType!=='mouse' || !event.target.closest('a,button,summary'))return;
    if(!Element.prototype.animate)return;
    if(!ripple){ripple=document.createElement('span');ripple.className='splash-feedback';ripple.ariaHidden='true';document.body.append(ripple);}
    ripple.style.left=event.clientX-9+'px';ripple.style.top=event.clientY-9+'px';
    ripple.getAnimations().forEach(a=>a.cancel());ripple.animate([{opacity:.7,transform:'scale(.4)'},{opacity:0,transform:'scale(1.8)'}],{duration:300});
  },{passive:true});
  // Reveal small reading groups once, without holding a whole section offscreen.
  const connection = navigator.connection;
  const motionArt = all('.motion-art');
  function updateMotionPreference() {
    const allowed = !reduced.matches && !connection?.saveData;
    document.documentElement.classList.toggle('allow-motion', allowed);
    if (!allowed) {
      all('.reveal-in').forEach(element => element.classList.remove('reveal-in'));
      motionArt.forEach(element => element.classList.remove('art-enter'));
    }
  }
  updateMotionPreference();
  reduced.addEventListener('change', updateMotionPreference);
  connection?.addEventListener('change', updateMotionPreference);

  if ('IntersectionObserver' in window) {
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveals.unobserve(entry.target);
        if (document.documentElement.classList.contains('allow-motion')) {
          entry.target.classList.add('reveal-in');
        }
      }
    }, {threshold: 0.08});
    const groups = all([
      '.hero-copy > *', '.overview h2', '.overview .wrap > div',
      '.section-head', '.card', '.skill-grid article',
      '#approach .split > div', '.steps > li', '.portrait-pair',
      '.about-grid > div + div', '#experience > .wrap > h2',
      '.timeline > li', '.education', '.credentials', '.contact .wrap > *',
      '.case-head > *', '.opening-figure', '.story section > *',
      '.next-project .wrap', '.footer .wrap'
    ].join(', '));
    groups.forEach(element => reveals.observe(element));
    all('.hero-copy, .cards, .skill-grid, .education, .contact .wrap').forEach(group => {
      [...group.children].forEach((element,index) => element.style.setProperty('--reveal-delay', Math.min(index,3)*65+'ms'));
    });
    const artwork = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        artwork.unobserve(entry.target);
        if (document.documentElement.classList.contains('allow-motion')) entry.target.classList.add('art-enter');
      }
    }, {threshold:0.12});
    motionArt.forEach(element => artwork.observe(element));
  }
  // Adapted from Animata Shooting Stars by Sudha Shrestha. See assets/portfolio/animata-LICENSE.txt.
  const starfield = one('[data-starfield]');
  if (starfield) {
    const sky = starfield.closest('.shooting-sky');
    const trails = starfield.querySelector('.star-trails');
    const starControl = sky.querySelector('.star-control');
    let visible = !('IntersectionObserver' in window);
    let paused = false;
    const rand = (min,max) => min + Math.random() * (max-min);
    function makeStar(firstRun = false) {
      const {width,height} = starfield.getBoundingClientRect();
      const angle = rand(15,31);
      const radians = angle * Math.PI / 180;
      const length = rand(60,160);
      const margin = length + 48;
      const travel = Math.hypot(width,height) + margin * 2;
      const fromTop = Math.random() < width / (width+height);
      const x = fromTop ? rand(-.15*width,.85*width) : -margin;
      const y = fromTop ? -margin : rand(-.15*height,.6*height);
      const thickness = rand(1,2);
      const accent = ['main','main','main','blue','violet'][Math.floor(Math.random()*5)];
      const group = document.createElementNS('http://www.w3.org/2000/svg','g');
      group.setAttribute('transform',`translate(${x} ${y})`);
      group.innerHTML = `<g class="shooting-star" style="--star-dx:${Math.cos(radians)*travel}px;--star-dy:${Math.sin(radians)*travel}px;--star-duration:${rand(2.6,4.2)}s;--star-delay:${rand(0,firstRun?4:2)}s"><g transform="rotate(${angle})"><rect x="${-length}" y="${-thickness/2}" width="${length}" height="${thickness}" rx="1" fill="url(#footer-star-${accent})"/><circle r="6" fill="url(#footer-star-glow)"/><circle r="1.5" fill="white"/></g></g>`;
      return group;
    }
    function syncStars() {
      const allowed = !reduced.matches && !connection?.saveData;
      starControl.hidden = !allowed;
      sky.classList.toggle('stars-running',allowed && visible && !paused && !document.hidden);
      if (!allowed) trails.replaceChildren();
      else if (!trails.childElementCount) {
        const count = Math.min(12,Math.max(6,Math.round(sky.clientWidth/150)));
        trails.append(...Array.from({length:count},()=>makeStar(true)));
      }
    }
    trails.addEventListener('animationend',event => {
      if (event.animationName === 'star-shoot') event.target.parentElement.replaceWith(makeStar());
    });
    starControl.addEventListener('click',()=>{
      paused = !paused;
      starControl.setAttribute('aria-pressed',String(paused));
      starControl.textContent = paused ? 'Play stars' : 'Pause stars';
      syncStars();
    });
    reduced.addEventListener('change',syncStars);
    connection?.addEventListener('change',syncStars);
    document.addEventListener('visibilitychange',syncStars);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncStars();}).observe(sky);
    }
    syncStars();
  }
  all('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());
})();

// Visual introduction, skipped for reduced motion.
;(() => {
  if (!document.body.classList.contains('home')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || scrollY > 40) return;
  const intro = document.createElement('div');
  intro.setAttribute('aria-hidden', 'true');
  Object.assign(intro.style, {
    position: 'fixed', inset: '0', zIndex: '9999', display: 'grid',
    placeItems: 'center', background: '#f4f4f1', color: '#111',
    pointerEvents: 'auto'
  });
  intro.className = 'site-intro'; intro.innerHTML = '<div><span>Aakash P</span><div><i></i></div></div>';
  const panel = intro.firstElementChild;
  const track = panel.lastElementChild;
  const bar = track.firstElementChild;
  Object.assign(panel.style, { width: 'min(320px, 80vw)', font: '700 clamp(32px, 5vw, 48px)/1 Oxanium, sans-serif' });
  Object.assign(track.style, { height: '1px', background: '#bbb', marginTop: '24px' });
  Object.assign(bar.style, { display: 'block', height: '100%', background: '#0048d6', transformOrigin: 'left' });
  document.body.append(intro);
  bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
    duration: 2400, easing: 'ease-out', fill: 'both'
  });
  const wipe = intro.animate([
    { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
    { clipPath: 'polygon(50% 0, 100% 0, 100% 50%, 50% 0)' },
    { clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)' }
    ], { duration: 900, delay: 2400, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' });
  const events = ['keydown', 'click', 'wheel'];
  const dismiss = () => {
    intro.remove();
    events.forEach(type => window.removeEventListener(type, dismiss));
    clearTimeout(timer);
  };
  const timer = setTimeout(dismiss, 3400);
  events.forEach(type => window.addEventListener(type, dismiss, { once: true, passive: true }));
  wipe.onfinish = dismiss;
})();

// Scroll-linked manifesto reveal; the static version remains for reduced motion.
(() => {
  if (!document.body.classList.contains('home') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const section = document.querySelector('.manifesto');
  const heading = section?.querySelector('h2');
  if (!heading) return;
  const description = section.querySelector('p');
  const stage = document.createElement('div');
  section.before(stage);
  stage.append(section);
  stage.style.height = '220vh';
  Object.assign(section.style, { position: 'sticky', top: '0', height: '100vh', boxSizing: 'border-box' });
  heading.style.animation = 'none';
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const nodes = [], words = [];
  let node;
  while ((node = walker.nextNode())) nodes.push(node);
  nodes.forEach(node => {
    const decorated = node.parentElement !== heading;
    if (decorated) node.parentElement.style.background = 'none';
    const fragment = document.createDocumentFragment();
    node.data.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { fragment.append(part); return; }
      const word = document.createElement('i');
      word.style.fontStyle = 'normal';
      if (decorated) word.style.background = 'linear-gradient(#0048d6,#0048d6) left bottom / 100% 1px no-repeat';
      word.textContent = part;
      fragment.append(word);
      words.push(word);
    });
    node.replaceWith(fragment);
  });
  heading.setAttribute('aria-label', heading.textContent.replace(/\s+/g, ' ').trim());
  let queued = false;
  const update = () => {
    queued = false;
    const rect = stage.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
    words.forEach((word, index) => {
    const value = (progress - index / words.length) * words.length / 3 + 1.4;
      word.style.display = 'inline-block'; word.style.filter = 'blur(' + (8 * (1 - Math.max(0, Math.min(1, value)))) + 'px)';
      word.style.opacity = Math.max(.12, Math.min(1, value));
    });
    if (description) description.style.opacity = Math.max(.12, Math.min(1, (progress - .75) * 4));
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();

/* Interactive competency diagrams */
(() => {
  const grid = document.querySelector('#competencies .skill-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('article')];
  if (!cards.length) return;
  const stage = document.createElement('div');
  stage.className = 'skill-explorer';
  stage.innerHTML = '<div class="skill-display" aria-hidden="true"></div><div class="skill-toggle" role="group" aria-label="Explore competencies"></div>';
  grid.before(stage);
  const show = i => {
    stage.firstElementChild.replaceChildren(...['svg', 'h3', 'p'].map(q => cards[i].querySelector(q).cloneNode(true)));
    [...stage.lastElementChild.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  };
  cards.forEach((card, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = card.querySelector('h3').textContent;
    button.addEventListener('click', () => show(i));
    stage.lastElementChild.append(button);
  });
  show(0);
})();

(()=>{const s=document.querySelector('.skill-explorer');if(!s)return;const b=[...s.querySelectorAll('button')],w=document.createElement('div'),mq=matchMedia('(prefers-reduced-motion: reduce)');s.before(w);w.append(s);let last=-1,on=false;const layout=()=>{s.style.position='';w.style.height='';on=!mq.matches&&s.offsetHeight+80<innerHeight;if(on){w.style.height=(s.offsetHeight+innerHeight*2.5)+'px';s.style.position='sticky';s.style.top='80px'}};const update=()=>{if(!on)return;const p=Math.max(0,Math.min(.999,(80-w.getBoundingClientRect().top)/(w.offsetHeight-s.offsetHeight))),i=Math.floor(p*b.length);if(i!==last){last=i;b[i].click();b[i].parentElement.scrollLeft=b[i].offsetLeft-b[0].offsetLeft}};addEventListener('resize',()=>{layout();update()});mq.addEventListener('change',()=>{layout();update()});addEventListener('scroll',update,{passive:true});layout();update()})();

/* Case-study section progress */
(() => {
  const source = document.querySelector('.case .desktop-contents');
  if (!source) return;
  const targets = [...source.querySelectorAll('a[href^="#"]')].map(a => ({href:a.getAttribute('href'), label:a.textContent.trim(), el:document.getElementById(a.hash.slice(1))})).filter(item => item.el);
  if (!targets.length) return;
  const items = [{href:'#top', label:'Overview', el:document.documentElement}, ...targets];
  const nav = document.createElement('nav'); nav.className = 'case-progress'; nav.setAttribute('aria-label','Case study sections');
  const menu = document.createElement('div'); menu.className = 'case-progress-list'; menu.id = 'case-progress-list'; menu.hidden = true;
  const button = document.createElement('button'); button.type = 'button'; button.className = 'case-progress-toggle'; button.setAttribute('aria-controls',menu.id); button.setAttribute('aria-expanded','false');
  const number = i => String(i).padStart(2,'0');
  const links = items.map((item,i) => {const a = document.createElement('a'); a.href = item.href; a.textContent = number(i) + '  ' + item.label; menu.append(a); return a;});
  nav.append(menu,button); document.body.append(nav);
  const setOpen = open => {menu.hidden = !open; button.setAttribute('aria-expanded',String(open));};
  button.addEventListener('click',() => {const open = menu.hidden; setOpen(open); if (open) links[0].focus();});
  menu.addEventListener('click',e => {if (e.target.closest('a')) setOpen(false);});
  document.addEventListener('click',e => {if (!nav.contains(e.target)) setOpen(false);});
  document.addEventListener('keydown',e => {if (e.key === 'Escape' && !menu.hidden) {setOpen(false); button.focus();}});
  const update = () => {let current = 0; items.forEach((item,i) => {if (item.el.getBoundingClientRect().top <= innerHeight * .35) current = i;}); button.textContent = number(current) + ' / ' + number(items.length - 1) + ' - ' + items[current].label; links.forEach((a,i) => {if (i === current) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');});};
  let scheduled = false;
  const schedule = () => {if (!scheduled) {scheduled = true; requestAnimationFrame(() => {scheduled = false; update();});}};
  addEventListener('scroll',schedule,{passive:true}); addEventListener('resize',schedule); update();
})();

/* Pointer-reactive closing marks. */
(() => {
  const field = document.querySelector('body.home #contact');
  if (!field) return;
  const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const trace = document.createElement('div');
  trace.className = 'contact-trace'; trace.setAttribute('aria-hidden', 'true'); field.prepend(trace);
  let frame = 0, x = 0, y = 0;
  const hide = () => { if (frame) cancelAnimationFrame(frame); frame = 0; trace.classList.remove('is-visible'); };
  field.addEventListener('pointermove', (event) => { if (!media.matches || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return; x = event.clientX; y = event.clientY; if (frame) return; frame = requestAnimationFrame(() => { const rect = field.getBoundingClientRect(); trace.style.setProperty('--trace-x', (x - rect.left) + 'px'); trace.style.setProperty('--trace-y', (y - rect.top) + 'px'); trace.classList.add('is-visible'); frame = 0; }); });
  field.addEventListener('pointerleave', hide);
  media.addEventListener('change', () => { if (!media.matches) hide(); });
})();

/* Competency navigation, built from the existing portfolio cards. */
(() => {
  const header = document.querySelector('body.home .site-nav');
  const nav = header && header.querySelector('#main-nav');
  const cards = document.querySelectorAll('#competencies .skill-grid > article');
  if (!nav || !cards.length) return;
  const mobileLink = document.createElement('a');
  mobileLink.className = 'practice-mobile'; mobileLink.href = '#competencies'; mobileLink.textContent = 'Design competencies';
  const trigger = document.createElement('button');
  trigger.type = 'button'; trigger.className = 'practice-trigger'; trigger.setAttribute('aria-controls','practice-menu'); trigger.setAttribute('aria-expanded','false'); trigger.textContent = 'Design competencies +';
  const panel = document.createElement('div');
  panel.id = 'practice-menu'; panel.className = 'practice-panel'; panel.hidden = true;
  const overview = document.createElement('a');
  overview.className = 'practice-overview'; overview.href = '#competencies';
  overview.innerHTML = '<small>WHAT I DO</small><strong>DESIGN COMPETENCIES</strong><p>These skills show up in my work.</p><span class="practice-label">OVERVIEW ↓</span>';
  panel.append(overview);
  cards.forEach((card,index) => {
    const source = card.querySelector('a'); const heading = card.querySelector('h3'); const copy = card.querySelector('p');
    if (!source || !heading || !copy) return;
    const item = document.createElement('a'); item.className = 'practice-item'; item.href = source.getAttribute('href'); item.style.setProperty('--i',index+1);
    const number = document.createElement('small'); number.textContent = String(index+1).padStart(2,'0');
    const icon = card.querySelector('svg'); const title = document.createElement('strong'); title.textContent = heading.textContent;
    const description = document.createElement('p'); description.textContent = copy.textContent;
    const label = document.createElement('span'); label.className = 'practice-label'; label.textContent = 'Explore →';
    item.append(number); if (icon) item.append(icon.cloneNode(true)); item.append(title,description,label); panel.append(item);
  });
  nav.prepend(mobileLink,trigger,panel);
  const shade = document.createElement('div'); shade.className = 'practice-shade'; shade.hidden = true; document.body.append(shade);
  const setOpen = open => { panel.hidden = !open; shade.hidden = !open; trigger.setAttribute('aria-expanded',String(open)); trigger.textContent = open ? 'Design competencies ×' : 'Design competencies +'; };
  trigger.addEventListener('click',() => setOpen(panel.hidden));
  panel.addEventListener('click',event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('click',event => { if (!panel.hidden && !panel.contains(event.target) && event.target !== trigger) setOpen(false); });
  document.addEventListener('keydown',event => { if (event.key === 'Escape' && !panel.hidden) { setOpen(false); trigger.focus(); } });
  matchMedia('(max-width:1023px)').addEventListener('change',() => setOpen(false));
  window.addEventListener('scroll',() => { if (!panel.hidden) setOpen(false); },{passive:true});
})();

(() => {
  const layout = document.querySelector('body.case .story-layout');
  const lead = document.querySelector('body.case .case-head .lede');
  const source = document.querySelector('body.case .case-head .facts');
  if (!layout || !lead || !source) return;
  const brief = document.createElement('section'); brief.className = 'case-brief wrap';
  const copy = document.createElement('div');
  const label = document.createElement('span'); label.className = 'case-brief-label'; label.textContent = '// In short';
  const lede = lead;
  copy.append(label);
  const facts = document.createElement('dl'); facts.className = 'facts'; facts.setAttribute('aria-hidden','true');
  Array.from(source.children).forEach(row => {
    const name = row.querySelector('dt,span'); const value = row.querySelector('dd,strong');
    if (!name || !value) return;
    const item = document.createElement('div'); const dt = document.createElement('dt'); const dd = document.createElement('dd');
    dt.textContent = name.textContent.trim(); dd.textContent = value.textContent.trim();
    item.append(dt,dd); facts.append(item);
  });
  if (!facts.children.length || !lede.textContent) return;
  lede.classList.add('case-brief-lede'); copy.append(lede); brief.append(copy,facts); layout.before(brief);
})();

(() => {
  const title = document.querySelector('body.case .case-head h1');
  const section = document.querySelector('body.case .story > #challenge');
  const label = section && section.querySelector('h2');
  if (!title || !label || !title.textContent.trim()) return;
  const display = document.createElement('div');
  display.className = 'challenge-display';
  display.setAttribute('aria-hidden', 'true');
  display.textContent = title.textContent.trim();
  label.after(display);
})();

/* Keep the case index beside the sections after the challenge. */
(() => { const layout = document.querySelector('body.case .story-layout'); if (!layout) return; const story = layout.querySelector(':scope > .story'); const contents = layout.querySelector(':scope > .contents'); const challenge = story && story.querySelector(':scope > #challenge'); if (!story || !contents || !challenge || story.firstElementChild !== challenge || !challenge.nextElementSibling) return; const tail = document.createElement('div'); tail.className = 'story'; while (challenge.nextSibling) tail.append(challenge.nextSibling); const loop = document.createElement('div'); loop.className = 'case-loop'; loop.append(contents, tail); story.after(loop); })();
