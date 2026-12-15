const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const frame = document.querySelector<HTMLElement>('.portrait-view');
const alphabet = ' .:-+*#%@@#*+=-:.  01/ ';
function noise(rows: number, columns: number) {
  return Array.from({length:rows}, () => Array.from({length:columns}, () =>
    alphabet[Math.floor(Math.random()*alphabet.length)]).join('')).join('\n');
}

// Transfer a small field of glyphs from the ship to the exact poster bounds.
export function reconstruct(transfer = false) {
  if (!frame || !motion.matches || document.hidden) return;
  frame.querySelector('.bands')?.remove();
  const layer = document.createElement('div');
  layer.className = transfer ? 'bands transfer' : 'bands';
  layer.setAttribute('aria-hidden','true');
  const box = frame.getBoundingClientRect();
  const x = innerWidth * .48 - box.left - box.width / 2;
  const y = innerHeight * .46 - box.top - box.height / 2;
  const drift = [0,3,1,5,2,0,4,1,3,0,2,1];
  drift.forEach((offset,i) => {
    const strip = document.createElement('div');
    strip.textContent = noise(7,90);
    strip.style.animationDelay = ((transfer ? 540 : 40) + i*32 + offset*20)+'ms';
    if (transfer) strip.animate([
      {transform:'translateX('+((offset-2)*27)+'px)',opacity:.2},
      {transform:'none',opacity:1}
    ],{duration:340,delay:210,easing:'ease-out',fill:'backwards'});
    layer.append(strip);
  });
  frame.append(layer);
  if (transfer) layer.animate([
    {opacity:0,transform:'translate('+x+'px,'+y+'px) scale(1.2,.15) skewY(-10deg)'},
    {opacity:1,offset:.27},
    {opacity:1,transform:'none'}
  ],{duration:370,delay:190,easing:'cubic-bezier(.25,.64,.32,1)',fill:'backwards'});
  window.setTimeout(()=>layer.remove(),transfer?1210:750);
}

if (frame) {
  reconstruct(document.documentElement.classList.contains('from-home'));
  let last = -Infinity;
  frame.addEventListener('pointermove', event=>{
    if (!motion.matches || event.pointerType !== 'mouse' || performance.now()-last < 240 || frame.querySelector('.bands')) return;
    last = performance.now();
    const box = frame.getBoundingClientRect();
    const wave = document.createElement('div');
    wave.className = 'density';
    wave.setAttribute('aria-hidden','true');
    wave.style.left = event.clientX-box.left+'px';
    wave.style.top = event.clientY-box.top+'px';
    wave.textContent = noise(16,30);
    frame.append(wave);
    const ripple = wave.animate([{transform:'scale(.18)',opacity:0},{opacity:.85,offset:.26},
      {transform:'scale(1.15)',opacity:0}],{duration:580,easing:'ease-out'});
    ripple.onfinish = ripple.oncancel = ()=>wave.remove();
  });
  motion.addEventListener('change',()=>{
    frame.querySelectorAll('.bands,.density').forEach(el=>el.remove());
  });
}
