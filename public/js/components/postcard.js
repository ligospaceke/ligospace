// js/components/postcard.js: one post / product / story / event card. The card shows an excerpt and a "Read more" link to the full page (#/post/ID).
import { h } from '../core/dom.js';
import { Avatar, safe } from './person.js';
import { parts, daysUntil } from '../core/date.js';
import { kindName } from '../data/content.js';
export const KIND={post:'Post',product:'Product',story:'Story',event:'Event',opportunity:'Opportunity'};
export const PostCard=(p,o={})=>{const a=p.author,text=p.body||'',ex=!o.full&&text.length>170?text.slice(0,170).trim()+'\u2026':text,dt=p.type==='event'?parts(p.date):null,dl=p.type==='opportunity'&&p.date?parts(p.date):null,href=p.id?'#/post/'+p.id:null,who=a&&!o.here;
 const dd=p.type==='opportunity'&&!p.image?daysUntil(p.date):null;
 return h('article',{class:'pcard2'+(o.past?' past':'')+(o.feat?' feat':'')},
  h('div',{class:'pmedia'},p.image?h('img',{class:'pimg',src:p.image,alt:'',loading:'lazy'}):dd!=null&&dd>=0?h('div',{class:'pimg ph big0'},String(dd),h('small',{},dd===1?'day left':'days left')):h('div',{class:'pimg ph','aria-hidden':'true'},(p.title||'L')[0].toUpperCase()),h('span',{class:'ptag'},KIND[p.type]||'Post'),dt&&h('div',{class:'pdate'},h('b',{},String(dt.d)),h('span',{},dt.mon))),
  h('div',{class:'pbody'},h('h3',{},href?h('a',{href},p.title):(p.title||'Your title')),
   (p.type==='event'||p.type==='opportunity')&&p.place&&h('div',{class:'pwhere'},'\u2316 '+p.place),p.type==='opportunity'&&h('div',{class:'pwhere'},[p.kind&&kindName(p.kind),dl&&'Apply by '+dl.d+' '+dl.mon].filter(Boolean).join(' \u00B7 ')),
   p.type==='product'&&p.price&&h('div',{class:'pprice'},p.price),
   h('p',{class:o.full?'full':''},ex||'Your text will appear here.'),
   who&&h('a',{class:'pauth',href:a.slug?'#/team/'+a.slug:'#/about'},Avatar({name:a.name,photo:a.photo}),h('span',{},a.name)),
   (href||safe(p.link)||who)&&h('div',{class:'prow'},href&&h('a',{class:'more',href},'Read more \u2192'),safe(p.link)&&h('a',{class:'btn sm ghost',href:p.link,target:'_blank',rel:'noopener noreferrer nofollow ugc'},(p.type==='event'?'Register':p.type==='opportunity'?'Apply':'Visit link')+' \u2197'),who&&h('a',{class:'btn sm',href:a.slug?'#/team/'+a.slug:'#/contact'},'Enquire'))))};
