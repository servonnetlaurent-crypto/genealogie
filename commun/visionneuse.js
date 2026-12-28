{
// Visionneuse : les informations de chaque acte sont lues dans la page.
const liens=[...document.querySelectorAll('.vue')];
const VUES=liens.map(a=>({src:a.href,dim:a.dataset.dim.split(',').map(Number),zone:a.dataset.zone.split(',').map(Number),titre:a.dataset.titre,cote:a.dataset.cote||'',url:a.dataset.url||''}));
const $=i=>document.getElementById(i),dlg=$('acte'),zone=$('zone'),img=$('grand'),pts=new Map();
let n=0,x=0,y=0,s=1,cadre=null,bouge=0,tap=0;
const D=()=>VUES[n].dim,mini=()=>Math.min(zone.clientWidth/D()[0],zone.clientHeight/D()[1]);
const pose=()=>{const [w,h]=D(),W=zone.clientWidth,H=zone.clientHeight;s=Math.min(Math.max(s,mini()),4);
 x=w*s<=W?(W-w*s)/2:Math.min(0,Math.max(W-w*s,x));y=h*s<=H?(H-h*s)/2:Math.min(0,Math.max(H-h*s,y));
 img.style.transform=`translate(${x}px,${y}px) scale(${s})`;$('entier').textContent=s<=mini()*1.01?'Lire l’acte':'Page entière'};
const viser=r=>{cadre=r;const [w,h]=D(),W=zone.clientWidth,H=zone.clientHeight,a=(r[2]-r[0])*w,b=(r[3]-r[1])*h;
 s=r[2]-r[0]===1&&r[3]-r[1]===1?mini():W/a;x=(W-a*s)/2-r[0]*w*s;y=(b*s>H?0:(H-b*s)/2)-r[1]*h*s;pose()};
const lire=()=>{const [w,h]=D(),z=VUES[n].zone;if(z[2]-z[0]===1){s=zone.clientWidth/w;if(s<=mini()*1.01)s=mini()*2;x=0;y=0;cadre=null;pose()}else viser(z)};
const zoom=(k,a=zone.clientWidth/2,b=zone.clientHeight/2)=>{const t=Math.min(Math.max(s*k,mini()),4);x=a-(a-x)*t/s;y=b-(b-y)*t/s;s=t;cadre=null;pose()};
const montrer=i=>{n=i;const v=VUES[i],[w,h]=v.dim;$('titre').textContent=v.titre;const c=$('cote');c.textContent='';
 if(v.url){const a=document.createElement('a');a.href=v.url;a.target='_blank';a.rel='noopener';a.textContent=v.cote;c.append(a)}else c.textContent=v.cote;
 img.removeAttribute('src');img.width=w;img.height=h;img.alt=v.titre;img.src=v.src;$('avant').disabled=!i;$('apres').disabled=i===VUES.length-1;viser(v.zone)};
document.addEventListener('click',e=>{const a=e.target.closest('.vue');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();dlg.showModal();document.documentElement.style.overflow='hidden';montrer(liens.indexOf(a))});
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';pts.clear();const a=liens[n];a.focus({preventScroll:true});a.scrollIntoView({block:'nearest',behavior:'instant'})});
$('fermer').onclick=()=>dlg.close();$('avant').onclick=()=>n&&montrer(n-1);$('apres').onclick=()=>n<VUES.length-1&&montrer(n+1);
$('plus').onclick=()=>zoom(1.5);$('moins').onclick=()=>zoom(1/1.5);$('entier').onclick=()=>s<=mini()*1.01?lire():viser([0,0,1,1]);
dlg.addEventListener('keydown',e=>{const k={ArrowLeft:'avant',ArrowRight:'apres','+':'plus','-':'moins'}[e.key];if(k){e.preventDefault();$(k).click()}});
const loc=e=>{const r=zone.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
zone.addEventListener('pointerdown',e=>{zone.setPointerCapture(e.pointerId);if(!pts.size)bouge=0;pts.set(e.pointerId,loc(e))});
zone.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),q=loc(e),o=[...pts].find(([i])=>i!==e.pointerId)?.[1];bouge+=Math.hypot(q[0]-p[0],q[1]-p[1]);pts.set(e.pointerId,q);cadre=null;
 if(o){const a=Math.hypot(p[0]-o[0],p[1]-o[1])||1,b=Math.hypot(q[0]-o[0],q[1]-o[1]);x+=(q[0]-p[0])/2;y+=(q[1]-p[1])/2;zoom(b/a,(q[0]+o[0])/2,(q[1]+o[1])/2)}else{x+=q[0]-p[0];y+=q[1]-p[1];pose()}});
const fin=e=>{if(!pts.delete(e.pointerId)||pts.size||e.type!=='pointerup')return;if(bouge>9){tap=0;return}const t=Date.now();if(t-tap<350){tap=0;const p=loc(e);s>mini()*1.6?viser([0,0,1,1]):zoom(2.5,...p)}else tap=t};
zone.addEventListener('pointerup',fin);zone.addEventListener('pointercancel',fin);
zone.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),...loc(e))},{passive:false});
const taille=new ResizeObserver(()=>{if(dlg.open)cadre?viser(cadre):pose()});taille.observe(zone);
const enTete=new IntersectionObserver(([e])=>document.querySelector('.haut').classList.toggle('on',!e.isIntersecting));enTete.observe(document.querySelector('section>header'));
}
