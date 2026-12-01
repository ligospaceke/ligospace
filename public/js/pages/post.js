// js/pages/post.js: the full page for one post, product, story or event (shareable link: #/post/ID).
// Stories, posts and products read as an article; opportunities and events get a "glance" card with days left and a clear action.
import { h } from '../core/dom.js';
import { Section, Link } from '../components/common.js';
import { Avatar, safe } from '../components/person.js';
import { KIND } from '../components/postcard.js';
import { api } from '../data/api.js';
import { fmt, daysUntil } from '../core/date.js';
import { PREPARE, kindName } from '../data/content.js';
const BACK={story:['/stories','All stories'],event:['/events','All events'],opportunity:['/opportunities','All opportunities'],post:['/showcase','Back to the showcase'],product:['/showcase','Back to the showcase']};
const img=(src,txt)=>h('div',{class:'zimg'},src?h('img',{src,alt:'',loading:'lazy'}):h('div',{class:'zl','aria-hidden':'true'},(txt||'L')[0].toUpperCase()));
const words=t=>(t||'').trim().split(/\s+/).filter(Boolean).length;
const paras=(t,lead)=>(t||'').split(/\n+/).filter(x=>x.trim()).map((x,i)=>h('p',{class:'zln'+(i===0&&lead?' zlead':i===1&&x.length>140?' zdc':''),style:'--i:'+Math.min(i,3)},x));
const emphasise=t=>{const w=(t||'').split(' ');if(w.length<4)return t;const k=Math.min(3,Math.floor(w.length/2));return [w.slice(0,-k).join(' ')+' ',h('em',{},w.slice(-k).join(' '))]};
export const PostPage=([id])=>{const root=h('main');
 api.post(id).then(p=>{const a=p.author,back=BACK[p.type]||BACK.post,adminRow=h('span'),share=h('button',{class:'btn ghost',type:'button',onclick:()=>{const u=location.href;if(navigator.share)navigator.share({title:p.title,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{share.textContent='Link copied'})}},'Share');
  api.me().then(x=>{if(x.user.role==='admin')adminRow.replaceChildren(h('button',{class:'btn ghost',type:'button',onclick:()=>{if(confirm('Remove this from the site?'))api.removePost(p.id).then(()=>{location.hash='#'+back[0]})}},'Remove (admin)'))},()=>{});
  const byline=h('div',{class:'zby'},Avatar({name:a.name,photo:a.photo}),h('div',{},'By ',a.slug?h('a',{href:'#/team/'+a.slug},a.name):h('b',{},a.name),h('br'),KIND[p.type]||'Post',p.at?' · '+fmt(p.at):'')),
   more=h('aside',{class:'zmore'}),
   moreLoad=()=>api.posts({type:p.type}).then(l=>{const o=l.filter(x=>String(x.id)!==String(p.id)).slice(0,3);if(o.length)more.replaceChildren(h('div',{},h('h3',{},'Keep reading'),o.map(x=>h('a',{class:'zmini',href:'#/post/'+x.id},img(x.image,x.title),h('div',{},h('span',{class:'zeye'},KIND[x.type]||'Post'),h('h4',{},x.title))))))},()=>{});
  moreLoad();
  const apply=safe(p.link)?h('a',{class:'btn',href:p.link,target:'_blank',rel:'noopener noreferrer nofollow ugc'},(p.type==='event'?'Register or learn more':p.type==='opportunity'?'Apply':'Visit link')+' ↗'):null,
   help=h('a',{class:'btn ghost',href:p.type==='opportunity'?'#/match?interest='+(p.kind||''):a.slug?'#/team/'+a.slug:'#/contact'},p.type==='opportunity'?'Help me reach this':a.slug?'Enquire via L.I.G.O. SPACE':'Contact the team');
  if(p.type==='opportunity'||p.type==='event'){
   const d=daysUntil(p.date),opp=p.type==='opportunity',closed=d!=null&&d<0,pct=d==null?60:Math.max(6,Math.min(100,100-d/30*100));
   const rows=[['Place',p.place],[opp?'Type':'Date',opp?(p.kind&&kindName(p.kind)):fmt(p.date)],[opp?'Apply by':'Starts',opp?fmt(p.date):''],['Posted by',a.name]].filter(r=>r[1]);
   root.append(h('article',{class:'zpg'},
    h('header',{class:'ztop zdark'},h('a',{class:'zback',href:'#'+back[0]},'← '+back[1]),h('span',{class:'zeye'},(KIND[p.type]||'Post')+(opp&&p.kind?' · '+kindName(p.kind):'')),h('h1',{class:'tsplit'},emphasise(p.title)),h('div',{class:'zorg'},Avatar({name:a.name,photo:a.photo}),h('div',{},'Posted by ',a.slug?h('a',{href:'#/team/'+a.slug},a.name):h('b',{},a.name),h('br'),p.at?fmt(p.at):'Verified by L.I.G.O. SPACE'))),
    h('div',{class:'zgrid'},
     h('div',{class:'zmain'},...paras(p.body,true),
      opp&&PREPARE[p.kind]&&h('section',{},h('h2',{},'Prepare before you apply'),h('ul',{class:'zchecks'},PREPARE[p.kind].map(t=>h('li',{},h('i'),h('span',{},t))))),
      opp&&h('section',{},h('h2',{},'How to apply'),h('div',{class:'zsteps'},h('div',{},h('b',{},'Get ready'),h('span',{},'Use the checklist above so nothing slows you down.')),h('div',{},h('b',{},'Apply'),h('span',{},safe(p.link)?'Use the apply button. Or ask us to help you reach them.':'Ask us to help you reach them. We will introduce you.')),h('div',{},h('b',{},'We follow through'),h('span',{},'Tell us how it went, so we can record the outcome.')))),
      h('div',{class:'zact'},help,share,adminRow)),
     h('aside',{class:'zside'},h('div',{class:'zglance'},
      h('div',{class:'zleft'},h('span',{class:'zeye'},closed?(opp?'Closed':'This event has passed'):d==null?(opp?'Open':'Date to be announced'):opp?'Closes in':'Starts in'),d!=null&&!closed&&h('b',{},h('span',{'data-n':String(d)},String(d)),d===1?' day':' days'),d!=null&&!closed&&h('div',{class:'zmeter',style:'--p:'+pct+'%'},h('i'))),
      h('dl',{},rows.map(([k,v])=>h('div',{},h('dt',{},k),h('dd',{},v)))),
      apply||help))),
    h('div',{class:'zsticky'},h('small',{},h('b',{},closed?'Closed':d==null?'Open':d+(d===1?' day left':' days left')),p.place||''),apply||help),
    more));
   return}
  const mins=Math.max(1,Math.round(words(p.body)/200)),meta=[['Published',p.at?fmt(p.at):''],['Reading time',mins+' min'],['Place',p.place],['Filed under',KIND[p.type]||'Post']].filter(r=>r[1]);
  root.append(h('article',{class:'zpg'},
   h('header',{class:'zhero zdark'},img(p.image,p.title),h('div',{class:'zin'},h('a',{class:'zback',href:'#'+back[0]},'← '+back[1]),h('span',{class:'zeye'},KIND[p.type]||'Post'),h('h1',{class:'tsplit'},emphasise(p.title)),byline)),
   h('div',{class:'zshell'},h('div',{class:'zmeta'},meta.map(([k,v])=>h('span',{},h('small',{},k),h('b',{},v)))),
    h('div',{class:'zbody'},p.type==='product'&&p.price&&h('div',{class:'zprice'},p.price),...paras(p.body,true),h('div',{class:'zact'},apply,help,share,adminRow))),
   more))},
  ()=>root.append(Section(null,h('p',{},'This post is not available.'),Link('/showcase','Back to the showcase','btn'))));
 return root};
