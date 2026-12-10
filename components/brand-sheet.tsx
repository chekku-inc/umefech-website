import Image from 'next/image';

const palette = [
  ['Azul del isotipo','#0755A0','Color original del símbolo.'],
  ['Azul profundo','#12304E','Botones, enlaces y fondos de marca.'],
  ['Tinta','#1E2F4D','Texto y titulares sobre claro.'],
  ['Marfil','#F9F6F0','Fondo editorial y superficies neutras.'],
  ['Bruma','#E3ECF4','Separación de secciones y fondos suaves.'],
  ['Aqua','#86C7BE','Acentos; no usar para texto sobre blanco.'],
] as const;

const lockups = [
  ['logotipo-horizontal.svg','Logotipo horizontal','Web, encabezados y documentos.',528,174],
  ['logotipo-vertical.svg','Logotipo vertical','Portadas, señalización y papelería.',440,332],
  ['logotipo-invertido.svg','Logotipo invertido','Fondos azul profundo.',528,174],
] as const;

export function BrandSheet() {
  const path = process.env.NEXT_PUBLIC_PAGES_BASE_PATH || '';
  return <section className="paper-section paper-brand-sheet" id="marca">
    <header><h2>Sistema de marca</h2><p>La identidad de UMEFCH parte del isotipo materno fetal existente. Se vectorizó el símbolo, se compuso el nombre y se definieron sus usos para web, documentos y perfiles digitales.</p></header>
    <div className="brand-sheet-lockups">
      {lockups.map(([file,label,description,w,h],index)=><figure key={file} className={index===2?'brand-sheet-inverted':''}>
        <div><Image src={`${path}/brand/${file}`} alt={label+' de UMEFCH'} width={w} height={h}/></div>
        <figcaption><strong>{label}</strong><small>{description}</small><a href={`${path}/brand/${file}`} download>Descargar SVG</a></figcaption>
      </figure>)}
    </div>
    <div className="brand-sheet-spec">
      <div>
        <h3>Colores</h3>
        <dl className="brand-sheet-colors">{palette.map(([name,hex,use])=><div key={hex}><span className="brand-chip" style={{backgroundColor:hex}} aria-hidden="true"/><div><dt>{name} <code>{hex}</code></dt><dd>{use}</dd></div></div>)}</dl>
      </div>
      <div>
        <h3>Tipografía</h3>
        <div className="brand-type"><p className="brand-newsreader">Newsreader <em>Aa</em></p><p>Titulares y frases destacadas · peso 450, regular e itálica.</p></div>
        <div className="brand-type"><p className="brand-dm">DM Sans <span>Aa</span></p><p>Logotipo, textos e interfaz · 400 cuerpo, 600 controles, 700 marca y énfasis.</p></div>
        <h3>Reglas de uso</h3>
        <p>Conservar las proporciones. Dejar alrededor un margen mínimo de un cuarto del ancho del símbolo. En fondo claro usar el azul original y en fondos oscuros el invertido. No estirar, recortar ni añadir sombras al logo.</p>
      </div>
    </div>
    <div className="brand-sheet-icon">
      <Image src={`${path}/brand/favicon.svg`} alt="Favicon UMEFCH" width={64} height={64}/>
      <div><h3>Isotipo y favicon</h3><p>Símbolo para pestañas y avatares. El sitio incluye SVG, ICO y Apple Touch Icon de 180 px.</p>
      <p className="brand-sheet-links"><a href={`${path}/brand/logo.svg`} download>Isotipo SVG</a><a href={`${path}/brand/isotipo-invertido.svg`} download>Isotipo invertido</a><a href={`${path}/brand/favicon.svg`} download>Favicon SVG</a></p></div>
    </div>
    <div className="brand-sheet-social"><h3>Imágenes al compartir enlaces</h3><p>Tarjetas de 1200 × 630 para la propuesta, las dos versiones del sitio y los artículos.</p>
      <p className="brand-sheet-links"><a href={`${path}/opengraph-image.png`}>Propuesta</a><a href={`${path}/demo-site/opengraph-image.png`}>Editorial</a><a href={`${path}/demo-site/inmersivo/opengraph-image.png`}>Azul profundo</a><a href={`${path}/demo-site/blog/opengraph-image.png`}>Artículos</a></p>
    </div>
  </section>;
}
