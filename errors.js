/* =========================================================
   Infineural — Custom Error Pages · Shared JS
   Host this file on GitHub and reference via raw URL
   ========================================================= */

// Neural network particle canvas (used by 404)
function initNeural(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes;
  function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  function init() {
    nodes = Array.from({length:60}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx: (Math.random()-.5)*.4, vy: (Math.random()-.5)*.4,
      r: Math.random()*2+1, p: Math.random()*Math.PI*2
    }));
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    for (let i=0;i<nodes.length;i++) {
      for (let j=i+1;j<nodes.length;j++) {
        const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<130){
          const a=(1-d/130)*.22;
          ctx.beginPath(); ctx.strokeStyle=`rgba(108,99,255,${a})`; ctx.lineWidth=.7;
          ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.stroke();
        }
      }
      nodes[i].p+=.02;
      const g=ctx.createRadialGradient(nodes[i].x,nodes[i].y,0,nodes[i].x,nodes[i].y,nodes[i].r*4);
      g.addColorStop(0,`rgba(100,120,255,${.6*(Math.sin(nodes[i].p)*.3+.7)})`);
      g.addColorStop(1,'transparent');
      ctx.beginPath(); ctx.fillStyle=g; ctx.arc(nodes[i].x,nodes[i].y,nodes[i].r*4,0,Math.PI*2); ctx.fill();
      nodes[i].x+=nodes[i].vx; nodes[i].y+=nodes[i].vy;
      if(nodes[i].x<-10) nodes[i].x=W+10; if(nodes[i].x>W+10) nodes[i].x=-10;
      if(nodes[i].y<-10) nodes[i].y=H+10; if(nodes[i].y>H+10) nodes[i].y=-10;
    }
    requestAnimationFrame(draw);
  }
  resize(); init(); draw();
  addEventListener('resize',()=>{resize();init();});
}

// Matrix digital rain (used by 401)
function initMatrix(canvasId, color='#10b981') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const fs = 13;
  const chars = 'INFINEURAL01アイウエオカキ0129ABCDEF'.split('');
  let drops;
  function resize() {
    canvas.width=innerWidth; canvas.height=innerHeight;
    drops = new Array(Math.floor(innerWidth/fs)).fill(1);
  }
  function draw() {
    ctx.fillStyle='rgba(2,5,8,.07)'; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.font=`${fs}px monospace`;
    drops.forEach((y,i)=>{
      const c=chars[Math.floor(Math.random()*chars.length)];
      ctx.fillStyle=Math.random()>.95?'#fff':color;
      ctx.fillText(c,i*fs,y*fs);
      if(y*fs>canvas.height&&Math.random()>.975) drops[i]=0;
      drops[i]++;
    });
  }
  resize(); setInterval(draw,50);
  addEventListener('resize',resize);
}

// Glitch animation toggle (used by 500)
function initGlitch(el) {
  if(!el) return;
  setInterval(()=>{
    el.style.transform=`translate(${(Math.random()-.5)*6}px,${(Math.random()-.5)*3}px)`;
    setTimeout(()=>el.style.transform='',120);
  },2800);
}

// Reduced motion check
if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
  document.querySelectorAll('canvas').forEach(c=>c.style.display='none');
  document.querySelectorAll('[style*="animation"]').forEach(e=>e.style.animation='none');
}
