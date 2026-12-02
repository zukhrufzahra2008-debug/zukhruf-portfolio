/* Loader */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hide'),900);
});

/* Custom cursor */
const dot=document.querySelector('.cursor-dot'), ring=document.querySelector('.cursor-ring'), glow=document.getElementById('mouse-glow');
window.addEventListener('mousemove',e=>{
  dot.style.left=e.clientX+'px'; dot.style.top=e.clientY+'px';
  ring.style.left=e.clientX+'px'; ring.style.top=e.clientY+'px';
  glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px';
});
document.querySelectorAll('a,button,.card').forEach(el=>{
  el.addEventListener('mouseenter',()=>ring.style.transform='translate(-50%,-50%) scale(1.7)');
  el.addEventListener('mouseleave',()=>ring.style.transform='translate(-50%,-50%) scale(1)');
});

/* Scroll progress */
window.addEventListener('scroll',()=>{
  const h=document.documentElement;
  const pct=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
  document.getElementById('scroll-progress').style.width=pct+'%';
  document.getElementById('toTop').classList.toggle('show', h.scrollTop>500);
});
document.getElementById('toTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* Burger menu */
const burger=document.getElementById('burger'), navList=document.getElementById('navList');
burger.addEventListener('click',()=>navList.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',()=>navList.classList.remove('open')));

/* Typing effect */
const phrases=["Responsive websites that load fast.","Clean code, clear layouts.","Learning by building real projects.","Open to internships & junior roles."];
let pIdx=0,cIdx=0,deleting=false;
const typingEl=document.getElementById('typingLine');
function typeLoop(){
  const current=phrases[pIdx];
  typingEl.textContent = deleting? current.substring(0,cIdx--) : current.substring(0,cIdx++);
  if(!deleting && cIdx===current.length+1){ deleting=true; setTimeout(typeLoop,1400); return; }
  if(deleting && cIdx===0){ deleting=false; pIdx=(pIdx+1)%phrases.length; }
  setTimeout(typeLoop, deleting?35:65);
}
typeLoop();

/* Scroll reveal */
const revealEls=document.querySelectorAll('.reveal');
const io=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); } });
},{threshold:0.15});
revealEls.forEach(el=>io.observe(el));

/* Animated counters */
const counters=document.querySelectorAll('.counter-num');
const cIo=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      const el=en.target, target=+el.dataset.target; let cur=0;
      const step=Math.max(1,Math.ceil(target/60));
      const t=setInterval(()=>{ cur+=step; if(cur>=target){cur=target;clearInterval(t);} el.textContent=cur; },25);
      cIo.unobserve(el);
    }
  });
},{threshold:0.5});
counters.forEach(c=>cIo.observe(c));

/* Animated skill bars */
const bars=document.querySelectorAll('.skill-fill');
const bIo=new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){ en.target.style.width=en.target.dataset.width+'%'; bIo.unobserve(en.target); }
  });
},{threshold:0.4});
bars.forEach(b=>bIo.observe(b));

/* Particle background in hero (lightweight canvas-free SVG dots) */
const svgNS="http://www.w3.org/2000/svg";
const psvg=document.getElementById('particles-svg');
const particleCount = window.innerWidth<700? 26 : 55;
let particles=[];
function sizeSvg(){ psvg.setAttribute('viewBox',`0 0 ${window.innerWidth} ${window.innerHeight}`); }
sizeSvg();
window.addEventListener('resize',sizeSvg);
for(let i=0;i<particleCount;i++){
  const c=document.createElementNS(svgNS,'circle');
  const r=Math.random()*1.8+0.6;
  const x=Math.random()*window.innerWidth, y=Math.random()*window.innerHeight;
  c.setAttribute('r',r); c.setAttribute('cx',x); c.setAttribute('cy',y);
  c.setAttribute('fill','#38bdf8'); c.setAttribute('opacity',(Math.random()*0.4+0.15).toFixed(2));
  psvg.appendChild(c);
  particles.push({el:c,x,y,vx:(Math.random()-0.5)*0.25,vy:(Math.random()-0.5)*0.25});
}
function animateParticles(){
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>window.innerWidth) p.vx*=-1;
    if(p.y<0||p.y>window.innerHeight) p.vy*=-1;
    p.el.setAttribute('cx',p.x); p.el.setAttribute('cy',p.y);
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* Animated code window */
(function(){
  const el=document.getElementById('codeBody'); if(!el) return;
  const code=`const developer = {
  name: "Zukhruf Zahra",
  role: "Frontend Developer",
  skills: ["HTML", "CSS", "JavaScript"],
  learning: ["React", "Python"],
  openToWork: true
};

function build(idea) {
  return idea + " → live site";
}

build("your next project");`;
  const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  function hl(t){
    return esc(t)
      .replace(/("[^"\n]*")/g,'<span class="s">$1</span>')
      .replace(/\b(const|function|return)\b/g,'<span class="k">$1</span>')
      .replace(/\b(true)\b/g,'<span class="b">$1</span>')
      .replace(/^(\s+)(\w+):/gm,'$1<span class="p">$2</span>:')
      .replace(/(<span class="k">function<\/span> )(\w+)/,'$1<span class="f">$2</span>')
      .replace(/^(build)\(/gm,'<span class="f">$1</span>(');
  }
  let i=0;
  function tick(){
    el.innerHTML=hl(code.slice(0,i))+'<span class="caret"></span>';
    if(i<code.length){ i++; setTimeout(tick,code[i-1]==='\n'?180:32); }
    else { setTimeout(()=>{ i=0; tick(); },3200); }
  }
  const obs=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ obs.disconnect(); tick(); } },{threshold:0.3});
  obs.observe(el);
})();
