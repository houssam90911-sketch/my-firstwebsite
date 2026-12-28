// Zid m3lomat dyalk hna:
const CONTACT = { Email: "houssam90911@gmail.com", GitHub: "", Instagram: "@hvssm.n8" };
const T = {
ar:{hi:"السلام، أنا",name:"حسام",intro:"طالب، وهدفي نخدم مطوّر.",see:"شوف مشاريعي",talk:"تواصل معايا",about:"شكون أنا",aboutText:"كنقرا وباغي نبني طريقي فالبرمجة. كنتكلم العربية والفرنسية والإنجليزية.",projects:"مشاريعي",g1:"الجاسوس",g1t:"لعبة جماعية بحال المافيا، كتتلعب بتيليفون واحد.",g2:"لعبة الروبوت",g2t:"لعبة تصويب فيها روبوتات.",path:"طريقي",s1:"دابا",s1t:"كنقرا.",s2:"كنبني",s2t:"ألعاب فالويب.",s3:"الهدف",s3t:"نخدم مطوّر.",contactText:"عندك فكرة ولا فرصة؟ كتب ليا.",soon:"قريباً"},
fr:{hi:"Salut, je suis",name:"Houssam",intro:"Étudiant, avec un objectif : travailler comme développeur.",see:"Voir mes projets",talk:"Me contacter",about:"À propos",aboutText:"Je fais mes études et je construis mon chemin dans la programmation. Je parle arabe, français et anglais.",projects:"Mes projets",g1:"L'espion",g1t:"Un jeu de groupe façon Mafia, jouable sur un seul téléphone.",g2:"Jeu de robot",g2t:"Un jeu de tir avec des robots.",path:"Mon parcours",s1:"Aujourd'hui",s1t:"Je fais mes études.",s2:"Je construis",s2t:"Des jeux web.",s3:"Objectif",s3t:"Travailler comme développeur.",contactText:"Une idée ou une opportunité ? Écrivez-moi.",soon:"bientôt"},
en:{hi:"Hi, I'm",name:"Houssam",intro:"A student with one goal: to work as a developer.",see:"See my projects",talk:"Contact me",about:"About me",aboutText:"I'm studying and building my way into programming. I speak Arabic, French and English.",projects:"My projects",g1:"The Spy",g1t:"A Mafia-style group game, played on a single phone.",g2:"Robot game",g2t:"A shooter game with robots.",path:"My path",s1:"Now",s1t:"Studying.",s2:"Building",s2t:"Web games.",s3:"Goal",s3t:"Working as a developer.",contactText:"Have an idea or an opportunity? Write to me.",soon:"coming soon"}};
const POSTERS = { spy: 'spy.jpg', robot: 'robot.jpg' };
const VIDEOS = { spy: "spy.mp4", robot: "robot.mp4" };
document.querySelectorAll('[data-v]').forEach(d=>{
  const src=VIDEOS[d.dataset.v]; if(!src) return;
  const v=document.createElement('video'); v.muted=true; v.autoplay=true; v.loop=true; v.controls=true; v.playsInline=true; v.preload='auto'; v.poster=POSTERS[d.dataset.v]; v.src=src;
  d.textContent=''; d.append(v); v.play().catch(()=>{});
});
function setLang(l){
  const t=T[l], r=document.getElementById('root');
  r.dir=l==='ar'?'rtl':'ltr'; r.lang=l;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  const n=document.querySelector('[data-t="name"]'), parts=l==='ar'?[t.name]:[...t.name];
  n.textContent='';
  parts.forEach((ch,i)=>{const s=document.createElement('span');s.className='ltr';s.textContent=ch;s.style.animationDelay=(i*.12)+'s';n.append(s)});
  const box=document.getElementById('links'); box.textContent='';
  for(const [k,v] of Object.entries(CONTACT)){
    const d=document.createElement('div'), s=document.createElement('span');
    s.className='val'; s.textContent=v||t.soon; d.append(k+': ',s); box.append(d);
  }
  try{localStorage.setItem('lang-v2',l)}catch(e){}
}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
let start='en'; try{const s=localStorage.getItem('lang-v2'); if(T[s]) start=s}catch(e){}
setLang(start);
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('section').forEach(s=>io.observe(s));
}
(()=>{
  const c=document.createElement('canvas'); c.id='bg'; c.setAttribute('aria-hidden','true');
  document.getElementById('root').prepend(c);
  const x=c.getContext('2d'), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w,h,dots=[];
  function size(){
    const r=devicePixelRatio||1; w=innerWidth; h=innerHeight;
    c.width=w*r; c.height=h*r; x.setTransform(r,0,0,r,0,0);
    dots=Array.from({length:Math.min(90,Math.round(w*h/13000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6}));
  }
  function draw(){
    x.clearRect(0,0,w,h);
    x.fillStyle=x.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    dots.forEach((a,i)=>{
      if(!still){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1}
      x.globalAlpha=.5; x.beginPath(); x.arc(a.x,a.y,2.2,0,7); x.fill();
      for(let j=i+1;j<dots.length;j++){
        const b=dots[j], d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){x.globalAlpha=.25*(1-d/130);x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}
      }
    });
    if(!still) requestAnimationFrame(draw);
  }
  addEventListener('resize',()=>{size();if(still)draw()});
  size(); draw();
})();
