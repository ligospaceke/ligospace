// js/pages/team.js: directory, person page, founder page, program pages. All data comes from api.
import { h } from '../core/dom.js';
import { Section, Link, Path } from '../components/common.js';
import { PersonCard, Avatar, Socials, safe } from '../components/person.js';
import { PostCard } from '../components/postcard.js';
import { api } from '../data/api.js';
import { ENV } from '../data/env.js';
import { PROGRAMS, RESTRICTED, NOTICES, AVAIL, slug, progName } from '../data/content.js';
const yt=u=>{const m=/(?:youtu\.be\/|v=)([\w-]{11})/.exec(u||'');return m?'https://www.youtube-nocookie.com/embed/'+m[1]:null};
const none=()=>h('p',{},'No one is listed here yet.');
export const PersonView=(s,founder)=>{const root=h('main');
 api.person(s).then(p=>{
  const f=h('form',{onsubmit:e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));api.intro({slug:p.slug,...d}).then(()=>f.replaceChildren(h('div',{class:'note',role:'status'},'Thank you. L.I.G.O. SPACE will pass your request on and follow up with you.'))).catch(x=>alert(x.message))}},
   h('label',{},'Your name',h('input',{name:'name',required:true})),h('label',{},'Your email',h('input',{name:'email',type:'email',required:true})),h('label',{},'What would you like to ask or discuss?',h('textarea',{name:'message',rows:3,required:true})),h('button',{class:'btn',type:'submit'},'Request an introduction'));
  const v=yt(p.video),pb=h('div');api.posts({member:p.slug}).then(l=>{if(l.length)pb.replaceChildren(h('h2',{},'Posts & products'),h('div',{class:'zcards',style:'margin-top:16px'},l.map(x=>PostCard(x,{here:true}))))},()=>{});
  const av=p.photo?h('div',{class:'zimg'},h('img',{src:p.photo,alt:p.name})):h('div',{class:'zimg'},h('div',{class:'zl','aria-hidden':'true'},p.name.split(' ').map(w=>w[0]).slice(0,2).join('')));
  const nm=p.name.split(' '),first=nm.slice(0,-1).join(' '),last=nm.slice(-1)[0],avail=(AVAIL.find(a=>a[0]===p.availability)||[])[1],
   paras=(p.bio||'').split('\n').filter(t=>t.trim()),online=!p.restricted&&Object.values(p.links||{}).some(safe),
   facts=[['Based in',p.location],['Available',avail],['Programs',(p.programs||[]).length?String((p.programs||[]).length):'']].filter(r=>r[1]);
  root.append(h('article',{class:'zpg'},h('div',{class:'zwrap'},
   h('div',{class:'zarch'},av),
   h('div',{class:'zstack'},
    h('div',{class:'zwho'},h('span',{class:'zeye'},founder?'Founder and President':'Talent'+(p.location?' · '+p.location:'')),h('h1',{class:'tsplit'},first?[first+' ',h('em',{},last)]:h('em',{},last)),p.headline&&h('div',{class:'zhead2 zln'},p.headline),
     h('div',{class:'ztags'},avail&&h('span',{class:'open'},'Available: '+avail),(p.skills||[]).map((k,i)=>h('span',{style:'--i:'+(i+1)},k)),(p.programs||[]).map(x=>h('a',{href:'#/program/'+x},progName(x))))),
    paras.length>0&&h('div',{class:'zbio'},paras.map((t,i)=>h('p',{class:'zln'+(i===0?' zlead':''),style:'--i:'+Math.min(i,3)},t))),
    facts.length>1&&h('div',{class:'zfacts'},facts.map(([k,v])=>h('div',{},h('span',{},k),h('b',{},v)))),
    p.restricted?h('p',{class:'note'},'Introductions for this program are arranged by L.I.G.O. SPACE.'):online&&h('div',{},h('h2',{},'Find '+(p.name||'them').split(' ')[0]+' online'),Socials(p.links)),
    p.founder&&p.phone&&h('p',{},'☎ ',h('a',{href:'tel:'+p.phone.replace(/\s/g,'')},p.phone)),
    v&&h('iframe',{src:v,title:'Video',allowfullscreen:true,loading:'lazy',style:'width:100%;aspect-ratio:16/9;border:0'}),
    founder&&h('div',{},h('p',{class:'zq zdraw'},'“Most people are not necessarily lost; many are simply unsynchronized.”'),h('h2',{style:'margin-top:28px'},'Our story'),Path('Vision','Community','L.I.G.O. SPACE','Human development','Synchronized Human System','Partnerships','Digital ecosystem','Future institutions')),
    pb,
    h('div',{class:'card',style:'max-width:600px'},h('h3',{},'Get in touch via L.I.G.O. SPACE'),h('p',{style:'margin-bottom:12px'},'We connect people with members, who are independent providers.'),f),
    h('div',{class:'row'},Link('/team','Back to the team','btn ghost'))))))},
  ()=>root.append(Section(null,h('p',{},'This profile is not available.'),Link('/team','Back to the team','btn'))));return root};
export const Founder=()=>PersonView(ENV.FOUNDER,true);
const directory=()=>{let prog='',all=[];const search=h('input',{type:'search',placeholder:'Search by name, skill or place','aria-label':'Search talent',oninput:()=>show()});const list=h('div',{class:'grid'}),bar=h('div',{class:'tabs'});
 const draw=()=>bar.replaceChildren(h('button',{class:'chip','aria-pressed':String(!prog),onclick:()=>{prog='';draw();load()}},'Everyone'),...PROGRAMS.map(([t])=>h('button',{class:'chip','aria-pressed':String(prog===slug(t)),onclick:()=>{prog=slug(t);draw();load()}},t)));
 const show=()=>{const q=search.value.trim().toLowerCase(),t=all.filter(p=>!q||[p.name,p.headline,p.location,(p.skills||[]).join(' ')].join(' ').toLowerCase().includes(q));list.replaceChildren(...(t.length?t.map(PersonCard):[none()]))};
 const load=()=>api.team(prog).then(t=>{all=t;show()},()=>list.replaceChildren(none()));
 draw();load();
 return h('main',{},Section(null,h('p',{style:'font-size:1.1rem'},'Talent in the L.I.G.O. community. We connect you with them; each member is an independent provider. Open a card for the brief view, then the full page.'),search,bar,list,h('div',{class:'row'},Link('/match','Find opportunities','btn ghost'),Link('/engage/involve','Join the team','btn'))))};
export const Team=([s])=>s?PersonView(s):directory();
export const Program=([s])=>{const pr=PROGRAMS.find(p=>slug(p[0])===s);if(!pr)return h('main',{},Section(null,h('p',{},'Program not found.'),Link('/work','See all programs','btn')));
 const list=h('div',{class:'grid'});api.team(s).then(t=>list.replaceChildren(...(t.length?t.map(PersonCard):[none()])),()=>list.replaceChildren(none()));
 return h('main',{},Section(pr[0],h('p',{style:'font-size:1.1rem'},pr[1]),RESTRICTED.includes(s)&&h('div',{class:'note'},'For this program, introductions are arranged by L.I.G.O. SPACE. Members\u2019 direct contact details are not shown.'),NOTICES[s]&&h('div',{class:'note'},NOTICES[s]),h('h3',{},'Members offering this program'),list,
  h('div',{class:'row'},Link('/engage/involve','Offer this program','btn'),Link('/work','All programs','btn ghost'))))};
