import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const origin='https://matin-afshar.github.io'
export const profiles={
  'AAU research portal':'https://vbn.aau.dk/en/persons/moei/',
  'Google Scholar':'https://scholar.google.com/citations?user=WEDAw6QAAAAJ',
  ORCID:'https://orcid.org/0000-0003-4489-2867',
  ResearchGate:'https://www.researchgate.net/profile/Mj-Einafshar',
  LinkedIn:'https://www.linkedin.com/in/matin-einafshar-603630a9/',
  GitHub:'https://github.com/Matin-Afshar'
}
export const mail='moei@mp.aau.dk'
const icons={
  arrow:'M3 12h18m-7-7 7 7-7 7',
  out:'M5 19 19 5M6 5h13v13',
  down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  menu:'M2 8h20M2 16h20',plus:'M4 12h16M12 4v16',back:'M21 12H3m7-7-7 7 7 7',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
}
export function icon(name){
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
}
export const link=(href,label,i='arrow')=>`<a class="textlink" href="${href}">${label} ${icon(i)}</a>`
export const cv=`<a class="btn outline" href="/Matin_Einafshar_CV.pdf" download>${icon('down')} Download CV</a>`
export const button=(url,label)=>`<a class="btn" href="${url}">${label} ${icon('arrow')}</a>`
export const heading=(name,action='')=>`<div class="heading"><h2>${name}</h2>${action}</div>`
export const intro=(kicker,title,desc,more='')=>`<div class="wrap intro"><div class="eyebrow">${kicker}</div><h1>${title}<span>.</span></h1><p class="lead">${desc}</p>${more}</div>`
export const rows=items=>items.map(([a,b,c])=>`<div class="row"><span class="meta">${a}</span><div><h3>${b}</h3><p>${c}</p></div></div>`).join('')
const logo=`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="36" viewBox="0 0 44 36" aria-hidden="true"><path fill="#191b1d" d="M0 32 10 4h6l1 14 10-14h7L24 32h-6l5.5-15L13 31l-1.6-15L6 32Z"/><path fill="#fa570c" d="M36 4h8l-2 5h-8zm-4 11h9l-2 5h-9zm-4 12h10l-2 5H26z"/></svg>`
writeFileSync('assets/mark.svg',logo)
const brand=`<a class="brand" href="/">${logo}Matin Einafshar</a>`
const nav={'/':'Home','/research/':'Research','/publications/':'Publications','/teaching/':'Teaching','/about/':'About'}
const routes=[]
export function page(path,title,description,content,active=path){
  const current=p=>active===p?' aria-current="page"':''
  const fullTitle=path==='/'?'Matin Einafshar | Orthopaedic Biomechanics':title+' | Matin Einafshar'
  const contact=`<a class="contact" href="/contact/"${current('/contact/')}>Contact ${icon('out')}</a>`
  const person={'@context':'https://schema.org','@type':'Person',name:'Mohammadjavad (Matin) Einafshar',alternateName:'Matin Einafshar',url:origin+'/',jobTitle:'Assistant Professor',worksFor:{'@type':'Organization',name:'Aalborg University'},sameAs:Object.values(profiles),image:origin+'/assets/matin.webp'}
  const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${origin+path}">
<meta property="og:url" content="${origin+path}"><meta property="og:type" content="website">
<meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${description}">
<meta property="og:image" content="${origin}/assets/social.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css">
<script>document.documentElement.classList.add('js')</script>
<script defer src="/assets/site.js"></script>
${path==='/'?`<script type="application/ld+json">${JSON.stringify(person)}</script>`:''}
${path.endsWith('.html')?'<meta name="robots" content="noindex">':''}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="Main">${Object.entries(nav).map(([p,t])=>`<a href="${p}"${current(p)}>${t}</a>`).join('')}</nav>
${contact}<button type="button" class="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
</div></header>
<main id="main">${content}</main>
<footer><div class="wrap"><div class="heading"><div><div class="eyebrow">Contact</div><h2>Get in touch</h2></div>${link('mailto:'+mail,mail,'out')}</div>
<div class="footerlinks">${Object.entries({...nav,'/presentations/':'Presentations','/usefulbooks/':'Resources','/contact/':'Contact'}).map(([p,t])=>`<a href="${p}">${t}</a>`).join('')}</div>
<div class="credit">© Matin Einafshar <span>Aalborg, Denmark</span></div></div></footer>
</body></html>\n`
  if(!path.endsWith('.html'))routes.push(path)
  write(path,html)
}
function write(path,html){
  const file='.'+path+(path.endsWith('/')?'index.html':'')
  mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true})
  writeFileSync(file,html)
}
export function finish(){
  writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(p=>`<url><loc>${origin+p}</loc></url>`).join('\n')}\n</urlset>\n`)
  writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  for(const [from,to] of Object.entries({'/My publications/':'/publications/','/videos/':'/presentations/','/whatiuse/':'/usefulbooks/','/blog/':'/usefulbooks/'}))
    write(from,`<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${origin+to}"><title>Matin Einafshar</title><a href="${to}">Continue to ${to}</a></html>`)
}

// Bibliography uses one braced field per line, UTF-8.
const bib=readFileSync('publications/pubs.bib','utf8').replace(/\r/g,'')
export const types={article:'Journal article',incollection:'Book chapter',phdthesis:'PhD thesis',inproceedings:'Conference'}
export const papers=[...bib.matchAll(/@(\w+)\{([^,]+),\n([\s\S]*?)\n\}/g)].map(([,type,id,fields])=>{
  const p={type,id,...Object.fromEntries([...fields.matchAll(/^  (\w+) = \{(.*)\},?$/gm)].map(([,key,value])=>[key,value]))}
  if(!types[type]||!p.title||!p.author?.includes('Einafshar')||!p.year||!(p.journal||p.booktitle||p.school)) throw Error(id)
  return p
}).sort((a,b)=>b.year-a.year)
if(papers.length!==bib.match(/^@/gm).length)throw Error('Malformed BibTeX')
export function publications(list,compact=false){
  return list.map(p=>{
    const author=p.author.split(' and ').map(a=>a.split(', ').reverse().join(' ')).join(', ')
    const ref=p.doi?`https://doi.org/${p.doi}`:''
    return `<article class="paper" data-type="${p.type}" data-year="${p.year}" id="${p.id}">
    <div class="meta">${p.year}<small>${types[p.type]}</small></div>
    <div><h3>${ref?`<a href="${ref}">${p.title} ${icon('out')}</a>`:p.title}</h3>
    ${compact?'':`<p>${author}</p>`}<p class="venue">${p.journal||p.booktitle||p.school}</p></div></article>`
  }).join('\n')
}
export const select=(...keys)=>keys.map(k=>{const p=papers.find(row=>row.id.endsWith(k));if(!p)throw Error(k);return p})
