// js/components/funnel.js: join / partner pathway as a short step-by-step wizard (one question per screen), sent with api.saveSubmission.
import { h } from '../core/dom.js';
import { api } from '../data/api.js';
import { base, TA, NEXT } from '../data/config.js';
import { Link } from './common.js';
import { Wizard, Pick } from './wizard.js';

export const FunnelForm=(group,item)=>{const [id,label,blurb,extra]=item;const d={};
 const inp=([n,l,t],req)=>{const el=t===TA?h('textarea',{name:n,rows:4}):h('input',{name:n,type:t,autocomplete:n==='name'?'name':n==='email'?'email':n==='phone'?'tel':'off'});el.addEventListener('input',()=>{d[n]=el.value.trim()});return h('label',{},l+(req?'':' (optional)'),el)};
 const steps=[{label:'About you',title:'Let us know who you are',sub:'We only ask what we need to reach you.',body:h('div',{class:'wz-fields'},inp(base[0],1),inp(base[1],1),inp([base[2][0],'Phone',base[2][2]],0)),ok:()=>!!d.name&&/^\S+@\S+\.\S+$/.test(d.email||'')}];
 extra.forEach(f=>{const [n,l,t]=f;if(Array.isArray(t)){const opts=t.filter(o=>o&&!/^choose|^select/i.test(o));d[n]=d[n]||'';steps.push({label:l,title:l,sub:'Tap the one that fits best.',body:Pick(opts.map(o=>[o,o]),()=>d[n],v=>{d[n]=v}),ok:()=>!!d[n]})}
  else steps.push({label:l,title:l,sub:t===TA?'A few lines is plenty.':'',body:h('div',{class:'wz-fields'},inp([n,l,t],0)),optional:true})});
 const fields=[...base,...extra];
 const wz=Wizard({steps,submitLabel:'Send '+label+' request',review:()=>fields.map(([n,l])=>[l,d[n]]),submit:()=>api.saveSubmission({group,pathway:id,...d}),done:()=>h('div',{style:'display:grid;gap:12px;justify-items:center'},h('h3',{},'Thank you, '+d.name+'.'),h('p',{},'We have received your '+label+' request. Our team will review it and contact you at '+d.email+' about the next step.'),h('p',{class:'wz-hint'},NEXT[1]),Link('/engage/'+group,'Choose another pathway','btn ghost'))});
 return h('div',{},h('h2',{},label),h('p',{class:'lead'},blurb),h('div',{style:'margin-top:32px'},wz),h('h3',{style:'margin-top:48px'},'What happens after you submit'),h('ol',{class:'steps'},NEXT.map(s=>h('li',{},s))))};
