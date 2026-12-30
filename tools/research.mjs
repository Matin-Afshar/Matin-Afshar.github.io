import {page,heading,icon,button,link,publications,select,intro,rows} from './shared.mjs'
export const projects=[
  {id:'knee',path:'/research/knee/',name:'Knee biomechanics',area:'Joint mechanics',fig:'Knee prosthesis',
  alt:'Illustration of the femoral component and tibial tray of a knee replacement in orange.',
  tags:[[41,34,'Femoral component','The curved surface replaces the joint surface at the end of the femur.'],[61,54,'Tibial tray','The tray supports the bearing surface on top of the tibia.']],
  summary:'How can we reproduce the motion of the knee in the lab?',
  overview:'A knee bends, slides and rotates. I study how to reproduce that motion in a test rig and how to interpret the resulting measurements.',
  steps:[
    ['SPARK','An active knee prosthesis','My work at Aalborg University includes the design and manufacture of an active knee prosthesis for SPARK. The mechanical design has to account for how the joint moves under load.'],
    ['MathKOA','Patient-specific modelling','In MathKOA, my focus is on knee osteoarthritis. Musculoskeletal models let us ask how differences in anatomy and movement affect the forces acting across an individual knee.'],
    ['Testing','Comparing knee laxity','How far does a joint move when a known force or moment is applied? Our scoping review examines how experiments measure this freedom of movement in healthy human knees and offers guidance for in vitro testing.']
  ],papers:['2026Knee','2023MeniscusCracks','2025PSIHTO']},
  {id:'screw',path:'/research/phd/',name:'Bone–screw fixation',area:'Experimental biomechanics',fig:'Bone–screw interface',
  alt:'Cross-section showing screw threads engaging the porous structure of bone.',
  tags:[[66,29,'Screw shaft','A small mechanical impulse excites vibration in the screw and its surroundings.'],[47,60,'Bone–screw interface','Thread contact transfers forces to the surrounding material. The stiffness of this connection influences vibration.']],
  summary:'What can the sound of a screw tell us about its stability?',
  overview:'A pull-out test measures how much force it takes to remove a screw. My PhD explored a different question. Can vibration tell us about fixation while the screw stays in place?',
  steps:[
    ['PhD · 2021','Measuring the same fixation in different ways','At Amirkabir University of Technology and during a research visit to KU Leuven, I studied orthopaedic screws using mechanical experiments, in vivo studies and computational models. I compared modal measurements with insertion torque and pull-out force.'],
    ['Experiment','Listening to the response','A brief tap sets the screw and surrounding material vibrating. Acoustic modal analysis uses the recorded sound to identify resonant frequencies. The central question is how those frequencies relate to the mechanical stability of fixation.'],
    ['Simulation','What does a simplified model miss?','A finite element model can represent the surrounding material as a continuum or preserve its porous structure. Comparing predictions with measured pull-out forces tests where that simplification works.']
  ],papers:['ExVivoModal','ScrewPulloutPrediction','HomogenizedFE','2021PhDThesis']},
  {id:'pelvis',path:'/research/implants/',name:'Patient-specific implants',area:'Medical device design',fig:'Pelvic implant',
  alt:'Conceptual illustration of a custom acetabular component with porous walls and fixation flanges.',
  tags:[[54,35,'Fixation flange','Screw holes provide attachment points to the remaining bone. Their position matters for surgical access.'],[56,56,'Acetabular cup','The socket receives the head of the hip joint. The surrounding geometry can follow the shape of an individual pelvis.']],
  summary:'How does an implant fit the bone that remains after surgery?',
  overview:'In pelvic reconstruction, the anatomy left after tumour removal shapes the design problem. A custom device has to fit the defect and transfer load to the remaining bone.',
  steps:[
    ['Planning','A patient-specific pelvis','With collaborators, I studied the mechanics of a 3D-printed hemipelvic implant for reconstruction after pelvic chondrosarcoma surgery. The computational work examined the implant in the context of the individual pelvis.'],
    ['Design','From geometry to manufacture','A digital model connects the shape of a defect to a manufacturable part. My book chapters with colleagues cover patient-specific implant design and the use of additive manufacturing.'],
    ['Validation','Guiding a surgical trajectory','Patient-specific instruments turn a planned direction into a physical constraint. Our conference work explores guide design for high tibial osteotomy and trajectory precision in posterior spinal fusion.']
  ],papers:['PSI_AM','PSI_Design','2025PSIPosteriorFusion','2021EMSOSHemipelvis']}
]
export function figure(p,i,home=false){
  return `<figure class="plate ${p.id}" ${home&&i?'hidden':''}>
    <div class="drawing"><img width="1254" height="1254" src="/assets/${p.id}.webp" srcset="/assets/${p.id}-sm.webp 640w, /assets/${p.id}.webp 1254w" sizes="(max-width:760px) 94vw, 46vw" alt="${p.alt}" ${home&&i?'loading="lazy"':'fetchpriority="high"'}>
    ${p.tags.map(([x,y,name,detail])=>`<button class="hot" style="left:${x}%;top:${y}%" aria-label="${name}" aria-expanded="false">${icon('plus')}</button><div class="tip" hidden><strong>${name}</strong>${detail}</div>`).join('')}</div>
    <figcaption class="meta"><span>Fig. 0${i+1}</span>${home?`<a href="${p.path}">${p.fig} ${icon('out')}</a>`:p.fig+' · Concept illustration'}</figcaption>
  </figure>`
}
export function cards(){
  return `<div class="cards">${[projects[1],projects[0],projects[2]].map(p=>`<a class="card" href="${p.path}">
   <div class="thumb ${p.id}"><img width="640" height="640" loading="lazy" src="/assets/${p.id}-sm.webp" alt=""><span>${icon('out')}</span></div>
   <div class="meta">${p.area}</div><h3>${p.name}</h3><p>${p.summary}</p></a>`).join('')}</div>`
}
const methods=[
 ['01','Finite element modelling','I model contact between bone and implant, then compare predicted forces with bench tests. Screw pull-out is one way to test how well a model represents porous material.'],
 ['02','Bone drilling','During drilling experiments, I measure thrust force and temperature. Simulations help isolate the effects of tool geometry, feed rate and spindle speed.'],
 ['03','Machine learning','In a study of vertebroplasty, we compared machine learning models for predicting fracture in an adjacent vertebra. The study considers features such as bone mineral density and cement volume.'],
 ['04','Vibration and acoustics','An impact excites a range of frequencies. I use the sound that follows to investigate how a screw and the surrounding bone move together.']
]
const model=`<section class="band" id="vibration"><div class="wrap lab">
<div><div class="eyebrow">Illustrative model</div><h2>Stiffness and vibration</h2>
<p>A stiffer spring makes the same mass oscillate faster. Adjust the stiffness and compare the time between peaks.</p>
<p>The curve shows displacement relative to the starting position. One second of motion plays at quarter speed. This example uses a 1 kg mass and a damping ratio of 0.06.</p></div>
<div class="plot"><div class="heading"><label for="stiffness">Spring stiffness</label><output for="stiffness" id="reading">400 N/m</output></div>
<input type="range" min="100" max="1600" step="25" value="400" id="stiffness">
<svg viewBox="0 0 450 210" role="img" aria-label="Spring and mass with a graph of normalized displacement over one second">
<g stroke="#c7c9c7" fill="none"><path d="M8 16h60M90 15v165h350M90 98h350M177 15v165M265 15v165M352 15v165M440 15v165" stroke-dasharray="4 4"/></g>
<path id="spring" fill="none" stroke="#24282a" stroke-width="2"/><rect id="mass" x="18" y="80" width="40" height="32" rx="4" fill="#222"/>
<path id="wave" fill="none" stroke="#df4800" stroke-width="2.6"/><circle id="point" r="5" fill="#202224"/>
<g font-size="12" fill="currentColor"><text x="80" y="201">0 s</text><text x="250" y="201">0.5 s</text><text x="421" y="201">1 s</text></g></svg>
<div class="plotbar"><button class="btn" id="play">Play motion</button><span id="frequency" aria-live="polite"></span></div></div></div></section>`
export function research(){
  page('/research/','Research','Research projects in knee mechanics, bone fixation and custom implants, with an interactive model of vibration.',
    intro('Research','Orthopaedic biomechanics','I combine mechanical testing, finite element modelling and device design to study how implants interact with bone.',`<div class="actions">${link('/projects/','Browse projects')} ${link('#methods','Explore methods')}</div>`)+
    `<section class="wrap block">${cards()}</section>
    <section class="wrap block" id="methods">${heading('Experimental and computational methods')}${rows(methods)}</section>`+model+
    `<section class="wrap block">${heading('Methods in practice',link('/publications/','All publications'))}${publications(select('FractureAfterVertebroplasty','BoneDrillingPrecision','ExVivoModal'),true)}</section>`)
  page('/projects/','Research projects','Explore device development and research projects in orthopaedic biomechanics at Aalborg and with international collaborators.',
    intro('Research','Projects','Explore the design questions, methods and publications behind each project.')+
    `<section class="wrap block">${cards()}</section><section class="wrap block">${heading('Related studies')}${rows([
      ['Spine','Vertebral fracture prediction',link('/publications/#Hassanpour2025IBMed_FractureAfterVertebroplasty','Machine learning after vertebroplasty')],
      ['Surgery','Cortical bone drilling',link('/publications/#Einafshar2024JOrthopedics_BoneDrillingPrecision','Experiments and simulations')],
      ['Mechanics','Vibration analysis',link('/research/#vibration','Try the interactive oscillator')]
    ])}</section>`,'/research/')
  projects.forEach((p,i)=>{
    const next=projects[(i+1)%projects.length]
    page(p.path,p.name,p.overview,`<div class="wrap projectHero"><div>${link('/research/','Research','back')}<div class="eyebrow">${p.area}</div><h1>${p.name}<span>.</span></h1><p class="lead">${p.overview}</p></div>${figure(p,i)}</div>
      <section class="wrap block">${heading('Research approach')}${rows(p.steps)}
      ${i===1?button('/research/#vibration','Try the vibration model'):''}</section>
      <section class="band"><div class="wrap">${heading('Related work')}${publications(select(...p.papers))}</div></section>
      <div class="wrap block">${link(next.path,'Next project · '+next.name)}</div>`,'/research/')
  })
}