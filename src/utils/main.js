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

let keyboard = false
document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboard=true},true)
document.addEventListener('pointerdown',()=>keyboard=false,true)
const hover = matchMedia('(any-hover: hover)')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const videos=[...document.querySelectorAll('video')]
for(const video of videos){
  const box=video.parentElement
  const area=box.closest('.grid article')||box
  const button=box.querySelector('button')
  const label=button.getAttribute('aria-label').slice(5)
  let tools,progress,status,loading,stalled
  let index=0,wanted=false,trying=false
  const formats=/AppleWebKit|Chrome|Chromium|Edg|CriOS/.test(navigator.userAgent) ? ['mp4','webm'] : ['webm','mp4']
  const clearLoading=()=>{if(!status)return;clearTimeout(loading);clearTimeout(stalled);status.textContent=''}
  const waiting=()=>{if(!status)return;clearTimeout(loading);loading=setTimeout(()=>{if(wanted)status.textContent='Loading preview…'},650)}
  const pause=()=>{
    if(!wanted && !trying && video.paused)return
    clearLoading()
    wanted=false
    trying=false
    video.pause()
    box.classList.remove('playing')
    button.textContent='▶ Play'
    button.ariaLabel='Play '+label
  }
  const play=()=>{
    if(button.hidden)return
    for(const other of videos)if(other!==video)other.dispatchEvent(new Event('stoppreview'))
    waiting()
    wanted=true
    trying=true
    video.muted=true
    if(!video.getAttribute('src'))video.src=video.dataset.src+'.'+formats[index]
    button.ariaLabel='Pause '+label
    button.textContent='Ⅱ Pause'
    stalled=setTimeout(()=>{if(trying && video.readyState<2)video.onerror()},6000)
    const started=video.play()
    started?.catch(error=>{
      if(error.name==='NotAllowedError'&&trying)pause()
    })
  }
  const ensure=()=>{
    if(tools)return
    tools=$('#media-tools').content.firstElementChild.cloneNode(true)
    box.append(tools)
    progress=tools.querySelector('input')
    status=box.querySelector('[role=status]')
    video.onwaiting=waiting
    video.ontimeupdate=()=>{if(video.duration)progress.value=100*video.currentTime/video.duration}
    progress.oninput=()=>{if(video.duration)video.currentTime=progress.value*video.duration/100}
    tools.querySelector('.restart').onclick=()=>{video.currentTime=0;play()}
    tools.querySelector('.full').onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen()
        else if(box.requestFullscreen)await box.requestFullscreen()
        else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()
        else throw Error()
      }catch{status.textContent='Fullscreen unavailable'}
    }
    video.addEventListener('stoppreview',pause)
    video.onplaying=()=>{
      clearLoading()
      if(wanted){box.classList.add('playing');tools.hidden=false}
    }
    video.onerror=()=>{
      if(!trying)return
      trying=false
      wanted=false
      if(++index===formats.length){
        wanted=true
        pause()
        button.hidden=true;tools.hidden=true
        box.querySelector('[role=status]').textContent='Preview unavailable'
      }else{
        video.removeAttribute('src')
        play()
      }
    }
    new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(box)
    document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
    reduce.addEventListener('change',pause)
  }
  const auto=()=>{if(!reduce.matches&&!navigator.connection?.saveData){ensure();play()}}
  area.onpointerenter=e=>{if(e.pointerType==='mouse' && hover.matches)auto()}
  area.onpointerleave=e=>{if(e.pointerType==='mouse' && hover.matches && !document.fullscreenElement)pause()}
  area.addEventListener('focusin',e=>{
    if(!keyboard||tools?.contains(e.target)||area.contains(e.relatedTarget))return
    const bounds=box.getBoundingClientRect()
    if(bounds.bottom<100||bounds.top>innerHeight)box.scrollIntoView({behavior:'instant',block:'center'})
    auto()
  })
  area.addEventListener('focusout',e=>{if(!area.contains(e.relatedTarget))pause()})
  button.onclick=()=>{ensure();wanted?pause():play()}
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
    if(reduce.matches)steps.forEach(el=>el.classList.toggle('lit'))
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
