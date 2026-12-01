// js/core/reveal.js: slow reveals as things scroll into view. Hidden starting states only exist under html.anim, which is set here,
// and content added later (posts load after the page) is picked up by a MutationObserver. If anything fails, everything stays visible.
import { split } from './split.js';
const LEGACY='main section .wrap > *, main .card, main .pcard2, main .pc, main .acti, .how li, .jstep, .pstep, .prog2, .arch2, .zmore .zmini, .zglance, .zfacts, .zmain section';
const NEW='.tsplit,.tag.tx,.zln,.ztags,.zsteps,.zmeter,.zdraw,.zimg,.path6,[data-n]';
let io=null,mo=null;
const count=el=>{if(el.dataset.done)return;el.dataset.done=1;const to=+el.dataset.n;if(!el.dataset.n)return;let t0=null;const step=t=>{if(t0==null)t0=t;const p=Math.min(1,(t-t0)/1800);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const show=el=>{el.classList.add('in');if(el.classList.contains('path6'))el.classList.add('run');if(el.dataset&&el.dataset.n)count(el);el.querySelectorAll&&el.querySelectorAll('[data-n]').forEach(count)};
const scan=root=>{const fresh=[];
 root.querySelectorAll(NEW).forEach(e=>{if(e._ro)return;e._ro=1;if(e.classList.contains('tsplit'))split(e);fresh.push(e)});
 root.querySelectorAll(LEGACY).forEach(e=>{if(e._ro||e.closest('.car,.tiles,.hero2,.tsplit'))return;e._ro=1;e.classList.add('rv');e.style.setProperty('--d',(fresh.length%4)*90+'ms');fresh.push(e)});
 fresh.forEach(e=>io.observe(e));
 setTimeout(()=>fresh.forEach(show),7000)};
export const reveal=root=>{try{
 if(mo){mo.disconnect();mo=null}
 const still=!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(still){root.querySelectorAll('[data-n]').forEach(e=>{e.textContent=e.dataset.n});return}
 document.documentElement.classList.add('anim');
 if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -6% 0px'});
 scan(root);
 let q=0;mo=new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;scan(root)})});mo.observe(root,{childList:true,subtree:true})
}catch(e){document.documentElement.classList.remove('anim')}};
