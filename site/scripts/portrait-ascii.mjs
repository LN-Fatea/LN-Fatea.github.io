import sharp from 'sharp';
import {writeFile} from 'node:fs/promises';
const input=process.argv[2];
if(!input)throw new Error('Usage: node scripts/portrait-ascii.mjs <image>');
const cols=110,cellWidth=9.6,cellHeight=12;
const meta=await sharp(input).metadata();
const rows=Math.round(cols*(meta.height/meta.width)*cellWidth/cellHeight);
const {data}=await sharp(input).resize(cols,rows,{fit:'fill'}).greyscale().raw().toBuffer({resolveWithObject:true});
const ramp=' .,:;+=xX#%@';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const lines=[];
for(let y=0;y<rows;y++){
 let line='';
 for(let x=0;x<cols;x++){
  const dark=Math.max(0,Math.min(1,(245-data[y*cols+x])/220));
  line+=ramp[Math.round(Math.pow(dark,0.9)*(ramp.length-1))];
 }
 lines.push(`<text y="${y*cellHeight+12}">${[...line].map((char,x)=>char===' '?'':`<tspan x="${x*cellWidth}">${escape(char)}</tspan>`).join('')}</text>`);
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${cols*cellWidth}" height="${rows*cellHeight}" viewBox="0 0 ${cols*cellWidth} ${rows*cellHeight}"><title>Full-composition ASCII portrait</title><rect width="100%" height="100%" fill="#ddd2b8"/><g fill="#10121a" font-family="monospace" font-size="16" font-weight="900" xml:space="preserve">${lines.join('')}</g></svg>`;
await writeFile('public/portrait-dense-ascii.svg',svg);
// Pre-render the glyphs once for consistent appearance across browser fonts.
await sharp(Buffer.from(svg)).resize({width:768}).webp({quality:85}).toFile('public/portrait-dense-ascii.webp');
console.log(`${cols} columns, ${rows} rows. Static glyph-rendered image.`);
