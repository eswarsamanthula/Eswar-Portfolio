// ── Theme ──────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const sunIcon     = document.getElementById('sunIcon');
const moonIcon    = document.getElementById('moonIcon');
const html        = document.documentElement;

function applyTheme(dark) {
    if (dark) {
        html.classList.add('dark');
        document.body.classList.add('dark');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        html.classList.remove('dark');
        document.body.classList.remove('dark');
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
}
const saved = localStorage.getItem('theme') || 'light';
applyTheme(saved === 'dark');

themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ── Time greeting ──────────────────────────────────────
(function() {
    const el = document.getElementById('timeGreeting');
    if (!el) return;
    const h = new Date().getHours();
    const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format();
    el.textContent = `${greet} — it's ${time} where you are 👋`;
})();

// ── Reading progress ──────────────────────────────────
window.addEventListener('scroll', () => {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
}, { passive: true });

// ── Mobile menu ────────────────────────────────────────
const mobileBtn   = document.getElementById('mobile-menu-button');
const mobileMenu  = document.getElementById('mobile-menu');
const menuOpen    = document.getElementById('menu-open');
const menuClose   = document.getElementById('menu-close');

mobileBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', !isOpen);
    mobileMenu.classList.toggle('hidden', isOpen);
    menuOpen.classList.toggle('hidden', !isOpen);
    menuClose.classList.toggle('hidden', isOpen);
    mobileBtn.setAttribute('aria-expanded', String(!isOpen));
    mobileBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
});

mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenu.classList.add('hidden');
        menuOpen.classList.remove('hidden');
        menuClose.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Open navigation menu');
    });
});

// ── Throttled scroll handler (parallax + navbar + scroll-top) ──
let lastScroll = 0;
const navbar = document.getElementById('navbar');
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            const cur = window.pageYOffset;
            document.querySelectorAll('.parallax-svg').forEach(el => {
                const rect = el.getBoundingClientRect();
                const speed = parseFloat(el.dataset.speed) || 0.05;
                el.style.transform = `translateY(${rect.top * speed}px)`;
            });
            navbar.style.transform = (cur > lastScroll && cur > 80) ? 'translateY(-120%)' : 'translateY(0)';
            lastScroll = cur;
            document.getElementById('scrollTop').classList.toggle('show', cur > 400);
            ticking = false;
        });
        ticking = true;
    }
});

// ── Intersection observers ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

        const revealObs = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    setTimeout(() => e.target.classList.add('visible'), parseInt(e.target.dataset.delay) || 0);
                    revealObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 }) : null;
        document.querySelectorAll('.reveal, .project-number-anim').forEach(el => {
            if (revealObs) revealObs.observe(el); else el.classList.add('visible');
        });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
    });

    // ── Active nav-link highlighting ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    if ('IntersectionObserver' in window) {
        const navObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
            });
        }, { threshold: 0.3 });
        sections.forEach(s => navObs.observe(s));
    }

    // ── Project details modal ──
    const modal = document.getElementById('projectModal');
    let modalTrigger = null;
    function closeProjectModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        modalTrigger?.focus();
    }
    document.querySelectorAll('.project-modal-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const row = trigger.closest('.project-row');
            modalTrigger = trigger;
            document.getElementById('modalTitle').textContent = row.querySelector('h3').textContent;
            document.getElementById('modalDesc').textContent = row.querySelector('p[style*="color:var(--fg-muted)"]').textContent;
            document.getElementById('modalDetails').textContent = row.querySelector('details p').textContent;
            document.getElementById('modalTech').textContent = row.querySelector('p.font-medium').textContent;
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.getElementById('modalClose').focus();
        });
    });
    document.getElementById('modalClose').addEventListener('click', closeProjectModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal(); });

    // ── Project filter ──
    const filterBtns = document.querySelectorAll('#filter-bar [data-filter]');
    const projectRows = document.querySelectorAll('#projects [data-tags]');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.dataset.filter) return;
            const tag = btn.dataset.filter;
            filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            projectRows.forEach(row => {
                const tags = (row.dataset.tags || '').split(' ');
                const match = tag === 'all' || tags.includes(tag);
                row.classList.toggle('filter-hidden', !match);
                if (match && row.classList.contains('project-row')) { row.classList.add('reveal', 'visible'); revealObs?.observe(row); }
            });
            const more = document.querySelector('.secondary-projects');
            more.hidden = !more.querySelector('[data-tags]:not(.filter-hidden)');
            const count = document.querySelectorAll('#projects [data-tags]:not(.filter-hidden)').length;
            document.getElementById('filter-status').textContent = tag === 'all'
                ? 'Showing all ' + count + ' projects'
                : 'Showing ' + count + ' of ' + projectRows.length + ' projects';
        });
    });

});

// ── Preloader ─────────────────────────────────────────
function revealContent() { document.getElementById('preloader')?.classList.add('loaded'); }
window.addEventListener('load', () => { setTimeout(revealContent, 250); }, { once: true });
setTimeout(revealContent, 700); // Never wait on external scripts or the full load event.

// ── Copy email to clipboard ──────────────────────────
document.getElementById('copyEmailBtn').addEventListener('click', function() {
    navigator.clipboard.writeText('eswarsamanthula@gmail.com').then(() => {
        const tip = document.getElementById('copyEmailTip');
        this.classList.add('copied');
        tip.style.opacity = '1';
        setTimeout(() => { tip.style.opacity = '0'; this.classList.remove('copied'); }, 2000);
    });
});

// ── Konami code easter egg ───────────────────────────
(function() {
    const keys = [];
    const code = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';
    document.addEventListener('keydown', e => {
        keys.push(e.key);
        if (keys.length > code.length) keys.shift();
        if (keys.join('') === code) {
            document.querySelectorAll('.doodle-star').forEach(s => {
                s.style.animationDuration = '0.5s';
                s.style.opacity = '1';
            });
            document.querySelector('.handwritten.text-6xl')?.animate([
                { transform: 'scale(1) rotate(0deg)', opacity: 1 },
                { transform: 'scale(1.3) rotate(360deg)', opacity: 0.2 },
                { transform: 'scale(1) rotate(720deg)', opacity: 1 }
            ], { duration: 1500, easing: 'ease-out' });
        }
    });
})();

// ── Command palette (Cmd+K) ──────────────────────────
const cmdPalette = document.getElementById('cmdPalette');
const cmdInput = document.getElementById('cmdInput');
const cmdResults = document.getElementById('cmdResults');
const commands = [
    { label: 'Go to Projects', emoji: '📁', action: () => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to About', emoji: '👤', action: () => document.getElementById('about').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to Contact', emoji: '✉️', action: () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Go to Build Log', emoji: '📝', action: () => document.getElementById('build-log').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'View Resume', emoji: '📄', action: () => window.open('public/resume.pdf', '_blank') },
    { label: 'Toggle Theme', emoji: '🌓', action: () => themeToggle.click() },
    { label: 'Email Me', emoji: '📬', action: () => window.location.href = 'mailto:eswarsamanthula@gmail.com' },
    { label: 'Scroll to Top', emoji: '⬆️', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
];
function renderCmd(filter) {
    const q = (filter || '').toLowerCase();
    cmdResults.innerHTML = commands.filter(c => !q || c.label.toLowerCase().includes(q)).map(c =>
        `<div class="cmd-item" data-cmd="${c.label}"><span class="emoji">${c.emoji}</span>${c.label}</div>`
    ).join('');
    cmdResults.querySelectorAll('.cmd-item').forEach(el => {
        el.addEventListener('click', () => {
            const cmd = commands.find(c => c.label === el.dataset.cmd);
            if (cmd) { cmd.action(); cmdPalette.classList.remove('open'); }
        });
    });
    const first = cmdResults.querySelector('.cmd-item');
    if (first) first.classList.add('highlighted');
}
cmdInput.addEventListener('input', () => renderCmd(cmdInput.value));
cmdInput.addEventListener('keydown', e => {
    const items = cmdResults.querySelectorAll('.cmd-item');
    const idx = [...items].findIndex(i => i.classList.contains('highlighted'));
    if (e.key === 'ArrowDown' && idx < items.length - 1) { items[idx]?.classList.remove('highlighted'); items[idx + 1]?.classList.add('highlighted'); e.preventDefault(); }
    if (e.key === 'ArrowUp' && idx > 0) { items[idx]?.classList.remove('highlighted'); items[idx - 1]?.classList.add('highlighted'); e.preventDefault(); }
    if (e.key === 'Enter' && items[idx]) { items[idx].click(); e.preventDefault(); }
});
document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        cmdPalette.classList.toggle('open');
        if (cmdPalette.classList.contains('open')) { renderCmd(''); cmdInput.value = ''; setTimeout(() => cmdInput.focus(), 100); }
    }
});
cmdPalette.addEventListener('click', e => { if (e.target === cmdPalette) cmdPalette.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cmdPalette.classList.remove('open'); });

// ── Keyboard shortcuts ──────────────────────────────
const keyCheat = document.getElementById('keyCheat');
document.addEventListener('keydown', e => {
    if (e.key === '?' && !e.metaKey && !e.ctrlKey && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        keyCheat.classList.toggle('open');
    }
    if (e.key === 't' && !e.metaKey && !e.ctrlKey && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        themeToggle.click();
    }
    if (e.key === 'r' && !e.metaKey && !e.ctrlKey && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        const r = document.querySelector('.resume-btn');
        if (r && r.style.display !== 'none') r.click();
    }
});
keyCheat.addEventListener('click', e => { if (e.target === keyCheat) keyCheat.classList.remove('open'); });

// ── Service worker registration ─────────────────────
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}

// ── EmailJS ──────────────────────────────────────────
// Verify EmailJS dashboard has domain restriction + rate limiting enabled,
// since service ID and public key are visible in the client-side source.
(function() {
    if (window.emailjs) emailjs.init('q8c1AgavyQtt8aPYS');
})();

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('cf-send');
    const status = document.getElementById('cf-status');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    status.classList.add('hidden');
    if (!this.reportValidity()) { btn.disabled = false; btn.textContent = orig; return; }

    const params = {
        user_name: document.getElementById('cf-name').value,
        user_email: document.getElementById('cf-email').value,
        reply_to: document.getElementById('cf-email').value,
        message: document.getElementById('cf-message').value
    };
    if (!window.emailjs) {
        status.textContent = 'Email service unavailable. Please email eswarsamanthula@gmail.com directly.';
        status.className = 'text-sm font-medium';
        status.classList.remove('hidden');
        btn.disabled = false;
        btn.textContent = orig;
        return;
    }
    emailjs.send('service_4i3nbxz', 'template_gaz6a83', params)
        .then(() => {
            status.textContent = '✅ Message sent! I\'ll get back to you soon.';
            status.className = 'text-sm font-medium';
            status.style.color = 'var(--fg-muted)';
            status.classList.remove('hidden');
            document.getElementById('contact-form').reset();
        })
        .catch((err) => {
            console.error('EmailJS error:', err);
            status.textContent = '⚠️ Message could not be sent. Please email eswarsamanthula@gmail.com directly.';
            status.className = 'text-sm font-medium';
            status.style.color = 'var(--fg-muted)';
            status.classList.remove('hidden');
        })
        .finally(() => {
            btn.textContent = orig;
            btn.disabled = false;
        });
});
