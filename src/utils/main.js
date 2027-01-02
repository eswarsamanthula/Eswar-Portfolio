const $ = selector => document.querySelector(selector)
const root = document.documentElement
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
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
    if(hash==='#about' && location.hash!=='#about')hash='#home'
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
const workGallery = $('#work-grid')
if (workFilter && workGallery) {
  const cards = [...workGallery.querySelectorAll('article')]
  const prev = $('.work-prev')
  const next = $('.work-next')
  const progress = $('.work-progress')
  const bar = progress?.querySelector('span')
  const position = $('.work-position')
  const visibleCards = () => cards.filter(card => !card.hidden)
  const cardPos = card => card.getBoundingClientRect().left - workGallery.getBoundingClientRect().left + workGallery.scrollLeft
  let queued = false
  function update() {
    queued = false
    const max = Math.max(0, workGallery.scrollWidth - workGallery.clientWidth)
    const x = Math.max(0, Math.min(max, workGallery.scrollLeft))
    if (prev) prev.disabled = max < 1 || x < 1
    if (next) next.disabled = max < 1 || x >= max - 1
    if (position) {
      const list = visibleCards()
      const index = Math.max(0, list.findIndex(card => cardPos(card) + card.getBoundingClientRect().width > x + 1))
      position.textContent = list.length ? (index + 1) + ' / ' + list.length : '0 / 0'
    }
    if (progress && bar) {
      const track = progress.clientWidth
      const width = Math.max(18, Math.round(track * (max > 0 ? workGallery.clientWidth / workGallery.scrollWidth : 1)))
      bar.style.width = width + 'px'
      bar.style.transform = 'translateX(' + (max > 0 ? (x / max) * Math.max(0, track - width) : 0) + 'px)'
      progress.setAttribute('aria-valuenow', max > 0 ? Math.round(x / max * 100) : 0)
    }
  }
  const schedule = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }
  function scrollToCard(dir) {
    const list = visibleCards()
    if (!list.length) return
    const x = workGallery.scrollLeft
    const target = dir > 0
      ? list.find(card => cardPos(card) > x + 2)
      : [...list].reverse().find(card => cardPos(card) < x - 2)
    if (!target) return
    const max = Math.max(0, workGallery.scrollWidth - workGallery.clientWidth)
    workGallery.scrollTo({
      left: Math.max(0, Math.min(max, cardPos(target))),
      behavior: reduceMotion.matches ? 'auto' : 'smooth'
    })
  }
  workFilter.addEventListener('click', e => {
    const button = e.target.closest('button[data-filter]')
    if (!button) return
    for (const option of workFilter.querySelectorAll('button[data-filter]')) option.setAttribute('aria-pressed', option === button)
    workGallery.classList.add('filtered')
    for (const card of cards) card.hidden = button.dataset.filter !== 'All' && !card.dataset.categories.split('|').includes(button.dataset.filter)
    workGallery.scrollLeft = 0
    update()
    requestAnimationFrame(update)
  })
  prev?.addEventListener('click', () => scrollToCard(-1))
  next?.addEventListener('click', () => scrollToCard(1))
  workGallery.addEventListener('keydown', e => {
    if (e.target !== workGallery) return
    if (e.key === 'ArrowLeft' && prev && !prev.disabled) {
      e.preventDefault()
      scrollToCard(-1)
    } else if (e.key === 'ArrowRight' && next && !next.disabled) {
      e.preventDefault()
      scrollToCard(1)
    }
  })
  workGallery.addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
    const max = workGallery.scrollWidth - workGallery.clientWidth
    if (max <= 0) return
    let delta = e.deltaY
    if (e.deltaMode === 1) delta *= 16
    else if (e.deltaMode === 2) delta *= workGallery.clientHeight
    if ((delta < 0 && workGallery.scrollLeft <= 0) || (delta > 0 && workGallery.scrollLeft >= max - 0.5)) return
    e.preventDefault()
    workGallery.scrollLeft += delta
  }, {passive: false})
  let drag = null
  let suppressClick = false
  let clickTimer
  workGallery.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.isPrimary) return
    if (e.target.closest('a,button,input,select,textarea')) return
    drag = {id: e.pointerId, x: e.clientX, left: workGallery.scrollLeft, moved: false}
    workGallery.classList.add('dragging')
    workGallery.setPointerCapture?.(e.pointerId)
  })
  workGallery.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    if (!drag.moved && Math.abs(dx) < 5) return
    drag.moved = true
    workGallery.scrollLeft = drag.left - dx
  })
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return
    const moved = drag.moved
    drag = null
    workGallery.classList.remove('dragging')
    if (workGallery.hasPointerCapture?.(e.pointerId)) workGallery.releasePointerCapture(e.pointerId)
    if (moved) {
      suppressClick = true
      clearTimeout(clickTimer)
      clickTimer = setTimeout(() => suppressClick = false, 80)
    }
  }
  workGallery.addEventListener('pointerup', endDrag)
  workGallery.addEventListener('pointercancel', endDrag)
  workGallery.addEventListener('lostpointercapture', e => {
    if (drag && e.pointerId === drag.id) endDrag(e)
  })
  workGallery.addEventListener('click', e => {
    if (!suppressClick) return
    suppressClick = false
    e.preventDefault()
    e.stopPropagation()
  }, true)
  workGallery.addEventListener('dragstart', e => {
    if (e.target.closest('img,picture')) e.preventDefault()
  })
  workGallery.addEventListener('scroll', schedule, {passive: true})
  addEventListener('resize', schedule)
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(workGallery)
  update()
  requestAnimationFrame(update)
}

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=<>/?'
  function decode(el) {
    if (el.dataset.decoded) return
    el.dataset.decoded = '1'
    const overlay = el.cloneNode(true)
    overlay.className = 'cipher-overlay'
    overlay.setAttribute('aria-hidden', 'true')
    const nodes = []
    const walker = document.createTreeWalker(overlay, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.parentElement?.closest('.h-num') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    })
    while (walker.nextNode()) nodes.push([walker.currentNode, walker.currentNode.nodeValue])
    const total = nodes.reduce((n, [, text]) => n + text.length, 0)
    el.classList.add('cipher-running')
    el.append(overlay)
    const start = performance.now()
    const duration = 1000
    function finish() {
      overlay.remove()
      el.classList.remove('cipher-running')
    }
    function step(now) {
      if (reduceMotion.matches) { finish(); return }
      const progress = Math.min(1, (now - start) / duration)
      const shown = Math.floor(progress * total)
      let i = 0
      for (const [node, text] of nodes) {
        let out = ''
        for (const ch of text) {
          out += ch === ' ' || ch === '.' ? ch : i < shown ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]
          i++
        }
        node.nodeValue = out
      }
      if (progress < 1) requestAnimationFrame(step)
      else finish()
    }
    requestAnimationFrame(step)
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      observer.unobserve(entry.target)
      decode(entry.target)
    }
  }, {threshold: .35})
  for (const el of document.querySelectorAll('.cipher-text')) observer.observe(el)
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
