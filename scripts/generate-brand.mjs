import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { ImageResponse } from 'next/og.js';
import { createElement as h } from 'react';

const base = '#12304E';
const paper = '#FFFEFA';
const mark = await readFile('public/brand/logo.svg', 'utf8');
const glyph = mark.match(/<g\b[\s\S]*<\/g>/)?.[0];
if (!glyph) throw new Error('No se encontró el isotipo original');
const colored = (fill) => glyph.replace('#0755a0', fill);
const dataSvg = (svg) => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const iconCanvas = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="UMEFCH"><rect width="64" height="64" rx="13" fill="${bg}"/><g transform="translate(22 9) scale(.045)">${colored(paper)}</g></svg>`;
const mainIcon = iconCanvas(base);
const logoWhite = mark.replace('#0755a0', paper);
const logoFile = (name) => readFile(`scripts/brand-fonts/${name}.ttf`);
const fonts = [
  { name:'Newsreader', data:await logoFile('newsreader-450'), weight:450 },
  { name:'Newsreader', data:await logoFile('newsreader-450-italic'), weight:450, style:'italic' },
  { name:'DM Sans', data:await logoFile('dm-sans-400'), weight:400 },
  { name:'DM Sans', data:await logoFile('dm-sans-700'), weight:700 },
];

async function save(file, bytes) {
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,bytes);
}
const png = async (node, width, height) => Buffer.from(await new ImageResponse(node,{width,height,fonts}).arrayBuffer());
await save('app/icon.svg',mainIcon);
await save('public/brand/favicon.svg',mainIcon);
await save('public/brand/isotipo-invertido.svg',logoWhite);
const makeIcon = (size) => png(
  h('div',{style:{width:size,height:size,display:'flex',alignItems:'center',justifyContent:'center',background:base}},
    h('img',{src:dataSvg(mainIcon),width:size,height:size})), size,size
);
const small = await makeIcon(32);
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1,2); ico.writeUInt16LE(1,4); ico[6]=32; ico[7]=32;
ico.writeUInt16LE(1,10); ico.writeUInt16LE(32,12); ico.writeUInt32LE(small.length,14); ico.writeUInt32LE(22,18);
await save('app/favicon.ico',Buffer.concat([ico,small]));
await save('app/apple-icon.png',await makeIcon(180));

// Render a stable PNG for static hosting with Next.js ImageResponse.
const emblem = dataSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 450">
  <path d="M40 224C40 114 116 36 210 36s170 78 170 188-76 188-170 188S40 334 40 224Z" fill="none" stroke="#CBDCE7" stroke-width="1.5"/>
  <path d="M65 224c0-92 65-159 145-159s145 67 145 159-65 159-145 159S65 316 65 224Z" fill="none" stroke="#CBDCE7" stroke-width="1"/>
  <g transform="translate(122 51) scale(.335)">${colored('#0755A0')}</g>
</svg>`);
const social = h('div',{style:{display:'flex',width:'100%',height:'100%',background:'#F9F6F0',color:base,fontFamily:'DM Sans'}},
  h('div',{style:{display:'flex',flexDirection:'column',width:720,padding:'67px 0 62px 74px'}},
    h('div',{style:{display:'flex',alignItems:'center',fontSize:37,fontWeight:700,letterSpacing:-1.3}},'UMEFCH'),
    h('div',{style:{display:'flex',width:72,height:3,background:'#86C7BE',marginTop:25}}),
    h('div',{style:{display:'flex',flexDirection:'column',fontFamily:'Newsreader',fontSize:93,fontWeight:450,lineHeight:.94,letterSpacing:-4,marginTop:43}},
      h('div',null,'Medicina'),
      h('div',{style:{fontStyle:'italic',color:'#0755A0'}},'materno fetal')),
    h('div',{style:{display:'flex',fontSize:32,fontWeight:700,marginTop:32}},'Dr. Pablo Martínez'),
    h('div',{style:{display:'flex',fontSize:23,color:'#526477',marginTop:7}},'Choluteca, Honduras'),
    h('div',{style:{display:'flex',fontSize:23,color:'#526477',marginTop:'auto'}},'umefech.com')),
  h('div',{style:{display:'flex',width:480,height:'100%',background:'#E3ECF4',borderLeft:'1px solid #D5DFE8',alignItems:'center',justifyContent:'center'}},
    h('img',{src:emblem,width:420,height:450})));
await save('public/opengraph-image.png',await png(social,1200,630));
