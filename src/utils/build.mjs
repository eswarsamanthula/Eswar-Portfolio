import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n').trimEnd();
const projects = JSON.parse(read('src/data/projects.json'));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const render = (template, fields) => template.replace(/{{(\w+)}}/g, (_, key) => {
  assert(Object.hasOwn(fields, key), 'Missing field ' + key);
  return fields[key];
});

function project(item, index) {
  const featured = Boolean(item.image);
  const tags = escape(item.tags.join(' '));
  const links = item.links.map(({url, label}) => {
    assert.equal(new URL(url).protocol, 'https:');
    const style = featured ? ' class="doodle-button px-5 py-2 text-sm font-bold"' : '';
    return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer"${style}>${escape(label)}</a>`;
  }).join(featured ? '' : ' · ');
  const title = escape(item.title);
  const description = escape(item.description);
  if (!featured) return `<div class="doodle-border p-4" data-tags="${tags}"><b>${title}</b><p class="text-sm mt-1">${description}</p>${links}</div>`;

  const art = `<div class="flex justify-center"><img src="public/projects/${escape(item.image)}" alt="${escape(item.alt)}" width="260" height="260"></div>`;
  const body = `<div><div class="project-number project-number-anim">${String(index+1).padStart(2,'0')}</div>
<h3 class="text-3xl md:text-4xl font-bold handwritten mt-2">${title}</h3>
<p class="text-base md:text-lg mt-4" style="color:var(--fg-muted)">${description}</p>
<p class="text-sm mt-4 font-medium" style="color:var(--fg-muted)">Tech: ${escape(item.tech)}</p>
<details class="mt-3"><summary class="handwritten cursor-pointer">Problem, approach &amp; features</summary><p class="text-sm mt-2" style="color:var(--fg-muted)">${escape(item.details)}</p></details>
<button type="button" class="filter-btn project-modal-trigger mt-3">More details</button>
<div class="flex flex-wrap gap-3 mt-5">${links}</div></div>`;
  const alternate = index % 2;
  return `<div class="project-row${alternate ? ' project-row-alt' : ''} mb-16 reveal" data-tags="${tags}">${alternate ? art + body : body + art}</div>`;
}

const component = name => read('src/components/' + name + '.html');
const page = render(read('src/pages/index.html'), {
  styles: read('src/styles/main.css'),
  script: read('src/utils/main.js'),
  nav: component('nav'),
  footer: component('footer'),
  projects: render(component('projects'), {
    count: projects.length,
    featured: projects.filter(p => p.image).map(project).join('\n'),
    cards: projects.filter(p => !p.image).map(project).join('\n')
  })
}) + '\n';

assert.equal(page.match(/data-tags="/g).length, projects.length);
assert.equal(new Set(projects.map(p => p.title)).size, projects.length);
for (const [, file] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (file.startsWith('#')) assert(page.includes('id="' + file.slice(1) + '"'), file);
  else if (!file.includes(':')) assert(existsSync(file), file);
}
for (const icon of JSON.parse(read('manifest.json')).icons) assert(existsSync(icon.src));
if (process.argv.includes('--check')) {
  assert(read('index.html') === page.trimEnd(), 'Rebuild index.html');
  assert(readFileSync('resume.pdf').equals(readFileSync('public/resume.pdf')));
} else {
  writeFileSync('index.html', page);
  copyFileSync('public/resume.pdf', 'resume.pdf');
}
console.log('Validated', projects.length, 'projects and local page links.');
