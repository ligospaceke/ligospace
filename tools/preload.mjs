// Run after adding or removing a JS file:  node tools/preload.mjs
// Rewrites the <link rel="modulepreload"> list in public/index.html so the site loads all modules at once (much faster than one-by-one).
import fs from 'fs';import path from 'path';
const root='public',out=[];(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):/\.js$/.test(f)&&!p.includes('boot')&&out.push(path.relative(root,p).split(path.sep).join('/'))}})(path.join(root,'js'));
out.sort();let h=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<link rel="modulepreload"[^>]*>\n?/g,'');
h=h.replace('<link rel="stylesheet" href="css/loader.css">',out.map(m=>`<link rel="modulepreload" href="${m}">\n`).join('')+'<link rel="stylesheet" href="css/loader.css">');
fs.writeFileSync(path.join(root,'index.html'),h);console.log(out.length+' modules listed');
