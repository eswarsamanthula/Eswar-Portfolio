"""Run against a built site. Set BASE_URL for production and SNAPSHOT_DIR for captures."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, json, sys
root=Path(__file__).resolve().parents[1]
url=os.getenv('BASE_URL','http://127.0.0.1:5693/')
shots=Path(os.getenv('SNAPSHOT_DIR','brag-output'))
shots.mkdir(exist_ok=True,parents=True)
projects=json.loads((root/'src/data/projects.json').read_text('utf8'))
manifest=json.loads((root/'public/media/manifest.json').read_text('utf8'))
assert all(a['bytes']<2000000 for p in manifest['projects'] for a in p['assets'] if a['path'].endswith(('.webm','.mp4')))
assert (root/'index.html').stat().st_size<40000
def suite(browser,name):
    page=browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(15000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append(r.url) if r.status>=400 and not r.url.endswith(('.mp4','.webm')) else None)
    def visit(path):
        assert page.goto(url+path).status==200
        page.evaluate('document.fonts.ready')
        page.evaluate("document.images.length && [...document.images].forEach(i=>i.loading='eager')")
        page.wait_for_function("[...document.images].filter(i=>i.hasAttribute('src')).every(i=>i.complete&&i.naturalWidth>0)")
    def size(w):
        page.set_viewport_size(dict(width=w,height=900))
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,page.url)
    visit('')
    assert page.locator('#skills dt').count()==9 and page.locator('#skills dd').count()==9
    assert 'Python, JavaScript, TypeScript' in page.locator('#skills').inner_text()
    assert page.locator('#skills .tools, #skills video, #skills button').count()==0
    assert page.evaluate("!performance.getEntriesByType('resource').some(r=>/mp4|webm/.test(r.name))")
    for w in (320,375,390,430,768,1024,1280,1440,1920):
        size(w)
        page.wait_for_function('w=>innerWidth===w',arg=w)
        if w in [390,1440] and name=='chrome':
            for theme in ['light','dark']:
                page.wait_for_timeout(350)
                page.screenshot(path=shots/f'{theme}-{w}.png')
                page.click('.theme')
    if os.getenv('AXE'):
        page.add_script_tag(path=os.environ['AXE'])
        assert not page.evaluate("async()=> (await axe.run()).violations.map(v=>v.id)")
    size(390)
    page.click('.menu');page.keyboard.press('Escape')
    assert not page.is_visible('nav')
    size(1440)
    for f in page.locator('.work-filters button').all():
        f.click()
        assert f.get_attribute('aria-pressed')=='true'
        assert page.locator('.grid article:visible').count()>0
    page.click('button[data-filter="All"]')
    page.click('#archive-toggle');page.fill('#search','calc')
    assert page.locator('#results article:visible').count()==1
    page.reload();page.wait_for_selector('#archive-panel');page.fill('#search','')
    assert page.locator('#results article:visible').count()==10
    for v in page.locator('video').all():
        box=v.locator('..')
        box.evaluate("e=>e.scrollIntoView({block:'center'})")
        box.locator('.play').click()
        try:
            page.wait_for_function('v=>v.readyState>=2&&v.parentNode.classList.contains("playing")&&v.currentTime>.1&&!v.paused&&v.muted',arg=v.element_handle())
        except Exception:
            print(name,'codec failure',v.get_attribute('data-src'),v.evaluate('v=>v.error?.message'))
            raise
        print(name,v.get_attribute('data-src'),flush=True)
        box.locator('input').evaluate("e=>{e.value=55;e.dispatchEvent(new Event('input'))}")
        page.wait_for_function('v=>v.currentTime>2',arg=v.element_handle())
        box.locator('.restart').click()
        page.wait_for_function('v=>v.currentTime<2 && !v.seeking',arg=v.element_handle())
        box.locator('.play').click()
        assert v.evaluate('v=>v.paused')
    print(name,'home, filters, archive, playback, seek and replay passed',flush=True)
    for d in projects:
        if not d.get('problem'):continue
        visit('work/'+d['slug']+'/')
        for w in [320,375,390,430,768,1024,1280,1440,1920]:size(w)
        page.click('.expand');page.keyboard.press('ArrowRight')
        page.click('dialog button:nth-child(2)');page.keyboard.press('Escape')
        assert page.evaluate("document.activeElement.matches('.expand')")
        page.click('.trace');assert page.locator('.lit').count()>0
        if name=='chrome' and d['slug']=='thfsa':
            page.evaluate('scrollTo(0,0)')
            page.screenshot(path=shots/'case.png',full_page=True)
        if os.getenv('AXE'):
            page.add_script_tag(path=os.environ['AXE'])
            issues=page.evaluate("async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes[0].target])")
            assert not issues,issues
    assert not errors,errors
    print(name,'eight routes, images, zoom, focus, flow, no overflow or page errors passed',flush=True)
with sync_playwright() as pw:
    for name in sys.argv[1:] or ['chrome','firefox','webkit']:
        b=pw.chromium.launch(channel='chrome') if name=='chrome' else getattr(pw,name).launch()
        try:suite(b,name)
        finally:b.close()
