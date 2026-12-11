import { sources, LEGAL_CHECKED } from '../data/sources';
import { Icon } from './Icon';
export function SourceNote({article}:{article:number}) {
  const source=sources[article];
  return <div className="source-note"><Icon name="book" size={15}/><a href={source?.url??'https://lex.uz/docs/-2876354'} target="_blank" rel="noreferrer">Bojxona kodeksi, {article}-modda <span className="sr-only">(yangi oynada)</span></a><span>Tekshirildi: {(source?.verifiedAt??LEGAL_CHECKED).split('-').reverse().join('.')}</span></div>;
}
export function SectionTitle({eyebrow,title,description}:{eyebrow?:string;title:string;description?:string}) {
  return <header className="page-heading">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1 tabIndex={-1} id="page-title">{title}</h1>{description&&<p className="page-description">{description}</p>}</header>;
}
export function ProgressRing({value,size=100}:{value:number;size?:number}) {
  const r=42,c=2*Math.PI*r;
  return <div className="progress-ring" style={{width:size,height:size}} aria-label={`O‘zlashtirish: ${value} foiz`}><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ring-track" cx="50" cy="50" r={r}/><circle className="ring-fill" cx="50" cy="50" r={r} strokeDasharray={c} strokeDashoffset={c*(1-value/100)}/></svg><span>{value}<small>%</small></span></div>;
}
