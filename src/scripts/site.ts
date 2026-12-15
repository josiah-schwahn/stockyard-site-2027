// Site-wide behavior. Bundled by Astro (one small module, no jQuery / webflow.js / GSAP).
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Video modal (event delegation: registered once, survives page transitions) ---------- */
function modal() {
  return document.querySelector<HTMLDialogElement>('dialog.sy-video-modal');
}
function openVideo(url: string, title: string) {
  const dlg = modal();
  if (!dlg || !url) return;
  const frame = dlg.querySelector('.sy-video-frame')!;
  frame.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.src = url;
  iframe.title = title || 'Stockyard video';
  iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  iframe.allowFullscreen = true;
  frame.appendChild(iframe);
  dlg.showModal();
  document.documentElement.classList.add('sy-modal-open');
}
function closeVideo() {
  const dlg = modal();
  if (!dlg?.open) return;
  dlg.classList.add('is-closing');
  setTimeout(() => {
    dlg.close();
    dlg.classList.remove('is-closing');
    dlg.querySelector('.sy-video-frame')!.innerHTML = '';
    document.documentElement.classList.remove('sy-modal-open');
  }, reduceMotion() ? 0 : 250);
}
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const opener = t.closest<HTMLElement>('[data-video]');
  if (opener && opener.dataset.video) {
    e.preventDefault();
    openVideo(opener.dataset.video, opener.dataset.videoTitle || '');
    return;
  }
  if (t.closest('[data-video-close]') || t.matches('dialog.sy-video-modal')) closeVideo();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal()?.open) { e.preventDefault(); closeVideo(); }
  const t = e.target as HTMLElement;
  if ((e.key === 'Enter' || e.key === ' ') && t?.matches?.('[data-video][role="button"]')) { e.preventDefault(); t.click(); }
});

/* ---------- Scroll reveals ---------- */
let io: IntersectionObserver | null = null;
function setupReveals() {
  io?.disconnect();
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (reduceMotion() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io!.unobserve(en.target); }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach((el) => io!.observe(el));
}

/* ---------- Word-split headline reveal (replaces GSAP + SplitType on About) ---------- */
function splitWords() {
  document.querySelectorAll<HTMLElement>('[data-split]:not([data-split-done])').forEach((el) => {
    const words = (el.textContent || '').trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent!.trim());
    el.innerHTML = words.map((w, i) => `<span class="sy-w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    el.setAttribute('data-split-done', '');
  });
}

/* ---------- Hero parallax ---------- */
let rafId = 0;
function onScroll() {
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--sy-scroll', String(Math.min(window.scrollY, 1200)));
  });
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Work grid filter ---------- */
function setupFilter() {
  const root = document.querySelector<HTMLElement>('[data-work-filter]');
  if (!root) return;
  const buttons = root.querySelectorAll<HTMLButtonElement>('button[data-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-disciplines]');
  const empty = document.querySelector<HTMLElement>('[data-work-empty]');
  const apply = (f: string, push = true) => {
    let shown = 0;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    cards.forEach((c, i) => {
      const match = f === 'all' || (c.dataset.disciplines || '').split(' ').includes(f);
      c.hidden = !match;
      if (match) { c.style.setProperty('--i', String(shown++)); c.classList.remove('is-in'); requestAnimationFrame(() => c.classList.add('is-in')); }
    });
    if (empty) empty.hidden = shown > 0;
    if (push) {
      const u = new URL(location.href);
      f === 'all' ? u.searchParams.delete('d') : u.searchParams.set('d', f);
      history.replaceState(history.state, '', u);
    }
  };
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter!)));
  const initial = new URL(location.href).searchParams.get('d');
  if (initial && root.querySelector(`[data-filter="${CSS.escape(initial)}"]`)) apply(initial, false);
}

/* ---------- Newsletter (Kit) ---------- */
function setupNewsletter() {
  document.querySelectorAll<HTMLFormElement>('form.sy-newsletter:not([data-ready])').forEach((form) => {
    form.dataset.ready = '';
    const msg = form.querySelector<HTMLElement>('.sy-form-msg')!;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.dataset.configured !== 'true') {
        msg.textContent = 'Signup opens soon. Email studio@stockyardvfx.com to join now.';
        return;
      }
      msg.textContent = 'Saddling up…';
      try {
        await fetch(form.action, { method: 'POST', body: new FormData(form), mode: 'no-cors' });
        msg.textContent = 'You’re on the list. See you next quarter.';
        form.reset();
      } catch {
        msg.textContent = 'Something went wrong. Try again or email studio@stockyardvfx.com.';
      }
    });
  });
}

function init() {
  splitWords();
  setupReveals();
  setupFilter();
  setupNewsletter();
  onScroll();
}
document.addEventListener('astro:page-load', init);
