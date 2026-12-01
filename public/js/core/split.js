// js/core/split.js: wraps each word of a heading in a span so it can rise in word by word (CSS: .split .w).
export const split=el=>{if(el.dataset.sp)return;el.dataset.sp='1';let i=0;
 const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const s=document.createElement('span');s.className='w';s.style.setProperty('--i',i++);s.textContent=t;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1)walk(c)});
 walk(el)};
