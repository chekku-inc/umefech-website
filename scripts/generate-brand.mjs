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

const panel = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 472"><rect width="340" height="472" fill="#E5F1F0"/><g fill="none" stroke="#75A7B6" stroke-opacity=".38"><ellipse cx="170" cy="236" rx="131" ry="173"/><ellipse cx="170" cy="236" rx="153" ry="199"/><path d="M170 24v424M16 236h308" stroke-dasharray="3 8"/></g><g transform="translate(97 73) scale(.32)">${colored('#0755A0')}</g></svg>`;
const social = h('div',{style:{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'space-between',width:'100%',height:'100%',padding:'70px 78px',background:'#102D49',color:paper,fontFamily:'DM Sans'}},
  h('div',{style:{display:'flex',flexDirection:'column',width:658}},
    h('div',{style:{display:'flex',height:4,width:76,background:'#A5DED5',marginBottom:37}}),
    h('div',{style:{fontSize:108,fontWeight:700,lineHeight:1,letterSpacing:-6}},'UMEFCH'),
    h('div',{style:{display:'flex',flexDirection:'column',fontFamily:'Newsreader',fontSize:56,fontWeight:450,lineHeight:1.06,letterSpacing:-1.7,marginTop:24}},
      h('div',null,'Unidad de Medicina'),h('div',{style:{fontStyle:'italic'}},'Materno Fetal')),
    h('div',{style:{fontSize:24,fontWeight:700,letterSpacing:2.7,marginTop:44,color:'#AAD8D9'}},'CHOLUTECA · HONDURAS')),
  h('img',{src:dataSvg(panel),width:340,height:472}));
await save('public/opengraph-image.png',await png(social,1200,630));
