// js/components/hero.js: the home page opening. Photo, two lines that rise, one rotating word, two clear doors.
import { h } from '../core/dom.js';
import { Link } from './common.js';
export const Hero=()=>h('section',{class:'hero2'},
 h('div',{class:'herobg'},h('img',{src:'assets/slide1.jpg',alt:''})),
 h('div',{class:'wrap hwrap'},
  h('div',{class:'tag2'},'Kajiado South, Kenya · Opening 5 December 2026'),
  h('h1',{},h('span',{class:'ln'},h('span',{},'Arrive as a stranger.')),h('span',{class:'ln'},h('span',{},'Leave ',h('span',{class:'rot'},['connected.','hopeful.','skilled.','welcomed.'].map(w=>h('em',{},w)))))),
  h('p',{},'A community platform that makes local talent seen and local opportunity reachable: jobs, scholarships, training, sports and meet-ups, in one place.'),
  h('div',{class:'row'},Link('/engage/involve','Join in two minutes','btn'),Link('/opportunities','See what is open','btn ghost'))));
