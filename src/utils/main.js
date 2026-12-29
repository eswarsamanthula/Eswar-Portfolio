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
const closeMenu = () => menu.setAttribute('aria-expanded','false')
menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true')
for (const event of ['click','focusin']) document.addEventListener(event,e=>{
  if (!menu.contains(e.target) && (event==='click'||!$('#links').contains(e.target))) closeMenu()
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}
})
function current(){
  const hash = location.pathname==='/' ? location.hash||'#home' : '#work'
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash===hash) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
current()
addEventListener('hashchange',current)

const workFilter = $('.work-filters')
if (workFilter) {
  const cards = [...document.querySelectorAll('#work .grid article')]
  workFilter.addEventListener('click', e => {
    const button = e.target.closest('button[data-filter]')
    if (!button) return
    for (const option of workFilter.querySelectorAll('button[data-filter]')) option.setAttribute('aria-pressed', option === button)
    for (const card of cards) card.hidden = button.dataset.filter !== 'All' && !card.dataset.categories.split('|').includes(button.dataset.filter)
  })
}

const archiveToggle = $('#archive-toggle')
if (archiveToggle) {
  const panel = $('#archive-panel')
  const setArchive = open => {
    archiveToggle.setAttribute('aria-expanded', open)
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
for(const video of document.querySelectorAll('video')){
  const box=video.parentElement
  const area=box.closest('.grid article')||box
  const button=box.querySelector('button')
  const label=button.ariaLabel.slice(5)
  const formats=/Chrome|Chromium|Edg|CriOS/.test(navigator.userAgent) ? ['mp4','webm'] : ['webm','mp4']
  let index=0, wanted=false, trying=false
  const pause=()=>{
    wanted=false
    trying=false
    video.pause()
    box.classList.remove('playing')
    button.textContent='▶ Play'
    button.ariaLabel='Play '+label
  }
  const play=()=>{
    if(button.hidden)return
    wanted=true
    trying=true
    video.muted=true
    if(!video.getAttribute('src'))video.src=video.dataset.src+'.'+formats[index]
    button.ariaLabel='Pause '+label
    button.textContent='Ⅱ Pause'
    const started=video.play()
    started?.catch(error=>{
      if(error.name==='NotAllowedError'&&trying)pause()
    })
  }
  video.onplaying=()=>{if(wanted)box.classList.add('playing')}
  video.onerror=()=>{
    if(!trying)return
    trying=false
    wanted=false
    if(++index===formats.length){
      pause()
      button.hidden=true
      box.querySelector('[role=status]').textContent='Preview unavailable'
    }else{
      video.removeAttribute('src')
      play()
    }
  }
  const auto=()=>{if(!reduce.matches&&!navigator.connection?.saveData)play()}
  area.onpointerenter=e=>{if(e.pointerType==='mouse' && hover.matches)auto()}
  area.onpointerleave=e=>{if(e.pointerType==='mouse' && hover.matches)pause()}
  area.addEventListener('focusin',()=>{
    if(!keyboard)return
    const bounds=box.getBoundingClientRect()
    if(bounds.bottom<100||bounds.top>innerHeight)box.scrollIntoView({behavior:'instant',block:'center'})
    auto()
  })
  area.addEventListener('focusout',e=>{if(!area.contains(e.relatedTarget))pause()})
  button.onclick=()=>wanted?pause():play()
  new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)pause()}).observe(box)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  reduce.addEventListener('change',pause)
}


