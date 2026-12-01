// js/pages/home.js
import { h } from '../core/dom.js';
import { Section, Link, Head } from '../components/common.js';
import { PostCard } from '../components/postcard.js';
import { today } from '../core/date.js';
import { Hero } from '../components/hero.js';
import { Tiles } from '../components/tiles.js';
import { MatchBar } from '../components/matchbar.js';
import { HowItWorks } from '../components/manifesto.js';
import { PersonCard } from '../components/person.js';
import { api } from '../data/api.js';
import { INDICATORS, SHS } from '../data/config.js';
import { slug, HOW, PROMISE, PROGRAMS } from '../data/content.js';
const acti=([t,d],i)=>h('a',{class:'acti g'+(i%8+1),href:'#/program/'+slug(t)},h('div',{class:'cap2'},h('h3',{},t),h('p',{},d)),h('span',{class:'go','aria-hidden':'true'},'\u2192'));
const bar=m=>{const p=v=>m.target?Math.min(100,v/m.target*100):0;return h('div',{},h('div',{class:'bt'},m.l,h('span',{},m.target?m.achieved+' / '+m.target:'Target to be set')),h('div',{class:'bar'},h('i',{style:'width:'+p(m.achieved)+'%'}),h('u',{style:'width:'+p(m.verified)+'%'})))};
const chips=a=>a.map(([t,p])=>h('a',{class:'chip',href:'#'+p},t));
export const Home=()=>{const impactBox=h('div'),oppBox=h('div',{class:'grid swipe',style:'margin-top:20px'},h('div',{class:'card empty'},h('h3',{},'Opportunities are coming'),h('p',{},'Verified jobs, training, scholarships and more will appear here.'))),talBox=h('div',{class:'grid swipe',style:'margin-top:20px'},h('div',{class:'card empty'},h('h3',{},'Talent is being added'),h('p',{},'Members appear here once the team has verified their profiles.')));
 api.posts({type:'opportunity'}).then(l=>{const t=today(),o=l.filter(x=>!x.date||x.date>=t).slice(0,3);if(o.length)oppBox.replaceChildren(...o.map(x=>PostCard(x)))},()=>{});api.team().then(l=>{if(l.length)talBox.replaceChildren(...l.slice(0,6).map(PersonCard))},()=>{});const launch=h('div',{class:'card'},h('h3',{},'Official launch: 5 December 2026'),h('p',{},'Community, leadership, academia, partners and young people. Details and registration will be posted on the Events page.'),h('div',{class:'row'},Link('/events','Event details','btn sm')));
 const evBox=h('div',{class:'grid swipe',style:'margin-top:20px'},launch,h('div',{class:'photo'},'Stories coming soon'));
 api.posts({type:'event,story'}).then(l=>{const t=today(),ev=l.filter(p=>p.type==='event'&&p.date>=t).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0).slice(0,2),st=l.filter(p=>p.type==='story').slice(0,2),cards=[...ev,...st].map(p=>PostCard(p));if(cards.length)evBox.replaceChildren(launch,...cards)},()=>{});api.impact().then(d=>impactBox.replaceChildren(...['reached','youth','partners'].map(k=>d.find(m=>m.k===k)).filter(Boolean).map(bar)),()=>{});
 const path=h('div',{class:'path6'},h('div',{class:'pl'}),HOW.map(([t,d],i)=>h('div',{class:'pstep',style:'--i:'+i},h('i'),h('h4',{},t),h('p',{},d))));
 return h('main',{},Hero(),Tiles(),
 h('section',{class:'mband'},h('div',{class:'wrap'},h('p',{class:'q'},'Humanity first. Every life matters. ',h('em',{},'What crowns us: love.')),h('p',{},'Most people are not lost. They are simply not yet connected to a door that fits them.'))),
 h('section',{},h('div',{class:'wrap'},Head('How it works','Six steps from "I wish" to "I did"'),h('p',{class:'lead'},PROMISE),path)),
 h('section',{class:'alt'},h('div',{class:'wrap'},Head('Open now','Doors that are open this week'),MatchBar(),h('h3',{style:'margin-top:40px'},'Opportunities'),oppBox,h('div',{class:'row'},Link('/opportunities','All opportunities','btn'),Link('/match','Match me','btn ghost')),h('h3',{style:'margin-top:48px'},'Talent'),talBox,h('div',{class:'row'},Link('/team','Meet all talent','btn'),Link('/engage/involve','Join as talent','btn ghost')))),
 h('section',{},h('div',{class:'wrap'},Head('What we do','Programs that connect people with opportunity'),h('div',{class:'mosaic'},PROGRAMS.map(([t,d],i)=>h('a',{class:'prog2',href:'#/program/'+slug(t)},h('img',{src:'assets/w'+(i%8+1)+'.jpg',alt:'',loading:'lazy'}),h('div',{},h('h3',{},t),h('p',{},d))))))),
 h('section',{class:'alt'},h('div',{class:'wrap fnd'},
  h('div',{class:'arch2'},h('div',{},h('img',{src:'assets/about1.jpg',alt:'',loading:'lazy'}))),
  h('div',{},h('span',{class:'tag tx'},'Why we exist'),h('p',{class:'q'},'Talent is everywhere. Doors are not.'),h('p',{},'People often have potential without enough access to structure, knowledge, support or pathways. We bring together people, communities, educators, professionals, institutions and technology to restore them.'),
   h('div',{class:'row'},Link('/about','Our story','btn'),Link('/shs','Our framework','btn ghost'))))),
 h('section',{class:'dark'},h('div',{class:'wrap'},Head('Measuring what we build','Impact you can verify'),h('p',{class:'lead'},'Figures are targets until activities are documented and verified. We never invent numbers.'),impactBox,h('div',{class:'row'},Link('/impact','Impact dashboard','btn ghost')))),
 h('section',{class:'joinband'},h('div',{class:'jbg'},h('img',{src:'assets/cta.jpg',alt:'',loading:'lazy'})),h('div',{class:'wrap'},h('h2',{class:'tsplit'},'Walk in. Or hold the door open for someone.'),h('p',{},'Join as talent, partner with us, or share an opportunity from your own door.'),h('div',{class:'row'},Link('/engage/involve','Get involved','btn'),Link('/engage/partner','Partner with us','btn ghost')))),
 h('section',{},h('div',{class:'wrap'},Head('Events & stories','Latest from the L.I.G.O. community'),evBox,h('div',{class:'row'},Link('/events','All events','btn ghost'),Link('/stories','All stories','btn ghost')))),
 h('section',{class:'closing'},h('div',{class:'wrap'},h('p',{},'There is a door with your name on it.'),Link('/match','Find my door','btn'))));};
