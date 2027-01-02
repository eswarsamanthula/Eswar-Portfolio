import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname} from 'node:path'

const read = path => readFileSync(path,'utf8').replaceAll('\r\n','\n').trim()
const hash = data => createHash('sha256').update(data).digest('hex')
const check = process.argv.includes('--check')
const projects = JSON.parse(read('src/data/projects.json'))
const media = JSON.parse(read('public/media/manifest.json')).projects
const groups = ['AI / ML','Full Stack','Research','Applications']
const featured = projects.filter(p=>p.problem)
const archive = projects.filter(p=>!p.problem&&!p.hidden)
const archiveCategories = [...new Set(archive.map(p=>p.category))]
const host = 'https://' + read('CNAME')
const version = hash(read('src/styles/main.css')+read('src/utils/main.js')).slice(0,10)
const route = p => '/work/'+p.slug+'/'
const home = 'Eswar Samanthula — Software Developer'
const description = 'Software projects and research by Eswar Samanthula, spanning machine learning, computer vision, security and web development.'
const esc = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function emit(path,source){
  if(check){
    if(read(path)!==source.trim()) throw Error('Rebuild '+path)
  }else{
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,source.trim()+'\n')
  }
}
function template(path,values){
  return read('src/'+path+'.html').replace(/{{(\w+)}}/g,(_,key)=>values[key]??(()=>{throw Error(key)})())
}
for(const m of media) for(const asset of m.assets){
  if(hash(readFileSync('public/media/'+asset.path))!==asset.sha256) throw Error(asset.path)
}
if(new Set(projects.map(p=>p.slug)).size!==projects.length || featured.length!==8) throw Error('Project inventory')
for(const p of featured) if(!Array.isArray(p.categories)||!p.categories.length||!p.categories.every(c=>groups.includes(c))) throw Error('Categories '+p.slug)
for(const g of groups) if(!featured.some(p=>p.categories.includes(g))) throw Error('Empty category '+g)
const icon = path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
const download = icon('M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5')
const social = '<a href="https://github.com/eswarsamanthula">'+icon('M9 21v-3c-4 1-4-2-6-2m12 5v-4c0-1-.3-1.5-1-2 3-.4 6-1.5 6-6 0-1.3-.5-2.5-1.4-3.4.2-.9.3-2-.2-3.1-1.7 0-3.2.9-4 1.4a12 12 0 0 0-5 0C8 3 6.5 2.5 5.4 2.5 5 4 5 5 5.3 6A5 5 0 0 0 4 9c0 4.5 3 5.6 6 6-.7.5-1 1.3-1 2')+' GitHub ↗</a><a href="https://www.linkedin.com/in/eswar-samanthula-4bb50a1a6/">'+icon('M3 3h18v18H3zM7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4')+' LinkedIn ↗</a>'
const roman = n => { let out=''; for(const [v,s] of [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]) while(n>=v){out+=s;n-=v} return out }
const romanLower = n => roman(n).toLowerCase()
const art = '<svg class="curve-svg" viewBox="0 0 480 420" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true">'+
 Array.from({length:86},(_,i)=>{
  const t=i/85, x=145+190*t, y=266-112*t+22*Math.sin(2*Math.PI*t)
  return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="89" ry="144" transform="rotate('+(-48+192*t).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>'
 }).join('')+'</svg>'
const find = p=>media.find(m=>m.slug===p.slug)
const path = (p,file)=>'/public/media/projects/'+p.slug+'/'+file
const captions = {
 'thfsa':'THFSA stored-image authentication interface',
 'krikbuzz-live':'Simulated T20 match centre and scorecards',
 paperlens:'Comparison settings for a synthetic rain-garden manuscript',
 'adaptive-traffic-controller':'Traffic simulator control dashboard',
 vidhya:'OVIT handbook assistant and answer sources',
 prnu:'PRNU dataset upload interface',
 'secure-student-portal':'Secure Student Portal admin dashboard',
 dormsy:'Dormsy hosted site feature overview'
}
const highlights = {
 thfsa:'88% test accuracy',
 'krikbuzz-live':'first delivery to the scorecard',
 vidhya:'traceable handbook passage',
 paperlens:'selected sources',
 'adaptive-traffic-controller':'as demand changes',
 'secure-student-portal':'isolated organisations',
 prnu:'matches an enrolled sensor',
 dormsy:'separate administrator, warden and student portals'
}
function highlight(p,text){
 const phrase=highlights[p.slug]
 if(!phrase)throw Error('Highlight '+p.slug)
 if(!text.includes(phrase))throw Error('Highlight phrase '+p.slug)
 return text.replace(phrase,'<mark class="hl">'+phrase+'</mark>')
}
function meta(p){
 return '<p class="meta">'+p.status+' · '+p.tech.split(' · ').slice(0,3).join(' · ')+'</p>'
}
function preview(p,detail=false){
  const item=find(p)
  if(!item)return ''
  const img=path(p,'thumbnail.webp')
  const clip=item.recordingDate
  const src=detail?path(p,p.slug==='paperlens'?'screenshots/outcome.webp':'desktop.webp'):img
  const alt=captions[p.slug]||p.title+' interface'
  const sizes=detail?'(max-width: 740px) 88vw, 900px':'(max-width: 740px) 80vw, (max-width: 1024px) 38vw, 490px'
  const full=path(p,p.slug==='paperlens'?'screenshots/outcome.webp':'desktop.webp')
  const dimensions=item.assets.find(a=>src.endsWith(a.path)).dimensions
  const sources=path(p,'compact.webp')+' 400w, '+img+' 720w'+(detail?', '+full+' '+item.assets.find(a=>full.endsWith(a.path)).dimensions[0]+'w':'')
  return `<div class="preview ${p.slug}"><img width="${dimensions[0]}" height="${dimensions[1]}" fetchpriority="${detail?'high':'low'}" loading="${detail?'eager':'lazy'}" src="${src}" srcset="${sources}" sizes="${sizes}" alt="${alt}">
  ${detail?'<a class="expand" href="'+full+'">Enlarge</a>':''}
  ${clip?`<picture class="animated-preview"><source media="(prefers-reduced-motion: no-preference)" srcset="${path(p,'preview.gif')}"><img loading="lazy" src="${img}" alt="" aria-hidden="true"></picture>`:''}</div>`
}
function card(p){
  return `<article data-categories="${esc(p.categories.join('|'))}">${preview(p)}<h3><a href="${route(p)}">${p.title} <span>↗</span></a></h3><p>${p.description}</p>${meta(p)}<div class="links card-actions"><a href="${route(p)}">Case study →</a>${p.demo?'<a href="'+esc(p.demo)+'">Demo ↗</a>':''}</div></article>`
}
function links(p){
  return (p.repo?'<a href="'+p.repo+'">GitHub ↗</a>':'')+(p.demo?'<a href="'+p.demo+'">Demo ↗</a>':'')
}
function row(p){
  return `<article data-category="${p.category}" data-tech="${esc(p.tech)}">${p.problem?'':preview(p)}
  <div><small>${p.category}</small><h3><a href="${p.problem?route(p):p.repo}">${p.title}${p.problem?' →':' ↗'}</a></h3><p>${p.description}</p>${meta(p)}</div>
  <div class="links">${p.problem?links(p):p.demo?'<a href="'+p.demo+'">Demo ↗</a>':''}</div></article>`
}
const skills=[
 ['Programming languages','Python, JavaScript, TypeScript'],['Frontend','React, HTML, CSS'],
 ['Backend','Node.js, WebSockets'],['Databases','SQLite'],
 ['AI and machine learning','PyTorch, EfficientFormer-L1'],['Computer vision','OpenCV, NumPy'],
 ['Security','bcrypt, TOTP, scanner verification'],['Developer tools','Mosquitto, Node-RED'],
 ['Cloud and deployment','GitHub Pages, Git']
].map(([name,tools])=>'<dt>'+name+'</dt><dd>{'+tools+'}</dd>').join('')
const workFilters='<button type="button" data-filter="All" aria-pressed="true">All</button>'+groups.map(g=>'<button type="button" data-filter="'+esc(g)+'" aria-pressed="false">'+esc(g)+'</button>').join('')
const archiveOptions=archiveCategories.map(c=>'<option>'+esc(c)+'</option>').join('')
function page(url,title,summary,body){
 const html=template('pages/index',{title:esc(title),description:esc(summary),url:host+url,version,
 nav:read('src/components/nav.html'),footer:template('components/footer',{social}),body:body+'<template id="media-tools"><div class="tools" hidden><button class="restart" aria-label="Replay preview">↺</button><input type="range" aria-label="Preview position" min="0" max="100" value="0"><button class="full" aria-label="Fullscreen video">⛶</button></div></template>'})
 for(const [,ref] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)){
  const file=ref.split('?')[0].slice(1)
  if(file&&!file.endsWith('/')&&!existsSync(file)&&!file.endsWith('/preview'))throw Error(file)
 }
 emit(url.slice(1)+'index.html',html.replace(/[ \t]+$/gm,''))
}
page('/',home,description,template('components/projects',{art,social,download,skills,writing:featured.map((p,i)=>'<a class="note" href="'+route(p)+'#note"><span class="note-num">'+romanLower(i+1)+'</span> '+p.note+' →</a>').join(''),workFilters,archiveCount:archive.length,archiveCategories:archiveOptions,cards:featured.map(card).join(''),rows:archive.map(row).join('')}))
const explanations={
 'transformer-results':'Read accuracy separately from the error rates. Lower false acceptance and rejection are preferable.',
 'forgery-roc':'Each point uses a different threshold. Compare true detection vertically at the same horizontal false alarm rate.',
 'similarity':'Compare the overlap of the two score distributions. Overlap makes a clean threshold difficult.',
 'timing':'Compare bar heights within a panel. The tallest bar marks the most time spent in that group.',
 'confusion-matrices':'Diagonal cells show correct classifications. Off-diagonal cells show which classes were confused.',
 'simulation-comparison':'Compare the totals for the same simulated demand. The bars describe this run only.'
}
const labels={student:'Student view · fictional account and sample announcement',...{"scorecard": "Simulated match \u00b7 scorecard", "prediction": "Simulated match \u00b7 prediction", "commentary": "Simulated match \u00b7 commentary"},'similarity':'Camera similarity','transformer-results':'EfficientFormer-L1 test results','mobile':'Mobile interface','testing-lab':'Simulation test controls','docker-topology':'Docker service topology','simulation-comparison':'Fixed and adaptive signal timing','confusion-matrices':'Classification confusion matrices','forgery-roc':'Forgery detection ROC curve','timing':'Processing time by stage','published':'Published announcement in an isolated test organisation','architecture':'System architecture'}
const outcomeLabels={vidhya:'Retrieved admissions answer',dormsy:'Hosted site feature overview'}
featured.forEach((p,i)=>{
 const next=featured[(i+1)%featured.length]
 const figureLabel=f=>f==='screenshots/outcome.webp'?outcomeLabels[p.slug]:labels[f.split('/').pop().split('.')[0]]
 const figures=find(p).assets.map(a=>a.path).filter(f=>figureLabel(f)).map(f=>{
 const label=figureLabel(f);const explanation=explanations[f.split('/').pop().split('.')[0]]||''
 return `<figure><a href="/public/media/${f}"><img loading="lazy" src="/public/media/${f}" alt="${esc(p.title)} — ${label}"></a><figcaption>${label} · Open full size ↗ ${explanation}</figcaption></figure>`
 }).join('')
 page(route(p),p.title+' — Eswar Samanthula',p.description,`<article class="wrap case"><a href="/#work">← Selected work</a>
 <p class="meta">${p.status}</p><h1>${p.title}</h1><p class="blur-highlight">${highlight(p,p.description)}</p><div class="links">${links(p)}</div>${preview(p,true)}
 <div class="split"><div><h2>Overview</h2><p>${p.tech}</p></div><div>
 ${p.contribution?'<h3>My contribution</h3><p>'+p.contribution+'</p>':''}<h3>Problem</h3><p>${p.problem}</p><h3>Technical approach</h3><p>${p.approach}</p>
 <h3>Results</h3><p>${p.result}</p><h3>Limitations</h3><p>${p.limit}</p></div></div>
 <section class="process"><h2>How it works</h2><p>Explanatory sequence · ${p.status}</p>
 <ol>${p.flow.map(step=>'<li>'+step+'</li>').join('')}</ol><button class="trace">Trace steps</button></section>
 <div class="figures">${figures}</div>
 <section id="note"><small>Engineering notes</small><h2>${p.note}</h2>${p.paragraphs.map(t=>'<p>'+t+'</p>').join('')}</section><a class="btn" href="${route(next)}">Next · ${next.title} →</a></article>`)
})
emit('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...featured.map(route)].map(r=>'<url><loc>'+host+r+'</loc></url>').join('')+'</urlset>')
emit('robots.txt','User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml')
console.log(check?'Verified pages and media':'Built homepage and '+featured.length+' case studies')
