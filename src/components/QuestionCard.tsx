import { useId, useState } from 'react';
import type { Question } from '../data/types';
import { Icon } from './Icon';
import { SourceNote } from './Shared';
export function QuestionCard({question,savedAnswer,onAnswer,number,compact=false}:{question:Question;savedAnswer?:string;onAnswer:(id:string,choice:string)=>void;number?:number;compact?:boolean}) {
  const uid=useId();const [selected,setSelected]=useState(savedAnswer??'');const [checked,setChecked]=useState(savedAnswer??'');
  const isCorrect=checked===question.correctId;
  return <section className={`question-card ${compact?'compact':''}`} aria-labelledby={`${uid}-title`}>
    <div className="question-kicker"><span className="badge">{number?`${number}-savol`:'Mashq'}</span><span>{question.article}-modda</span></div>
    <h3 id={`${uid}-title`}>{question.prompt}</h3>
    <fieldset className="choices"><legend className="sr-only">Javobni tanlang</legend>{question.choices.map((c,i)=><label className={`choice ${selected===c.id?'selected':''} ${checked&&c.id===question.correctId?'is-correct':''} ${checked===c.id&&!isCorrect?'is-wrong':''}`} key={c.id}><input type="radio" name={uid} value={c.id} checked={selected===c.id} onChange={()=>{setSelected(c.id);setChecked('');}}/><span className="choice-letter">{String.fromCharCode(65+i)}</span><span>{c.text}</span>{checked&&c.id===question.correctId&&<Icon name="check"/>}{checked===c.id&&!isCorrect&&<Icon name="close"/>}</label>)}</fieldset>
    {!checked?<button className="btn btn-primary btn-sm" disabled={!selected} onClick={()=>{setChecked(selected);onAnswer(question.id,selected);}}>Javobni tekshirish</button>:<div className={`feedback ${isCorrect?'success':'error'}`} role="status"><strong><Icon name={isCorrect?'check':'info'}/>{isCorrect?'To‘g‘ri javob':'Bu javobni qayta ko‘rib chiqing'}</strong><p>{question.explanation}</p>{!isCorrect&&<p><b>Siz tanlagan variant:</b> {question.choices.find(c=>c.id===checked)?.reason}</p>}<details><summary>Barcha variantlar izohi</summary><ul>{question.choices.map(c=><li key={c.id}><b>{c.text}</b> — {c.reason}</li>)}</ul></details><SourceNote article={question.article}/></div>}
  </section>;
}
