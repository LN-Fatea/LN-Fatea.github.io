const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const glyphs = '01/+=?%#';
const active = new Map<HTMLElement, number>();

const identity = document.querySelector<HTMLElement>('.identity');
if (identity) {
  identity.closest('h1')!.setAttribute('aria-label', identity.textContent!);
}

// A short ripple travels outward from the point of entry, then stops.
for (const title of document.querySelectorAll<HTMLElement>('.water-text, .identity, nav a')) {
  const value = title.textContent!;
  if (value.length > 64) continue;
  title.setAttribute('aria-label', value);
  const letters: HTMLElement[] = [];
  const fragment = document.createDocumentFragment();
  for (const word of value.split(/(\s+)/)) {
    if (!word.trim()) { fragment.append(word); continue; }
    const group = document.createElement('span');
    group.className = 'word';
    for (const char of word) {
      const span = document.createElement('span');
      span.textContent = char;
      group.append(span);
      letters.push(span);
    }
    fragment.append(group);
  }
  title.replaceChildren(fragment);
  if (title === identity && !reduced.matches) {
    // Reserve each real letter's width while the temporary symbols change.
    const duration = 1250;
    const start = performance.now() + 200;
    function settle() {
      const elapsed = performance.now() - start;
      const done = reduced.matches || document.hidden || elapsed >= duration;
      letters.forEach((letter, i) => {
        if (done || elapsed >= (i+1) * duration / letters.length) {
          delete letter.dataset.cipher;
        } else {
          letter.dataset.cipher = glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      });
      if (done) active.delete(title);
      else active.set(title, window.setTimeout(settle, Math.max(84, -elapsed)));
    }
    settle();
  }
  function wave(x:number) {
    if ( reduced.matches || active.has(title)) return;
    const delays = letters.map(letter => Math.min(200, Math.abs(letter.getBoundingClientRect().left - x) * .55));
    letters.forEach((letter,i) => {
      letter.getAnimations().forEach(a=>a.cancel());
      letter.animate([{}, {transform:'translateY(-.15em) rotate(-2deg)',color:'#ecc37c'},
        {transform:'translateY(.025em)',color:'#fff9df'}, {}],
        {duration:370, delay:delays[i], easing:'ease-out'});
    });
   }
  title.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') wave(event.clientX);
  });
  title.addEventListener('focus', () => {
    if (title.matches(':focus-visible')) wave(title.getBoundingClientRect().left);
  });
}

const current = document.querySelector('nav a[aria-current]');
if (current) {
  const marker = document.createElement('span');
  marker.className = 'marker';
  marker.setAttribute('aria-hidden','true');
  current.append(marker);
}
