// Convert an input illustration to a static ASCII SVG. No browser-time processing.
import sharp from 'sharp';
import {writeFile} from 'node:fs/promises';
const input=process.argv[2];
if(!input)throw new Error('Usage: node scripts/portrait-ascii.mjs <image>');
const cols=140;
const meta=await sharp(input).metadata();
const rows=Math.round(cols*(meta.height/meta.width)*0.5);
const {data}=await sharp(input).resize(cols,rows,{fit:'fill'}).greyscale().raw().toBuffer({resolveWithObject:true});
const ramp=' .,:;irsXA253hMHGS#9B&@';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
let lines=[];
for(let y=0;y<rows;y++){
 let line='';
 for(let x=0;x<cols;x++){
  const darkness=Math.max(0,Math.min(1,(245-data[y*cols+x])/220));
  line+=ramp[Math.round(Math.pow(darkness,0.8)*(ramp.length-1))];
 }
 lines.push(`<text x="0" y="${y*16+13}" style="white-space:pre" textLength="${cols*8}" lengthAdjust="spacingAndGlyphs">${escape(line)}</text>`);
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${cols*8}" height="${rows*16}" viewBox="0 0 ${cols*8} ${rows*16}"><title>Full-composition ASCII portrait</title><rect width="100%" height="100%" fill="#e4d6b3"/><g fill="#191a20" font-family="monospace" font-size="14" font-weight="700" xml:space="preserve">${lines.join('')}</g></svg>`;
await writeFile('public/portrait-full-ascii.svg',svg);
console.log(`Generated ${cols} columns × ${rows} rows`);
