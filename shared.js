/* shared.js — Kepic International */

// ── CURSOR (desktop only) ──
(function(){
  const cursor=document.getElementById('cursor');
  const ring=document.getElementById('cursor-ring');
  if(!cursor||!ring||window.matchMedia('(pointer:coarse)').matches)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    cursor.style.left=mx+'px';cursor.style.top=my+'px';
  });
  (function animR(){
    rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;
    ring.style.left=rx+'px';ring.style.top=ry+'px';
    requestAnimationFrame(animR);
  })();
  document.querySelectorAll('button,a,.svc-card,.aud-card,.step-card,.carousel-btn').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cursor.style.width='20px';cursor.style.height='20px';ring.style.width='56px';ring.style.height='56px';ring.style.opacity='0.3';});
    el.addEventListener('mouseleave',()=>{cursor.style.width='12px';cursor.style.height='12px';ring.style.width='36px';ring.style.height='36px';ring.style.opacity='0.6';});
  });
})();

// ── NAVBAR SCROLL ──
window.addEventListener('scroll',()=>{
  const nb=document.getElementById('navbar');
  if(nb)nb.classList.toggle('scrolled',window.scrollY>60);
});

// ── MOBILE HAMBURGER ──
(function(){
  const btn=document.getElementById('hamburger');
  const drawer=document.getElementById('mobile-drawer');
  if(!btn||!drawer)return;
  btn.addEventListener('click',()=>{
    btn.classList.toggle('open');
    drawer.classList.toggle('open');
    document.body.style.overflow=drawer.classList.contains('open')?'hidden':'';
  });
  drawer.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click',()=>{
      btn.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow='';
    });
  });
})();

// ── SCROLL REVEAL ──
const revealObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

// ── COUNT UP ──
const countObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target;
    const target=+el.dataset.target;
    let n=0;const step=target/60;
    const t=setInterval(()=>{
      n+=step;
      if(n>=target){n=target;clearInterval(t);}
      el.textContent=Math.floor(n)+'+';
    },16);
    countObs.unobserve(el);
  });
},{threshold:0.5});
document.querySelectorAll('.stat-num[data-target]').forEach(el=>countObs.observe(el));

// ── CAROUSELS ──
document.querySelectorAll('.carousel-wrap').forEach(wrap=>{
  const inner=wrap.querySelector('.carousel-inner');
  const slides=wrap.querySelectorAll('.carousel-slide');
  const dots=wrap.querySelectorAll('.carousel-dot');
  const prev=wrap.querySelector('.carousel-btn.prev');
  const next=wrap.querySelector('.carousel-btn.next');
  if(!inner||!slides.length)return;
  let cur=0,timer;
  function goTo(n){
    cur=(n+slides.length)%slides.length;
    inner.style.transform=`translateX(-${cur*100}%)`;
    dots.forEach((d,i)=>d.classList.toggle('active',i===cur));
  }
  function autoStart(){timer=setInterval(()=>goTo(cur+1),5000);}
  function autoStop(){clearInterval(timer);}
  if(prev)prev.addEventListener('click',()=>{autoStop();goTo(cur-1);autoStart();});
  if(next)next.addEventListener('click',()=>{autoStop();goTo(cur+1);autoStart();});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{autoStop();goTo(i);autoStart();}));
  // Touch swipe
  let tx=0;
  inner.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
  inner.addEventListener('touchend',e=>{
    const diff=tx-e.changedTouches[0].clientX;
    if(Math.abs(diff)>40){autoStop();goTo(cur+(diff>0?1:-1));autoStart();}
  },{passive:true});
  goTo(0);autoStart();
});

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const a=q.nextElementSibling;
    const open=a.classList.contains('open');
    document.querySelectorAll('.faq-a.open').forEach(x=>x.classList.remove('open'));
    document.querySelectorAll('.faq-q.open').forEach(x=>x.classList.remove('open'));
    if(!open){a.classList.add('open');q.classList.add('open');}
  });
});

// ── HERO PARTICLES + GLOBE ──
(function(){
  const canvas=document.getElementById('hero-canvas');
  const globe=document.querySelector('.globe-wrap');
  if(!canvas && !globe) return;
  const ctx=canvas ? canvas.getContext('2d') : null;
  const particles=[];

  function resize(){
    if(!canvas) return;
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
  }

  function initParticles(){
    if(!canvas || !ctx) return;
    particles.length=0;
    for(let i=0;i<100;i++){
      particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*1.8+0.4,
        vx:(Math.random()-0.5)*0.35,
        vy:(Math.random()-0.5)*0.35,
        a:Math.random()*0.45+0.25
      });
    }
  }

  window.addEventListener('resize',resize);
  resize();
  initParticles();

  window.addEventListener('scroll',()=>{
    const scrollY=window.scrollY;
    if(globe){
      globe.style.top = `calc(50% + ${scrollY * 0.12}px)`;
    }
    if(canvas){
      canvas.style.transform = `translateY(${scrollY * 0.015}px)`;
    }
  });

  function drawParticles(){
    if(!canvas || !ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
      p.x += p.vx;
      p.y += p.vy;
      if(p.x < 0) p.x = canvas.width;
      if(p.x > canvas.width) p.x = 0;
      if(p.y < 0) p.y = canvas.height;
      if(p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.shadowColor='rgba(182,133,27,0.2)';
      ctx.shadowBlur=8;
      ctx.fillStyle=`rgba(182,133,27,${p.a})`;
      ctx.fill();
      ctx.shadowBlur=0;

      for(let j=i+1;j<particles.length;j++){
        const dx=particles[j].x-p.x;
        const dy=particles[j].y-p.y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist < 100){
          ctx.beginPath();
          ctx.moveTo(p.x,p.y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle=`rgba(182,133,27,${0.08*(1-dist/100)})`;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(drawParticles);
  }

  drawParticles();
})();
