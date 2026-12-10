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
const brand = 'UMEFCH';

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

const cards = [
  {file:'app/opengraph-image.png', alt:'Propuesta comercial para UMEFCH, con el isotipo materno fetal.',label:'CODE ROASTERS S.A.', title:['Propuesta para','UMEFCH'], desc:'Identidad visual · Sitio web · Sidedoktor', bg:base, fg:paper, soft:'#B8DCE0', markBg:'#183D60', markFg:paper},
  {file:'app/demo-site/opengraph-image.png', alt:'Vista editorial de UMEFCH: Cada embarazo, una historia que cuidar.',label:brand, title:['Cada embarazo,','una historia que cuidar.'], desc:'Medicina materno fetal · Choluteca, Honduras', bg:'#F9F6F0', fg:base, soft:'#446379', markBg:'#E3ECF4', markFg:'#0755A0'},
  {file:'app/demo-site/inmersivo/opengraph-image.png', alt:'Vista azul profundo de UMEFCH: Medicina materno fetal.',label:brand, title:['Medicina','materno fetal'], desc:'Vista azul profundo · Choluteca, Honduras', bg:'#0D263E', fg:paper, soft:'#9DDAD5', markBg:'#183D60', markFg:paper},
  {file:'app/demo-site/blog/opengraph-image.png', alt:'Artículos de medicina fetal de UMEFCH.',label:brand, title:['Artículos de','medicina fetal'], desc:'Recursos para conversar con tu equipo de atención', bg:'#E3ECF4', fg:base, soft:'#3D5A70', markBg:paper, markFg:'#0755A0'},
];
for (const card of cards) {
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 1020">${colored(card.markFg)}</svg>`;
  const structure = h('div',{style:{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'space-between',width:'100%',height:'100%',padding:'76px 78px',background:card.bg,color:card.fg,fontFamily:'DM Sans'}},
    h('div',{style:{display:'flex',flexDirection:'column',maxWidth:730}},
      h('div',{style:{fontSize:27,fontWeight:700,letterSpacing:3,color:card.soft,marginBottom:38}},card.label),
      h('div',{style:{display:'flex',flexDirection:'column',fontFamily:'Newsreader',fontSize:card.label===brand&&card.bg==='#F9F6F0'?67:84,fontWeight:450,lineHeight:1.05,letterSpacing:-3}},
        h('div',null,card.title[0]),h('div',{style:{fontStyle:'italic'}},card.title[1])),
      h('div',{style:{fontSize:25,marginTop:34,color:card.soft,fontWeight:400}},card.desc)),
    h('div',{style:{width:255,height:422,display:'flex',alignItems:'center',justifyContent:'center',background:card.markBg}},
      h('img',{src:dataSvg(logo),width:126,height:279})));
  await save(card.file,await png(structure,1200,630));
  await save(card.file.replace(/\.png$/,'.alt.txt'),Buffer.from(card.alt));
}
