'use client';
export function PrintButton(){return <button className="button outline" onClick={()=>window.print()}>Imprimir / guardar PDF <span aria-hidden="true">↗</span></button>}
