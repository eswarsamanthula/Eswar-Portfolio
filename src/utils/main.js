const $ = selector => document.querySelector(selector)
const root = document.documentElement
const theme = $('.theme')
function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light'
  theme.setAttribute('aria-pressed', dark)
  theme.querySelector('path').setAttribute('d',dark
    ? 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0'
    : 'M21 14a9 9 0 1 1-11-11 9 9 0 0 0 11 11Z')
}
applyTheme(root.dataset.theme ? root.dataset.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches)
theme.onclick = () => {
  applyTheme(root.dataset.theme!=='dark')
  try { localStorage.theme=root.dataset.theme } catch {}
}

const menu = $('.menu')
function dismiss(el){
  if(el.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches)return
  el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(5px)'}],{duration:145,easing:'ease-out'})
}
const closeMenu = () => {
  if(menu.getAttribute('aria-expanded')==='true')dismiss($('#links'))
  menu.setAttribute('aria-expanded','false')
}
menu.onclick = () => menu.getAttribute('aria-expanded')==='true' ? closeMenu() : menu.setAttribute('aria-expanded','true')
for (const event of ['click','focusin']) document.addEventListener(event,e=>{
  if (!menu.contains(e.target) && (event==='click'||!$('#links').contains(e.target))) closeMenu()
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
const sections=[...document.querySelectorAll('main section[id],footer#contact')]
function current(){
  let hash='#work'
  if(location.pathname==='/'){
    const active=sections.filter(el=>el.getBoundingClientRect().top<=125).pop()
    hash=active ? '#'+active.id : '#home'
    if(['#archive','#writing'].includes(hash))hash='#work'
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)hash='#contact'
  }
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash===hash) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
current()
addEventListener('hashchange',current)
addEventListener('scroll',current,{passive:true})

const workFilter = $('.work-filters')
if (workFilter) {
  const cards = [...document.querySelectorAll('#work .grid article')]
  workFilter.addEventListener('click', e => {
    const button = e.target.closest('button[data-filter]')
    if (!button) return
    for (const option of workFilter.querySelectorAll('button[data-filter]')) option.setAttribute('aria-pressed', option === button)
    $('.grid').classList.add('filtered')
    for (const card of cards) card.hidden = button.dataset.filter !== 'All' && !card.dataset.categories.split('|').includes(button.dataset.filter)
  })
}

const archiveToggle = $('#archive-toggle')
if (archiveToggle) {
  const panel = $('#archive-panel')
  const setArchive = open => {
    archiveToggle.setAttribute('aria-expanded', open)
    if(!open)dismiss(panel)
    panel.hidden = !open
  }
  archiveToggle.onclick = () => setArchive(archiveToggle.getAttribute('aria-expanded') !== 'true')
  for (const link of document.querySelectorAll('a[href="#archive"]')) link.addEventListener('click', () => setArchive(true))
  const revealArchive = () => {
    if (location.hash === '#archive') setArchive(true)
  }
  addEventListener('hashchange', revealArchive)
  revealArchive()

  const search = $('#search')
  const category = $('#category')
  const params = new URLSearchParams(location.search)
  search.value=params.get('q')||''
  if([...category.options].some(o=>o.value===params.get('category')))category.value=params.get('category')
  if (search.value.trim() || category.value !== 'All') {
    setArchive(true)
  }
  function filter(event){
    let count=0
    for(const row of document.querySelectorAll('#results article')){
      const text=(row.dataset.tech+' '+row.textContent).toLowerCase()
      row.hidden=!(category.value==='All'||row.dataset.category===category.value)||!text.includes(search.value.toLowerCase().trim())
      if(!row.hidden)count++
    }
    $('#count').textContent=count+' project'+(count===1?'':'s')
    $('#empty').hidden=!!count
    const url=new URL(location.href)
    for(const [key,value] of [['q',search.value],['category',category.value==='All'?'':category.value]]){
      if(value)url.searchParams.set(key,value)
      else url.searchParams.delete(key)
    }
    // Keep a shared filter link pointed at the matching results.
    if(event.type==='input'||event.type==='change')url.hash='archive'
    if(url.href!==location.href)history.replaceState(null,'',url)
  }
  search.oninput=category.onchange=filter
  addEventListener('pageshow',filter)
}

$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('.email').href.slice(7))
    $('#feedback').textContent='Email copied'
  }catch{
    $('#feedback').textContent='Select and copy the email address above.'
  }
}
for(const button of document.querySelectorAll('.trace')){
  const list=button.previousElementSibling
  let timer
  button.onclick=()=>{
    clearTimeout(timer)
    const steps=[...list.children]
    function show(i){
      steps.forEach((el,j)=>el.classList.toggle('lit',j===i))
      if(i<steps.length)timer=setTimeout(()=>show(i+1),900)
    }
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)steps.forEach(el=>el.classList.toggle('lit'))
    else show(0)
  }
}
const images=[...document.querySelectorAll('.case .expand, figure a')]
if(images.length){
  const viewer=document.createElement('dialog')
  viewer.setAttribute('aria-label','Project images')
  viewer.innerHTML='<div><button>Previous</button><button>Zoom in</button><button>Next</button><button autofocus>Close</button></div><div class="pan"><img alt=""></div><p aria-live="polite"></p>'
  document.body.append(viewer)
  const [prev,zoom,next,close]=viewer.querySelectorAll('button')
  const photo=viewer.querySelector('img')
  let index=0
  function show(i){
    index=(i+images.length)%images.length
    const link=images[index]
    photo.src=link.href
    photo.alt=link.parentElement.querySelector('img').alt
    viewer.querySelector('p').textContent=(index+1)+' / '+images.length+' · '+photo.alt
    photo.classList.remove('large')
    zoom.textContent='Zoom in'
  }
  images.forEach((a,i)=>a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey)return
    e.preventDefault();a.focus({preventScroll:true});show(i);viewer.showModal()
  })
  zoom.onclick=()=>zoom.textContent=photo.classList.toggle('large')?'Fit':'Zoom in'
  prev.hidden=next.hidden=images.length===1
  prev.onclick=()=>show(index-1)
  next.onclick=()=>show(index+1)
  close.onclick=()=>viewer.close()
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight')show(index+1)
    if(e.key==='ArrowLeft')show(index-1)
  }
}
