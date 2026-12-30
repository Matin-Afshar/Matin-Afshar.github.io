const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const menu = $('.menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  $('header').classList.toggle('open', open)
}
menu.onclick = () => {
  const open=menu.getAttribute('aria-expanded') !== 'true'
  toggleMenu(open)
  if(open) $('#nav a').focus()
}
function closeTips() {
  for (const btn of all('.hot')) {
    btn.setAttribute('aria-expanded', false)
    btn.nextElementSibling.hidden = true
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeTips()
    if ($('header.open')) {
      toggleMenu(false)
      menu.focus()
    }
  }
})
document.addEventListener('click', e => {
  if (!e.target.closest('.hot,.tip')) closeTips()
  if (!e.target.closest('header') || e.target.closest('nav a')) toggleMenu(false)
})
for (const btn of all('.hot')) {
  const panel = btn.nextElementSibling
  panel.id = 'detail-' + all('.hot').indexOf(btn)
  btn.setAttribute('aria-controls',panel.id)
  btn.setAttribute('aria-describedby',panel.id)
  btn.onclick = () => {
    const next = panel.hidden
    closeTips()
    panel.hidden = !next
    btn.setAttribute('aria-expanded', next)
  }
}
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) toggleMenu(false)
  if (!e.target.closest('.hot')) closeTips()
})
const plates = all('.gallery figure')
let current = 0
function showPlate(step) {
  closeTips()
  plates[current].hidden = true
  current = (current + step + plates.length) % plates.length
  plates[current].hidden = false
}
all('.controls button').forEach((btn, i) => btn.onclick = () => showPlate(i ? 1 : -1))
if (plates.length) {
  let start
  $('.gallery').addEventListener('touchstart', e => start=e.touches[0], {passive:true})
  $('.gallery').addEventListener('touchend', e => {
    if (!start) return
    const end=e.changedTouches[0], dx=end.clientX-start.clientX
    if (Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY)) showPlate(dx>0?-1:1)
  })
}
if ($('#copy')) $('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('main a[href^="mailto:"]').textContent.trim())
    $('#copied').textContent='Email copied'
  } catch {
    const range=document.createRange()
    range.selectNodeContents($('main a[href^="mailto:"]'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('#copied').textContent='Email selected. Use your device’s copy command.'
  }
}
if ($('.filters')) {
  const input=$('input[type=search]'), type=$('#type'), year=$('#year')
  const query=new URLSearchParams(location.search)
  input.value=query.get('q')||''
  type.value=query.get('type')||''
  year.value=query.get('year')||''
  if (type.selectedIndex<0) type.selectedIndex=0
  if (year.selectedIndex<0) year.selectedIndex=0
  const filter = () => {
    let count=0
    const words=input.value.toLowerCase().trim().split(/\s+/)
    for (const el of all('.paper')) {
      el.hidden=!!((year.value && year.value!==el.dataset.year) ||
        (type.value && type.value!==el.dataset.type) ||
        !words.every(w=>el.textContent.toLowerCase().includes(w)))
      if (!el.hidden) count++
    }
    $('#count').textContent=count ? count+' record'+(count===1?'':'s') : 'No matches. Try another term or choose all types and years.'
    const q=new URLSearchParams()
    if (input.value) q.set('q',input.value)
    if (type.value) q.set('type',type.value)
    if (year.value) q.set('year',year.value)
    history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash)
  }
  $('.filters').oninput=filter
  $('.filters').onsubmit=e=>e.preventDefault()
  filter()
}
if ($('#stiffness')) {
  const slider=$('#stiffness'), play=$('#play'), damping=0.06
  let frame
  // Free vibration with x(0) = 1, x'(0) = 0 and unit mass.
  function displacement(t) {
    const omega=Math.sqrt(+slider.value)
    const a=omega*damping, wd=omega*Math.sqrt(1-damping*damping)
    return Math.exp(-a*t)*(Math.cos(wd*t)+a/wd*Math.sin(wd*t))
  }
  function position(t) {
    const y=98-68*displacement(t)
    $('#point').setAttribute('cx',90+t*350)
    $('#point').setAttribute('cy',y)
    const top=97-45*displacement(t)-16
    $('#mass').setAttribute('y',top)
    let spring='M38 16'
    for(let i=1;i<13;i++) spring+='L'+(i%2?25:51)+' '+(16+(top-16)*i/13)
    $('#spring').setAttribute('d',spring+'L38 '+top)
  }
  function stop() {
    cancelAnimationFrame(frame)
    frame=null
    play.textContent='Play motion'
  }
  function update() {
    stop()
    $('#reading').textContent=slider.value+' N/m'
    const hz=Math.sqrt(slider.value*(1-damping*damping))/(2*Math.PI)
    $('#frequency').textContent=hz.toFixed(2)+' Hz'
    $('#wave').setAttribute('d',Array.from({length:351},(_,i)=>(i?'L':'M')+(90+i)+' '+(98-68*displacement(i/350)).toFixed(2)).join(' '))
    position(0)
  }
  slider.oninput=update
  play.onclick=()=>{
    if (frame) return stop()
    play.textContent='Stop motion'
    const start=performance.now()
    const draw=time=>{
      const t=Math.max(0,Math.min(1,(time-start)/4000))
      position(t)
      if(t<1) frame=requestAnimationFrame(draw)
      else stop()
    }
    frame=requestAnimationFrame(draw)
  }
  update()
}