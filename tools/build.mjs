import {page,finish,heading,icon,button,link,publications,select,intro,rows,profiles,mail,papers,types,cv} from './shared.mjs'
import {projects,cards,figure,research} from './research.mjs'
import resources from './resources.json' with {type:'json'}
const profile=name=>link(profiles[name],name,'out')
const portrait=`<img class="portrait" src="/assets/matin.webp" alt="Matin Einafshar" width="300" height="300">`
const about=`<section class="wrap block bio">${portrait}<div><div class="eyebrow">About me</div><h2>Matin Einafshar, PhD</h2><p class="lead">I’m a biomedical engineer at Aalborg University in Denmark. My research began with the mechanics of spinal fixation. Today I also work on knee prostheses and surgical instruments designed for individual patients.</p>${link('/about/','Background and experience')}</div></section>`
page('/','Home','Matin Einafshar is an Assistant Professor at Aalborg University studying orthopaedic biomechanics, implant stability and medical device design.',
`<div class="wrap hero">
<div class="identity">
<div class="eyebrow">Orthopaedic biomechanics</div>
<h1>Matin<br>Einafshar<span>.</span></h1>
<p class="role">Assistant Professor at <a href="${profiles['AAU research portal']}">Aalborg University</a></p>
<p class="lead">I study how bone and implants interact, combining experiments and computational models to design patient-specific medical devices.</p>
<div class="actions">${button('/research/','Explore research')}${cv}</div>
</div>
<div class="gallery" role="region" aria-label="Interactive implant illustrations">
<div aria-live="polite">${projects.map((p,i)=>figure(p,i,true)).join('')}</div>
<div class="controls"><button aria-label="Previous illustration">${icon('back')}</button><button aria-label="Next illustration">${icon('arrow')}</button></div>
</div></div>
<section class="band"><div class="wrap">${heading('Selected research',link('/projects/','All projects'))}${cards()}</div></section>
<section class="wrap block">${heading('Selected publications',link('/publications/','All publications'))}
${publications(select('2026Knee','FractureAfterVertebroplasty','ExVivoModal'),true)}</section>${about}`)
research()
const download=`<a class="btn outline" href="/publications/pubs.bib" download>${icon('down')} Download BibTeX</a>`
page('/publications/','Publications','Search journal articles, book chapters, conference work and the PhD thesis by Matin Einafshar. Download the full BibTeX bibliography.',
  intro('Research library','Publications','Journal articles, book chapters, conference contributions and my doctoral thesis.',`<div class="actions">${download}${profile('Google Scholar')}${link('/presentations/','Presentations')}</div>`)+
  `<section class="wrap block">
  <form class="filters" role="search"><label>${icon('search')}<input type="search" aria-label="Search publications" placeholder="Search title, author or venue"></label>
  <select aria-label="Publication type" id="type"><option value="">All types</option>${Object.entries(types).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select>
  <select id="year" aria-label="Publication year"><option value="">All years</option>${[...new Set(papers.map(p=>p.year))].map(y=>`<option>${y}</option>`).join('')}</select></form>
  <p id="count" role="status">${papers.length} records</p>
  ${publications(papers)}</section>`)
page('/presentations/','Presentations','Oral presentations, posters and abstracts on bone screw stability, vertebral fixation and patient-specific devices.',
  intro('Conferences','Presentations','Selected talks, posters and abstracts that I authored or co-authored. The conference record lists all contributors.')+
  `<section class="wrap block">${publications(papers.filter(p=>/presentation|poster|conference abstract/i.test(p.booktitle||'')))}
  <div class="actions">${button('/publications/?type=inproceedings','All conference work')} ${cv}</div></section>`,'/publications/')
const timeline=[
 ['2026','Assistant Professor','Aalborg University · Denmark','Orthopaedic biomechanics in the Department of Materials and Production. My work includes knee prosthesis design and teaching biomaterials and medical device design.'],
 ['2022','Postdoctoral researcher','Aalborg University · Denmark','From 2022 to 2026 I worked on SPARK and MathKOA, studying knee mechanics and patient-specific approaches to osteoarthritis.'],
 ['2021','Research assistant','Massachusetts General Hospital · Harvard Medical School','I joined the Boston team remotely in 2021–2022, during a period of collaboration on computational orthopaedics.'],
 ['2019','Visiting doctoral researcher','KU Leuven · Belgium','During my PhD I joined the Biomechanics Section of the Department of Mechanical Engineering to work on computational models of screw fixation.'],
 ['2015','PhD in Biomechanics','Amirkabir University of Technology · Iran','I began my doctoral work in 2015 and completed it in 2021. My thesis compared modal analysis with insertion torque and pull-out testing.'],
 ['2012','Master’s studies and laboratory work','Amirkabir University of Technology · Iran','For my MSc I studied controlled cortical bone drilling. I also worked as a biomechanics laboratory specialist from 2012 to 2019.'],
 ['2008','Undergraduate studies','Amirkabir University of Technology · Iran','My bachelor’s project involved fatigue testing of spinal stabilisation systems in a chamber designed to simulate physiological conditions.']
]
page('/about/','About','Academic background, biomedical engineering experience and scientific collaborations of Mohammadjavad (Matin) Einafshar.',
  `<div class="wrap bio profile">${portrait}<div><div class="eyebrow">About me</div><h1>Matin Einafshar<span>.</span></h1>
  <p class="lead">I’m Mohammadjavad (Matin) Einafshar, Assistant Professor of Orthopaedic Biomechanics in the Department of Materials and Production at Aalborg University, Denmark.</p>
  <p>I trained in biomedical engineering in Tehran and Leuven. I’m particularly interested in the moment a model meets a physical test. For a bone screw, that can mean comparing a prediction with the sound of a tap or the force needed to pull the screw out.</p>
  <p>Outside the lab, I enjoy playing chess.</p><div class="actions">${cv}${profile('AAU research portal')}</div></div></div>
  <section class="band"><div class="wrap">${heading('Academic timeline')}
  <div class="timeline">${timeline.map(([year,name,where,text],i)=>`<details ${i?'':'open'}><summary><span class="meta">${year}</span>${name}${icon('plus')}</summary><div><strong>${where}</strong><p>${text}</p></div></details>`).join('')}</div></div></section>
  <section class="wrap block">${heading('Engineering experience')}${rows([
    ['2016 – 2019','Sogand Company','Design manager and manufacturing consultant in Tehran.'],
    ['2014 – 2015','Kimia Company','Design engineer in Tehran.'],
    ['2012 – 2014','Apadana Tajhiz Gostar','Consultant on medical device imports.'],
    ['2008 – 2012','Pars Fanavaran Chista','Design engineer at Chista Tech.']
  ])}</section>
  <section class="wrap block">${heading('Scientific collaborations')}${rows([
    ['Denmark','Aalborg','Aalborg University Hospital’s Orthopaedic Surgery Research Unit, the Department of Health Science and Technology at Aalborg University and AnyBody Technology.'],
    ['Belgium & Netherlands','Leuven and Nijmegen','The Department of Mechanical Engineering and the Institute for Orthopaedic Research and Training at KU Leuven, and the Orthopaedic Research Laboratory at Radboud University Medical Center.'],
    ['United States','Boston','Neurosurgery and orthopaedic surgery collaborators at Harvard Medical School, and Boston InSilico Medical Solution.']
  ])}</section>`)
page('/teaching/','Teaching and supervision','University courses and graduate supervision in biomechanics, optimisation, biomaterials and medical device design.',
  intro('Education','Teaching','I teach students how to connect the mechanics of materials with the design, manufacture and testing of medical devices.')+
  `<section class="wrap teaching"><img src="/public/cover.jpg" width="784" height="587" alt="Matin addressing students in a lecture theatre">
  <div><h2>Graduate supervision</h2><p>Since 2015 I have supervised and co-supervised master’s and doctoral students in biomechanics and biomedical engineering.</p><p>These projects span Aalborg University, Amirkabir University of Technology, the University of Tehran, TU Wien, Iowa State University and the University of New South Wales, among others.</p>
  ${link('/contact/','Discuss a student project')}</div></section>
  <section class="wrap block">${heading('Selected courses',link('/usefulbooks/','Reading list'))}${rows([
   ['Since 2025','Biomaterials and Design of Medical Devices','MSc lecturer · Aalborg University'],
   ['2023 – 2025','Theory of Optimization','MSc teaching assistant · Aalborg University'],
   ['2020','Advanced Study Topics in Musculoskeletal Biomechanics','MSc teaching assistant · KU Leuven'],
   ['2017 – 2019','Computer Aided Design and Engineering in Biomechanics','BSc lecturer · Amirkabir University of Technology'],
   ['2012 – 2019','Strength of Materials Laboratory in Biomechanics','BSc lecturer · Amirkabir University of Technology'],
   ['2017 – 2018','Solid Mechanics and Fluid Mechanics','BSc lecturer · Azad University, Medical Branch']
  ])}<div class="actions">${button('/research/#vibration','Explore vibration mechanics')}</div></section>`)
page('/usefulbooks/','Reading list','Books, lectures and programming resources for scientific computing and biomedical engineering.',
  intro('Teaching','Reading list','Open books, lectures and exercises for learning scientific computing.')+
  `<div class="wrap block">${Object.entries(resources).map(([title,links])=>`<section class="reading"><h2>${title}</h2>${links.map(([name,url])=>link(url,name,'out')).join('')}</section>`).join('')}</div>`,'/teaching/')
page('/contact/','Contact','Contact Matin Einafshar at Aalborg University about research collaboration, implant design and student projects.',
  intro('Aalborg University','Contact','For research collaborations, student projects or questions about my work, email me at Aalborg University.',
    `<div class="actions">${link('mailto:'+mail,mail,'out')}<button class="btn outline" id="copy">Copy email</button><span role="status" id="copied"></span></div>`)+
  `<section class="wrap block">${rows([
    ['Office','Department of Materials and Production','Aalborg University<br>Fibigerstræde 16<br>9220 Aalborg Øst, Denmark'],
    ['Profiles','Academic and professional links',Object.keys(profiles).map(profile).join(' ')],
    ['Downloads','CV and bibliography',cv+' '+download]
  ])}</section>`)
page('/404.html','Page not found','This page could not be found.',intro('404','Page not found','This address may have changed. Explore the research archive or return to the homepage.',`<div class="actions">${button('/','Home')}${link('/research/','Research')}</div>`))
finish()