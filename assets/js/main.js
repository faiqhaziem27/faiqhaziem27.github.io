/* Faiq Haziem ePortfolio interactions */
{
const S=[
{n:'Generation',x:70,t:'Data is created',d:'Drivers\' phones send GPS location, speed and reports like accidents or police checks. Every Waze user is a data source.'},
{n:'Storage',x:190,t:'Data is kept safely',d:'Incoming data is saved in databases and data lakes, so it can be read fast now and analysed later. (My part of the video.)',me:1},
{n:'Ingestion',x:300,t:'Data is moved in',d:'Streaming brings live GPS points in every few seconds, while batch jobs load bigger chunks, like daily history. (My part of the video.)',me:1},
{n:'Transformation',x:410,t:'Raw data becomes useful',d:'Millions of GPS points are cleaned and combined into traffic speed, jams and estimated arrival times.'},
{n:'Serving',x:530,t:'Data goes back to users',d:'The results are sent back to drivers as live maps, route changes and alerts, so their trips are faster and safer.'}];
const g=document.getElementById('stages'),info=document.getElementById('pinfo'),sb=document.getElementById('sbtn');
g.innerHTML=S.map((s,i)=>`<g class="st" data-i="${i}" tabindex="-1"><circle class="r" cx="${s.x}" cy="120" r="26" fill="${s.me?'#f2b33d':'#ffffff'}" stroke="#3d0819" stroke-width="3"/><text x="${s.x}" y="127" text-anchor="middle" font-family="Sora" font-weight="700" font-size="19" fill="#3d0819">${i+1}</text><text x="${s.x}" y="${i%2?195:62}" text-anchor="middle" font-family="Inter" font-weight="600" font-size="15" fill="#fff">${s.n}</text></g>`).join('');
sb.innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}">${i+1}. ${s.n}</button>`).join('');
function pick(i){const s=S[i];info.querySelector('h3').textContent=s.t;info.querySelector('p').textContent=s.d;
g.querySelectorAll('.st').forEach(e=>e.classList.toggle('on',+e.dataset.i===i));sb.querySelectorAll('button').forEach(e=>{e.classList.toggle('on',+e.dataset.i===i);e.setAttribute('aria-pressed',+e.dataset.i===i)})}
g.addEventListener('click',e=>{const t=e.target.closest('.st');if(t)pick(+t.dataset.i)});
sb.addEventListener('click',e=>{const t=e.target.closest('button');if(t)pick(+t.dataset.i)});
pick(1);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('#pipe animateMotion').forEach(a=>a.remove());

const P=[
{n:'Malaysian NER: personal information detector',k:'Group project · 2026',c:['python','web'],feat:1,d:'Detects and extracts Malaysian personal information from text and documents, with error analysis. I built the web app front end that reads uploaded PDFs, images and Word files, while my teammate built the model backend.',t:['Python','Flask','Bootstrap','PDF.js','Tesseract.js','Mammoth.js'],u:'https://github.com/faiqhaziem27/NER--Malaysia-Version'},
{n:'Stall Manager',k:'Next Byte Hacks V5 · Hackathon project',c:['python','web'],d:'Built at the Next Byte Hacks V5 hackathon. A web app for food stall owners to log orders typed in Malay, English or Manglish. It checks stock, flags low items and shows revenue and sales charts on a dashboard. Built together with Dhaana, Albert and Vis.',t:['Python','Flask','SQLite','pandas','Chart.js'],u:'https://github.com/faiqhaziem27/Stall-Manager'},
{n:'STUDYIQ',k:'CS50x final project',c:['web','python'],d:'Students enter their test scores and a dashboard graphs their progress over time. Built together with Dhaana, Albert and Vis.',t:['Python','Flask','SQLite','HTML/CSS','Bootstrap'],u:'https://github.com/faiqhaziem27/cs50x-final_project'},
{n:'Contact detail extractor',k:'CS50P final project',c:['python'],d:'A command-line tool that reads a text file, pulls out details like names and emails, and saves them into a new text file.',t:['Python','Regex','CLI'],u:'https://github.com/faiqhaziem27/cs50p-final_project'},
{n:'SCST1133 exercises',k:'Coursework',c:['course'],d:'My exercises for Data Engineering Ecosystem.',t:['GitHub'],u:'https://github.com/faiqhaziem27/scst1133-exercises'},
{n:'Log activity, Section 1 Group 6',k:'Coursework',c:['course'],d:'Our group\'s log of who did what, with sources and prompts, for the industry talk report.',t:['GitHub','Teamwork'],u:'https://github.com/faiqhaziem27/Log-Activity---section-1-group-6'}];
const F=[['all','All'],['python','Python'],['web','Web apps'],['course','Coursework']];
const fl=document.getElementById('filters'),pg=document.getElementById('pg');
fl.innerHTML=F.map(([k,l])=>`<button type="button" data-f="${k}">${l}</button>`).join('');
pg.innerHTML=P.map(p=>`<article class="pc${p.feat?' feat':''}" data-c="${p.c.join(' ')}"><div class="k">${p.k}</div><h3>${p.n}</h3><p>${p.d}</p><div class="tags">${p.t.map(x=>`<span class="chip">${x}</span>`).join('')}</div><a class="go" href="${p.u}">View on GitHub →</a></article>`).join('');
function filt(f){fl.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.f===f);b.setAttribute('aria-pressed',b.dataset.f===f)});
pg.querySelectorAll('.pc').forEach(c=>c.hidden=!(f==='all'||c.dataset.c.split(' ').includes(f)));try{localStorage.setItem('fh-filter',f)}catch(e){}}
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)filt(b.dataset.f)});
let sf='all';try{sf=localStorage.getItem('fh-filter')||'all'}catch(e){}filt(F.some(x=>x[0]===sf)?sf:'all');

const T=[
{n:'Critical',d:'Think carefully before deciding. Don\'t accept information blindly: check whether it is true and backed by good evidence, and look at more than one side.',de:'In data engineering: debugging code and designing a fix based on the real limits of the system, not just a gut feeling.'},
{n:'Creative',d:'Explore many possibilities. Dr Zahari showed three ways: divergent (as many ideas as possible), lateral (come at it from an indirect angle) and parallel (one perspective at a time).',de:'In data engineering: trying a different database schema when the current one can\'t solve the problem.'},
{n:'Mathematical',d:'Process information logically, spot patterns and link how variables relate. Separating what matters from what doesn\'t makes a big problem smaller.',de:'In data engineering: making sense of millions of records a day by finding the general rule behind them.'},
{n:'Scientific',d:'Treat ideas as hypotheses to test, not facts to accept: ask a question, form a hypothesis, collect data, test it, then conclude.',de:'In data engineering: if sales drop on a dashboard, check whether a pipeline failure or missing data caused it before blaming the business.'}];
const tb=document.getElementById('tabs'),tbd=document.getElementById('tbody');
tb.innerHTML=T.map((t,i)=>`<button type="button" role="tab" id="tab${i}" data-i="${i}">${t.n}</button>`).join('');
function tab(i){tb.querySelectorAll('button').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});tbd.innerHTML=`<p>${T[i].d}</p><div class="de">${T[i].de}</div>`}
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(b)tab(+b.dataset.i)});
tb.addEventListener('keydown',e=>{const c=[...tb.children].findIndex(b=>b.classList.contains('on'));let n=c;if(e.key==='ArrowRight')n=(c+1)%4;else if(e.key==='ArrowLeft')n=(c+3)%4;else return;tab(n);tb.children[n].focus()});
tab(0);

const Y=[['Understand','Read the problem and the error. What is actually being asked? What do I know already?'],['Plan','Choose an approach before typing: which steps, which data, which tests.'],['Carry out','Follow the plan step by step and check each step as I go.'],['Look back','Did it work? Why? Write down the mistake so I don\'t repeat it.']];
const po=document.getElementById('polya'),pn=document.getElementById('pnote');
po.innerHTML=Y.map((y,i)=>`<button type="button" data-i="${i}"><b>${i+1}</b>${y[0]}</button>`).join('');
function py(i){po.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',+b.dataset.i===i);b.setAttribute('aria-pressed',+b.dataset.i===i)});pn.textContent=Y[i][1]}
po.addEventListener('click',e=>{const b=e.target.closest('button');if(b)py(+b.dataset.i)});py(0);

const K=[['Languages',['Python','C++','SQL','HTML/CSS','JavaScript']],['Frameworks & libraries',['Flask','Bootstrap','pandas','Chart.js','PDF.js','Tesseract.js']],['Data',['SQLite','Data cleaning','Data engineering lifecycle','Streaming vs batch']],['Ways of working',['Git & GitHub','GitHub Projects','Software testing','Using AI tools responsibly']]];
document.getElementById('sk').innerHTML=K.map(([h,a])=>`<div><h3>${h}</h3><p>${a.map(x=>`<span class="chip">${x}</span>`).join('')}</p></div>`).join('');

document.querySelectorAll('.cp').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.c);b.textContent='Copied'}catch(e){b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy',1600)}));

const links=[...document.querySelectorAll('#nav a')];
const spy=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id));}})},{rootMargin:'-40% 0px -55% 0px'});
['about','education','projects','talk','video','reflection','skills','contact'].forEach(id=>spy.observe(document.getElementById(id)));
const lifts=document.querySelectorAll('.tl article,.ach>div,.pc,.sk>div,.stats div,.panel,.cg>div,.plan div,.role2,.rc,.tcard');
lifts.forEach(el=>{el.classList.add('lift');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--x',(e.clientX-r.left)+'px');el.style.setProperty('--y',(e.clientY-r.top)+'px')})});
const bar=document.getElementById('bar'),top=document.getElementById('top');
function onScroll(){const h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+'%';top.classList.toggle('show',h.scrollTop>600)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const rv=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('section .wrap>h2,section .lead,.tl article,.ach>div,.pc,.panel,.sk>div,.vid,.vinfo,.rc').forEach((el,i)=>{const r=el.getBoundingClientRect();if(r.top>innerHeight){el.classList.add('reveal');el.style.transitionDelay=(i%4)*70+'ms';rv.observe(el)}});
setTimeout(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')),4000);
let si=1;const auto=setInterval(()=>{si=(si+1)%5;pick(si)},4500);
['click','pointerdown'].forEach(ev=>[g,sb].forEach(el=>el.addEventListener(ev,()=>clearInterval(auto),{once:true})));
if(matchMedia('(prefers-reduced-motion:reduce)').matches)clearInterval(auto);

}

const lbox=document.getElementById('lb'),lbi=document.getElementById('lbimg'),lbc=document.getElementById('lbcap');let lbFrom=null;
function lbClose(){lbox.hidden=true;document.body.style.overflow='';if(lbFrom)lbFrom.focus()}
document.querySelectorAll('.thumb').forEach(t=>t.addEventListener('click',()=>{lbFrom=t;lbi.src=t.dataset.src;lbi.alt=t.dataset.cap;lbc.textContent=t.dataset.cap;lbox.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbx').focus()}));
document.getElementById('lbx').addEventListener('click',lbClose);
lbox.addEventListener('click',e=>{if(e.target===lbox)lbClose()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lbox.hidden)lbClose()});

const lbPrev=document.getElementById('lbp'),lbNext=document.getElementById('lbn');
function lbGroup(){return lbFrom&&lbFrom.dataset.g?[...document.querySelectorAll('.thumb[data-g="'+lbFrom.dataset.g+'"]')]:null}
function lbUpd(){const g=lbGroup();lbPrev.hidden=lbNext.hidden=!g}
function lbStep(d){const g=lbGroup();if(!g)return;let i=(g.indexOf(lbFrom)+d+g.length)%g.length;lbFrom=g[i];lbi.src=lbFrom.dataset.src;lbi.alt=lbFrom.dataset.cap;lbc.textContent=lbFrom.dataset.cap}
document.querySelectorAll('.thumb').forEach(t=>t.addEventListener('click',lbUpd));
lbPrev.addEventListener('click',()=>lbStep(-1));lbNext.addEventListener('click',()=>lbStep(1));
addEventListener('keydown',e=>{if(lbox.hidden)return;if(e.key==='ArrowLeft')lbStep(-1);else if(e.key==='ArrowRight')lbStep(1)});
