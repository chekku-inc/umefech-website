/*
 * Motion for the clinic page: letter morphs, depth on scroll, pinned scenes, the film, the gallery
 * and the dialogs. It only touches markup rendered by ClinicSite. Every listener ends with `signal`.
 */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (t: number) => t * t * (3 - 2 * t);

const one = <T extends HTMLElement>(selector: string, root: ParentNode = document) => {
  const node = root.querySelector<T>(selector);
  if (!node) throw new Error(`Missing ${selector}`);
  return node;
};
const all = <T extends HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)];

/*
 * Safari only plays a video when the server answers byte ranges, and M8 sends whole files. When a
 * video cannot start from its address, it is downloaded and played from memory.
 */
const loading = new WeakMap<HTMLVideoElement, Promise<void>>();
function fromMemory(video: HTMLVideoElement, signal: AbortSignal) {
  let ready = loading.get(video);
  if (!ready) {
    ready = fetch(video.currentSrc || video.src, { signal }).then(async response => {
      if (!response.ok) throw new Error(`Video answered ${response.status}`);
      const url = URL.createObjectURL(new Blob([await response.arrayBuffer()], { type: 'video/mp4' }));
      signal.addEventListener('abort', () => URL.revokeObjectURL(url));
      video.src = url;
    });
    ready.catch(() => loading.delete(video));
    loading.set(video, ready);
  }
  return ready;
}
/** Resolves once the video plays. A video that has no data after a few seconds counts as failed. */
async function start(video: HTMLVideoElement, signal: AbortSignal, onDownload?: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stalled = new Promise<never>((_, reject) => { timer = setTimeout(() => { if (video.readyState === 0) reject(new Error('No data')); }, 6000); });
  try {
    // play() runs inside the click, which is what lets Safari keep the sound after the download.
    await Promise.race([video.play(), stalled]);
  } catch (error) {
    if (signal.aborted || loading.has(video) || (!video.error && video.readyState > 0)) throw error;
    onDownload?.();
    await fromMemory(video, signal);
    await video.play();
  } finally { clearTimeout(timer); }
}

type Pinned = (progress: number, top: number, viewport: number) => void;
export type Motion = {
  still: MediaQueryList;
  morph: (el: HTMLElement, text: string) => void;
  pinned: (host: HTMLElement, run: Pinned) => void;
};

export function startMotion(signal: AbortSignal): Motion {
  const passive = { passive: true, signal } as const;
  const touch = matchMedia('(pointer: coarse)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = still.matches;

  // Letters that both words share glide to their new place; the rest fade in and out.
  function morph(el: HTMLElement, text: string) {
    if (el.dataset.now === text) return;
    const first = el.dataset.now === undefined;
    el.dataset.now = text;
    all('.out', el).forEach(n => n.remove());
    const old = all('i', el).map(n => ({ n, c: n.textContent, x: n.offsetLeft, used: false }));
    const next = [...text].map(c => Object.assign(document.createElement('i'), { textContent: c }));
    const pairs = next.map(n => {
      const match = old.find(o => !o.used && o.c === n.textContent);
      if (match) match.used = true;
      return match;
    });
    el.replaceChildren(...next);
    if (first || still.matches) return;
    const timing: KeyframeAnimationOptions = { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' };
    const xs = next.map(n => n.offsetLeft);
    next.forEach((n, i) => {
      const from = pairs[i];
      if (from) n.animate([{ transform: `translateX(${from.x - xs[i]}px)` }, { transform: 'none' }], timing);
      else n.animate([{ opacity: 0, transform: 'translateY(.28em) scale(.9)' }, { opacity: 1, transform: 'none' }], { ...timing, delay: 90 + i * 14 });
    });
    old.filter(o => !o.used).forEach(({ n, x }) => {
      n.className = 'out'; n.style.left = `${x}px`; el.append(n);
      n.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-.28em) scale(.9)' }], { duration: 300, easing: 'ease-out', fill: 'forwards' }).onfinish = () => n.remove();
    });
  }

  // One eased scroll position drives every scene.
  const scenes: { host: HTMLElement; run: (top: number, height: number, viewport: number) => void }[] = [];
  let current = scrollY, raf = 0;
  function frame() {
    raf = 0;
    const d = scrollY - current;
    current = still.matches || touch.matches || Math.abs(d) < .4 ? scrollY : current + d * .16;
    const lag = scrollY - current, vh = innerHeight;
    for (const s of scenes) {
      const r = s.host.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      s.run(r.top + lag, r.height, vh);
    }
    if (current !== scrollY) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  addEventListener('scroll', kick, passive);
  addEventListener('resize', kick, { signal });
  addEventListener('load', kick, { signal });
  signal.addEventListener('abort', () => cancelAnimationFrame(raf));
  const scene = (host: HTMLElement, run: (top: number, height: number, viewport: number) => void) => { scenes.push({ host, run }); kick(); };
  // Progress through a tall section whose content is pinned.
  const pinned = (host: HTMLElement, run: Pinned) => scene(host, (top, h, vh) => run(clamp(-top / Math.max(1, h - vh)), top, vh));

  // Header
  const head = one('header');
  const solid = () => head.classList.toggle('solid', scrollY > innerHeight * Number(head.dataset.at));
  addEventListener('scroll', solid, passive); solid();

  // Hero: a covered hero stops decoding, which frees the phone for the sections below.
  const hero = one('.hero'), inner = one('.in', hero), copy = one('.copy', hero), after = one('.after');
  const bg = one<HTMLVideoElement>('#bg'), hold = one('#hold'), word = one('#word');
  const words = ['cuidar.', 'escuchar.', 'acompañar.', 'entender.'];
  let covered = false, at = 0;
  bg.muted = true;
  const playHero = () => { if (paused || covered) bg.pause(); else start(bg, signal).then(() => { if (paused || covered) bg.pause(); }).catch(() => {}); };
  const syncHero = () => { hold.textContent = paused ? 'Reanudar' : 'Pausar'; playHero(); };
  hold.addEventListener('click', () => { paused = !paused; syncHero(); }, { signal });
  syncHero();
  morph(word, words[0]);
  const cycle = setInterval(() => { if (!paused && !still.matches && !document.hidden) morph(word, words[at = (at + 1) % words.length]); }, 2800);
  signal.addEventListener('abort', () => clearInterval(cycle));
  // It sinks back while the next section slides over it.
  scene(after, (top, _h, vh) => {
    const c = top < 1;
    if (c !== covered) { covered = c; hero.style.visibility = c ? 'hidden' : ''; playHero(); }
    const p = still.matches ? 0 : clamp(1 - top / vh);
    inner.style.transform = `scale(${1 + p * .14})`;
    copy.style.transform = `translate3d(0,${-p * vh * .22}px,0)`;
    copy.style.opacity = String(1 - p * 1.1);
  });

  // Film: it never starts by itself. The visitor presses play and hears it from the first second.
  const filmBox = one('.film'), frameBox = one('.fr', filmBox), titles = all('h2 span', filmBox);
  const film = one<HTMLVideoElement>('#film'), play = one('#film-play');
  const FULL = .68; // progress at which the frame reaches full size
  pinned(filmBox, (p, _top, _vh) => {
    if (still.matches) { frameBox.style.setProperty('--s', '1'); return; }
    const q = ease(clamp(p / FULL)), a = innerWidth < 821 ? .74 : .44;
    frameBox.style.setProperty('--s', String(a + (1 - a) * q));
    titles[0].style.transform = `translate3d(${-q * 60}vw,0,0)`;
    titles[1].style.transform = `translate3d(${q * 60}vw,0,0)`;
  });
  play.addEventListener('click', () => {
    film.muted = false; film.volume = 1;
    const label = one('span', play), text = 'Ver el video';
    const reveal = () => { label.textContent = text; filmBox.classList.add('playing'); film.controls = true; };
    start(film, signal, () => { label.textContent = 'Cargando…'; })
      .then(() => { reveal(); film.focus({ preventScroll: true }); })
      .catch(() => { if (film.error || film.readyState === 0) label.textContent = text; else reveal(); });
    // On wide screens, bring the frame to full size.
    const room = filmBox.offsetHeight - innerHeight;
    const target = filmBox.getBoundingClientRect().top + scrollY + room * (FULL + .04);
    if (!still.matches && innerWidth > 820 && room > 0 && scrollY < target) scrollTo({ top: target, behavior: 'smooth' });
  }, { signal });
  film.addEventListener('ended', () => { film.controls = false; film.load(); filmBox.classList.remove('playing'); }, { signal });
  const filmSeen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.pause(); }, { threshold: .15 });
  filmSeen.observe(film);
  signal.addEventListener('abort', () => filmSeen.disconnect());

  // Statement: words fill in as they are read.
  const say = one('.say'), sayWords = all('.big span', say);
  scene(say, (top, h, vh) => {
    const p = clamp((vh * .55 - top) / (innerWidth < 821 ? vh * .75 : h - vh * .9));
    sayWords.forEach((w, i) => w.style.setProperty('--f', still.matches ? '1' : clamp(p * sayWords.length - i).toFixed(2)));
  });

  // Visit: the next photo rises over the previous one, which steps back.
  const names = ['Antes', 'En consulta', 'Al salir'], stepWord = one('#step'), texts = all('.visit .txt div'), deck = all('.deck img');
  pinned(one('.visit'), p => {
    const raw = p * 2.3 - .15, base = Math.floor(clamp(raw, 0, 1.999)), pos = base + ease(clamp((clamp(raw, 0, 2) - base - .3) / .5));
    const i = Math.round(pos);
    morph(stepWord, names[i]); texts.forEach((t, n) => t.classList.toggle('on', n === i));
    deck.forEach((img, n) => {
      const d = pos - n, up = clamp(-d);
      img.style.clipPath = `inset(${(up * 100).toFixed(2)}% 0 0 0)`;
      img.style.transform = still.matches ? '' : `scale(${(1 + clamp(d) * .12 + up * .12).toFixed(4)})`;
    });
  });

  // Ultrasound studies
  const mode = one('#mode'), studies = all('.us img');
  pinned(one('.pinbox'), p => {
    const x = p * 3;
    morph(mode, x < 1 ? 'En 2D' : 'En 3D');
    studies.forEach((img, n) => {
      const a = n ? clamp((x - n) / .22) : 1, b = n < 2 ? clamp((n + 1 - x) / .22) : 1;
      img.style.opacity = Math.min(a, b).toFixed(3);
      img.style.transform = still.matches ? '' : `scale(${(.9 + clamp((x - n + .1) / 1.2) * .16).toFixed(4)})`;
    });
  });

  // Gallery
  const rail = one('.rail'), items = all('li', rail).map(li => ({ li, img: one('img', li) }));
  const slide = () => {
    const w = rail.clientWidth;
    items.forEach(({ li, img }) => {
      const x = (li.offsetLeft - rail.scrollLeft + li.offsetWidth / 2 - w / 2) / w;
      img.style.transform = still.matches ? '' : `translate3d(${clamp(x, -1, 1) * -8}%,0,0)`;
    });
  };
  const move = (dir: number) => rail.scrollBy({ left: dir * rail.clientWidth * .6, behavior: still.matches ? 'auto' : 'smooth' });
  rail.addEventListener('scroll', () => requestAnimationFrame(slide), passive);
  addEventListener('resize', slide, { signal }); slide();
  one('#g-prev').addEventListener('click', () => move(-1), { signal });
  one('#g-next').addEventListener('click', () => move(1), { signal });
  rail.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1);
  }, { signal });

  const box = one<HTMLDialogElement>('dialog.lb'), large = one<HTMLImageElement>('img', box), caption = one('p', box), shots = all('.shot');
  let shown = 0;
  const show = (i: number) => {
    shown = (i + shots.length) % shots.length;
    const img = one<HTMLImageElement>('img', shots[shown]);
    large.src = img.src; large.alt = img.alt; caption.textContent = img.alt;
  };
  shots.forEach((shot, i) => shot.addEventListener('click', () => { show(i); box.showModal(); }, { signal }));
  one('#lb-prev').addEventListener('click', () => show(shown - 1), { signal });
  one('#lb-next').addEventListener('click', () => show(shown + 1), { signal });
  one('#lb-close').addEventListener('click', () => box.close(), { signal });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(shown - 1); if (e.key === 'ArrowRight') show(shown + 1); }, { signal });
  box.addEventListener('click', e => { if (e.target === box) box.close(); }, { signal });

  // Articles
  all('[data-post]').forEach(b => b.addEventListener('click', () => {
    const post = one<HTMLDialogElement>(`#post${b.dataset.post}`);
    post.showModal(); post.scrollTop = 0;
  }, { signal }));
  all<HTMLDialogElement>('dialog.read').forEach(d => d.addEventListener('click', e => { if ((e.target as Element).closest('[data-close]')) d.close(); }, { signal }));

  // On phones, booking stays at hand once the hero is gone, and leaves when its own section arrives.
  const dock = one('.dock'), book = one('.book');
  const syncDock = () => {
    const r = book.getBoundingClientRect();
    dock.hidden = scrollY < innerHeight * .9 || (r.top < innerHeight * .8 && r.bottom > 0);
    document.body.classList.toggle('docked', !dock.hidden);
  };
  addEventListener('scroll', syncDock, passive); syncDock();

  return { still, morph, pinned };
}
