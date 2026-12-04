(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bar=$('.progress');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform='scaleX('+h.scrollTop/((h.scrollHeight-h.clientHeight)||1)+')'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 if(e.target.dataset.count){const n=+e.target.dataset.count,t=e.target.dataset.suf||'';let s=null;const f=ts=>{s=s||ts;const p=Math.min((ts-s)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)))+t;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}),{threshold:.2});
$$('.rv,[data-count]').forEach(el=>io.observe(el));
$$('.rv').forEach((el,i)=>el.style.setProperty('--d',(i%4)*.08+'s'));
if(rm)return;
$$('[data-tilt]').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',(x-.5)*12+'deg');c.style.setProperty('--rx',(.5-y)*12+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
const sc=$('.scene'),gl=$('.glow');
let mx=innerWidth/2,my=innerHeight/2;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(gl){gl.style.left=mx+'px';gl.style.top=my+'px'}
 if(sc){sc.style.setProperty('--sy',((mx/innerWidth)-.5)*50+'deg');sc.style.setProperty('--sx',(.5-(my/innerHeight))*30+'deg')}});
const cv=$('#fx');if(cv){const c=cv.getContext('2d');let W,H;const P=[];
 const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
 const N=Math.min(70,Math.floor(innerWidth/18));
 for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.6});
 (function t(){c.clearRect(0,0,W,H);
  for(const p of P){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<140){p.x+=dx/d*.8;p.y+=dy/d*.8}
   p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
   c.fillStyle='rgba(179,136,255,.7)';c.beginPath();c.arc(p.x,p.y,p.r,0,6.3);c.fill()}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<120){c.strokeStyle='rgba(179,136,255,'+(.16*(1-d/120))+')';c.beginPath();c.moveTo(P[i].x,P[i].y);c.lineTo(P[j].x,P[j].y);c.stroke()}}
  requestAnimationFrame(t)})()}
const tl=$$('.toc a');if(tl.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tl.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-30% 0px -60% 0px'});$$('.blk[id]').forEach(b=>so.observe(b))}
})();
