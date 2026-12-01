// js/components/wizard.js: one question per screen, progress bar, Back/Next, a review step, then a success screen.
// steps: [{label,title,sub,body:Node,ok?:()=>bool,optional?:bool}]  review: ()=>[[label,value]]  submit: async()=>void  done: ()=>Node
import { h } from '../core/dom.js';
const tick=()=>{const d=document.createElement('div');d.innerHTML='<svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="36"/><path d="M26 43l11 11 21-24"/></svg>';return d.firstChild};
export const Wizard=({steps,review,reviewNode,submit,submitLabel='Send',done})=>{
 let i=0,busy=false;const root=h('div',{class:'wz'}),top=h('div',{class:'wz-top'}),track=h('div',{class:'wz-track'},h('i')),body=h('div',{class:'wz-body'}),err=h('p',{class:'wz-err',role:'alert'}),back=h('button',{type:'button',class:'btn ghost',onclick:()=>go(i-1)},'Back'),skip=h('button',{type:'button',class:'btn ghost',onclick:()=>go(i+1)},'Skip'),next=h('button',{type:'button',class:'btn',onclick:()=>advance()},'Next'),nav=h('div',{class:'wz-nav'},back,h('span',{style:'flex:1'}),skip,next);
 const total=steps.length+1,ok=()=>i>=steps.length?true:(steps[i].ok?steps[i].ok():true);
 const refresh=()=>{if(busy)return;const last=i===steps.length,s=steps[i];next.disabled=!ok();next.textContent=last?submitLabel:'Next';back.hidden=i===0;skip.hidden=last||!(s&&s.optional)||!!s.ok};
 const draw=()=>{const last=i===steps.length,s=steps[i];track.firstChild.style.width=((i+1)/total*100)+'%';
  top.replaceChildren(h('div',{class:'wz-meta'},h('span',{},'Step ',h('b',{},i+1),' of '+total),h('span',{},last?'Check and send':s.label)),track);
  const rows=last?review():null;
  body.replaceChildren(last?h('div',{},h('h2',{},'Check, then send'),h('p',{class:'sub'},'Everything below is what we will receive. Use Back to change anything.'),h('div',{class:'wz-sum'},rows.map(([l,v])=>h('div',{},h('span',{},l),h('b',{},v||'Not given')))),reviewNode&&reviewNode()):h('div',{},h('h2',{},s.title),s.sub&&h('p',{class:'sub'},s.sub),s.body));
  body.classList.remove('run');void body.offsetWidth;body.classList.add('run');err.textContent='';refresh()};
 const go=n=>{if(busy||n<0||n>steps.length)return;i=n;draw();const f=body.querySelector('input,textarea,select');if(f&&matchMedia('(min-width:700px)').matches)f.focus({preventScroll:true});root.scrollIntoView({block:'nearest',behavior:'smooth'})};
 const advance=async()=>{if(!ok())return;if(i<steps.length)return go(i+1);busy=true;next.disabled=true;back.disabled=true;next.textContent='Sending…';err.textContent='';
  try{await submit();root.replaceChildren(h('div',{class:'wz-ok'},tick(),done()));root.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){busy=false;back.disabled=false;err.textContent=e.message||'Could not send. Please try again.';refresh()}};
 root.append(top,body,err,nav);
 root.addEventListener('input',()=>refresh());root.addEventListener('change',()=>refresh());root.addEventListener('click',()=>setTimeout(refresh,0));
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='file'){e.preventDefault();advance()}});
 root.refresh=refresh;draw();return root};
// Option cards: pick one value. get/set keep the value in the caller's state.
export const Pick=(opts,get,set)=>{const w=h('div',{class:'wz-pick',role:'group'}),paint=()=>[...w.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===get())));
 opts.forEach(([v,t,d])=>w.append(h('button',{type:'button',class:'wz-opt','data-v':v,onclick:()=>{set(v);paint()}},h('b',{},t),d&&h('span',{},d))));paint();return w};
