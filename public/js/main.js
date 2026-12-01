// js/main.js
import { Header, Footer, Banner } from './components/common.js';
import { Home } from './pages/home.js';
import { About } from './pages/about.js';
import { SHSPage } from './pages/shs.js';
import { Future } from './pages/future.js';
import { Opps } from './pages/opportunities.js';
import { Impact } from './pages/impact.js';
import { Engage } from './pages/engage.js';
import { Info } from './pages/info.js';
import { Team, Founder, Program } from './pages/team.js';
import { Portal } from './pages/portal.js';
import { Showcase } from './pages/showcase.js';
import { Match } from './pages/match.js';
import { Sitemap } from './pages/sitemap.js';
import { PostPage } from './pages/post.js';
import { Stories, Events } from './pages/feed.js';
import { reveal } from './core/reveal.js';
import { mountChat } from './components/chat.js';

import { PROGRAMS, slug } from './data/content.js';
const BAN={about:'about1',shs:'banner',future:'slide3',opportunities:'slide2',match:'slide2',impact:'w6',engage:'cta',work:'w3',education:'w2',partners:'cta',stories:'slide3',events:'slide1',contact:'banner',team:'w1',founder:'slide1',program:'prog',showcase:'w4',post:'w5',sitemap:'about1'};
const routes={'':[Home,'/'],about:[About,'/about','About'],shs:[SHSPage,'/shs','Synchronized Human System'],future:[Future,'/future','Future Initiatives'],opportunities:[Opps,'/opportunities','Opportunities'],impact:[Impact,'/impact','Impact'],engage:[Engage,'/engage','Partner & Get Involved'],work:[Info('work'),'/work','Our Work'],education:[Info('education'),'/education','Education'],partners:[Info('partners'),'/partners','Partners'],stories:[Stories,'/stories','Stories'],events:[Events,'/events','Events'],contact:[Info('contact'),'/contact','Contact'],team:[Team,'/team','Team'],founder:[Founder,'/founder','Founder'],program:[Program,'/program','Programs'],account:[Portal('account'),'/account'],admin:[Portal('admin'),'/admin'],showcase:[Showcase,'/showcase','Showcase'],post:[PostPage,'/showcase'],match:[Match,'/match','Find opportunities'],sitemap:[Sitemap,'/sitemap','Site map']};
function render(){const [hp,qs='']=(location.hash||'#/').split('?'),[,seg,...rest]=hp.split('/');rest.query=Object.fromEntries(new URLSearchParams(qs));const [Page,cur,title]=routes[seg||'']||routes[''];
 const portal=seg==='account'||seg==='admin';document.body.classList.toggle('portal',portal);document.body.classList.remove('nav-open');
 document.getElementById('app').replaceChildren(Header(cur,portal),...(title?[Banner(title,BAN[seg||'']==='prog'?'w'+(Math.max(0,PROGRAMS.findIndex(p=>slug(p[0])===rest[0]))+1):BAN[seg||''])]:[]),Page(rest),...(portal?[]:[Footer()]));window.scrollTo(0,0);reveal(document.getElementById('app'));document.getElementById('app').setAttribute('data-ready','1')}
const boot=document.querySelector('.ligo-boot'),t0=Date.now(),skip=window.__NOBOOT||/[?&]noboot\b/.test(location.search);
addEventListener('hashchange',render);render();
if(boot){if(skip)boot.remove();else{boot.classList.add('over');document.body.append(boot);setTimeout(()=>{boot.classList.add('out');setTimeout(()=>boot.remove(),1100)},Math.max(300,2600-(Date.now()-t0)))}}
mountChat();
