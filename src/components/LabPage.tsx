import { useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { Icon } from './Icon';
import { SourceNote } from './Shared';
import { calculateDebt, calculateExcess, checkBhmThreshold, parseAmount } from '../lib/calculations';
import './lab.css';

type ActivityProps = { onActivity: (id: string) => void };
type LabProps = ActivityProps & { completed: string[]; activeTab?: string; onTabChange?:(id:string)=>void };
const money = (value: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 }).formatToParts(value).map(part => part.type === 'group' ? ' ' : part.type === 'decimal' ? ',' : part.value).join('');
const tabs = [
  { id: 'excess', title: 'Ortiqcha summa', icon: 'calculator' },
  { id: 'bhm', title: 'BHM chegarasi', icon: 'scale' },
  { id: 'debt', title: 'Qarzdorlik', icon: 'wallet' },
  { id: 'deadline', title: 'Muddatlar', icon: 'clock' },
  { id: 'process', title: 'Jarayon', icon: 'layers' },
];

function AmountField({ id, label, value, onChange, hint }: {
  id: string; label: string; value: string; onChange: (v: string) => void; hint?: string;
}) {
  return <div className="lab-field">
    <label htmlFor={id}>{label}</label>
    <div className="lab-input-wrap"><input id={id} value={value} onChange={e => onChange(e.target.value)} type="text" inputMode="decimal" autoComplete="off" placeholder="0" aria-describedby={hint ? `${id}-hint` : undefined} /><span>so‘m</span></div>
    {hint && <p id={`${id}-hint`} className="lab-field-hint">{hint}</p>}
  </div>;
}

function Notice({ children, kind = 'info' }: { children: React.ReactNode; kind?: 'info' | 'success' | 'error' | 'warning' }) {
  return <div className={`lab-notice lab-notice-${kind}`}><Icon name={kind === 'success' ? 'check' : kind === 'error' ? 'alert' : 'info'} size={19} /><div>{children}</div></div>;
}

function ResultPlaceholder({ formula, note }: { formula: string; note: string }) {
  return <div className="lab-empty-result"><span className="lab-empty-icon"><Icon name="calculator" size={32} /></span><p className="eyebrow">NATIJANI KUZATING</p><h3>Hisoblashdan boshlang</h3><p>{note}</p><div className="lab-formula">{formula}</div></div>;
}

function Formula({ children }: { children: React.ReactNode }) { return <div className="lab-formula">{children}</div>; }

function ExcessTool({ onActivity }: ActivityProps) {
  const [paid, setPaid] = useState('');
  const [owed, setOwed] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateExcess> | null>(null);
  const [error, setError] = useState('');
  const change = (setter: (v: string) => void) => (v: string) => { setter(v); setResult(null); setError(''); };
  function submit(e: FormEvent) {
    e.preventDefault();
    try { setResult(calculateExcess(parseAmount(paid), parseAmount(owed))); setError(''); onActivity('lab-excess'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Kiritilgan summalarni tekshiring.'); setResult(null); }
  }
  function sample() { setPaid('120000000'); setOwed('100000000'); setResult(null); setError(''); }
  return <>
    <div className="lab-tool-heading"><div><span className="badge">353-modda</span><h2>Ortiqcha summani toping</h2><p>To‘langan mablag‘ni qonun bo‘yicha lozim bo‘lgan summa bilan solishtiring.</p></div><span className="lab-unit-note">Barcha summalar — so‘mda</span></div>
    <div className="lab-workspace">
      <form className="lab-form-card" onSubmit={submit} noValidate>
        <p className="eyebrow">BOSHLANG‘ICH MA’LUMOTLAR</p>
        <AmountField id="excess-paid" label="To‘langan yoki undirilgan summa" value={paid} onChange={change(setPaid)} />
        <AmountField id="excess-owed" label="Qonun bo‘yicha to‘lanishi lozim summa" value={owed} onChange={change(setOwed)} />
        {error && <p className="lab-form-error" role="alert"><Icon name="alert" size={18} />{error}</p>}
        <button className="btn btn-primary lab-submit" type="submit"><Icon name="calculator" size={18} />Hisoblash</button>
        <button className="lab-sample-button" type="button" onClick={sample}>Shartli o‘quv misoli bilan to‘ldirish</button>
      </form>
      <div className="lab-result-card" aria-live="polite" aria-atomic="true">
        {!result ? <ResultPlaceholder formula="Ortiqcha summa = max(to‘langan − lozim, 0)" note="Ikki summani kiriting. Farq manfiy bo‘lsa, ortiqcha to‘lov 0 ga teng bo‘ladi." /> : <>
          <p className="eyebrow">HISOBLASH NATIJASI</p><h3 className="lab-result-label">{result.excess > 0 ? 'Ortiqcha summa' : 'Ortiqcha to‘lov aniqlanmadi'}</h3>
          <div className="lab-big-number">{money(result.excess)}<span>so‘m</span></div>
          <Formula>max({money(result.paid)} − {money(result.owed)}, 0) = <strong>{money(result.excess)}</strong></Formula>
          <div className="lab-bar" role="img" aria-label={`To‘langan ${money(result.paid)} so‘m; shundan ortiqcha ${money(result.excess)} so‘m.`}>
            <span style={{ width: `${result.paid ? Math.min(result.owed, result.paid) / result.paid * 100 : 0}%` }} /><span className="lab-bar-gold" style={{ width: `${result.paid ? result.excess / result.paid * 100 : 0}%` }} />
          </div>
          <div className="lab-bar-legend"><span><i />Lozim summaga to‘g‘ri kelgan qism</span><span><i className="gold" />Ortiqcha qism</span></div>
          <ol className="lab-explanation-list"><li>To‘langan summadan lozim summani ayiramiz.</li><li>Musbat farq — ortiqcha summa. Nol yoki manfiy farqda ortiqcha summa yo‘q.</li></ol>
          {result.shortfall > 0 && <Notice kind="warning">Bu misolda to‘lov {money(result.shortfall)} so‘mga kam. Kalkulyator qarzdorlik haqida huquqiy qaror chiqarmaydi.</Notice>}
        </>}
      </div>
    </div>
    <Notice>Hisoblash natijasi qaytarish huquqini avtomatik tasdiqlamaydi. Qaytarish asosi, tegishli muddat, BHM chegarasi va tasdiqlovchi hujjatlar ham tekshiriladi.</Notice>
    <SourceNote article={353} />
  </>;
}

function BhmTool({ onActivity }: ActivityProps) {
  const [excess, setExcess] = useState(''), [bhm, setBhm] = useState('');
  const [result, setResult] = useState<ReturnType<typeof checkBhmThreshold> | null>(null), [error, setError] = useState('');
  const change = (setter: (v: string) => void) => (v: string) => { setter(v); setResult(null); setError(''); };
  function submit(e: FormEvent) {
    e.preventDefault();
    try { setResult(checkBhmThreshold(parseAmount(excess), parseAmount(bhm))); setError(''); onActivity('lab-bhm'); }
    catch(e) { setError(e instanceof Error ? e.message : 'Qiymatlarni tekshiring.'); setResult(null); }
  }
  return <>
    <div className="lab-tool-heading"><div><span className="badge">353-modda</span><h2>BHM chegarasini tekshiring</h2><p>“Yigirma foizidan oshmasa” iborasi aynan 20 foizga teng summani ham qamrab oladi.</p></div><span className="lab-symbol-badge">≤ 20%</span></div>
    <div className="lab-workspace"><form className="lab-form-card" onSubmit={submit} noValidate>
      <p className="eyebrow">O‘Z QIYMATLARINGIZNI KIRITING</p>
      <AmountField id="bhm-excess" label="Ortiqcha to‘langan summa" value={excess} onChange={change(setExcess)} />
      <AmountField id="bhm-value" label="Hisoblash uchun BHM qiymati" value={bhm} onChange={change(setBhm)} hint="Qiymatni o‘zingiz kiriting. Bu yerda amaldagi BHM avtomatik belgilanmaydi." />
      {error && <p className="lab-form-error" role="alert"><Icon name="alert" size={18} />{error}</p>}
      <button className="btn btn-primary lab-submit" type="submit">Chegarani tekshirish</button>
      <button className="lab-sample-button" type="button" onClick={() => {setExcess('80000'); setBhm('400000'); setResult(null); setError('');}}>Aynan 20% — shartli o‘quv misoli</button>
    </form><div className="lab-result-card" aria-live="polite" aria-atomic="true">
      {!result ? <ResultPlaceholder formula="Chegara = BHM × 0,2" note="Ortiqcha summa chegaradan kichik yoki unga teng bo‘lsa, 353-moddadagi qaytarmaslik qoidasi qo‘llanadi." /> : <>
        <p className="eyebrow">SIZ KIRITGAN BHM BO‘YICHA</p><h3 className="lab-result-label">20 foizlik chegara</h3><div className="lab-big-number">{money(result.threshold)}<span>so‘m</span></div>
        <Formula>{money(result.bhm)} × 0,2 = {money(result.threshold)}</Formula>
        <Notice kind={result.withinBoundary ? 'warning' : 'success'}><strong>{result.withinBoundary ? 'Qaytarilmaydigan chegara ichida.' : '20 foizlik chegaradan yuqori.'}</strong><p>{money(result.excess)} {result.equalsBoundary ? '=' : result.withinBoundary ? '<' : '>'} {money(result.threshold)} so‘m. {result.withinBoundary ? '353-moddaga ko‘ra ushbu miqdor bojxona organi tomonidan qaytarilmaydi.' : 'Ushbu chegara bo‘yicha cheklov yo‘q. Qolgan huquqiy shartlar alohida tekshiriladi.'}</p></Notice>
        {result.equalsBoundary && <p className="lab-boundary-note"><strong>Aynan tenglik ham hisobga olinadi.</strong> Qonunda “20 foizidan kam” emas, “20 foizidan oshmasa” deyilgan.</p>}
      </>}
    </div></div>
    <div className="lab-inline-example"><span className="badge">Shartli o‘quv misoli</span><p>BHMni <strong>400 000 so‘m</strong> deb olsak, 20% — <strong>80 000 so‘m</strong>. Ortiqcha summa ham 80 000 so‘m bo‘lsa, u qaytarilmaydi. Bu misoldagi BHM amaldagi qiymat sifatida berilmagan.</p></div>
    <SourceNote article={353} />
  </>;
}

function DebtTool({ onActivity }: ActivityProps) {
  const [values, setValues] = useState({ excess: '', debt: '', penalty: '', interest: '' });
  const [consent, setConsent] = useState(false), [error, setError] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateDebt> | null>(null);
  function change(key: keyof typeof values, value: string) { setValues(v => ({ ...v, [key]: value })); setResult(null); setError(''); }
  function submit(e: FormEvent) {
    e.preventDefault();
    try { setResult(calculateDebt(parseAmount(values.excess), parseAmount(values.debt), parseAmount(values.penalty), parseAmount(values.interest), consent)); setError(''); onActivity('lab-debt'); }
    catch(e) { setError(e instanceof Error ? e.message : 'Summalarni tekshiring.'); setResult(null); }
  }
  return <>
    <div className="lab-tool-heading"><div><span className="badge">357-modda</span><h2>Qarzdorlikni hisobga oling</h2><p>Ortiqcha mablag‘ bilan qarz qoplashda to‘lovchining roziligi hal qiluvchi shart.</p></div></div>
    <div className="lab-workspace"><form className="lab-form-card" onSubmit={submit} noValidate>
      <p className="eyebrow">HISOB-KITOB TARKIBI</p>
      <AmountField id="debt-excess" label="Ortiqcha summa" value={values.excess} onChange={v => change('excess', v)} />
      <AmountField id="debt-principal" label="Bojxona to‘lovlari bo‘yicha qarz" value={values.debt} onChange={v => change('debt', v)} />
      <div className="lab-field-pair"><AmountField id="debt-penalty" label="Penya" value={values.penalty} onChange={v => change('penalty', v)} /><AmountField id="debt-interest" label="Qarzdorlik bo‘yicha foiz" value={values.interest} onChange={v => change('interest', v)} /></div>
      <label className="lab-consent"><input type="checkbox" checked={consent} onChange={e => {setConsent(e.target.checked); setResult(null);}} /><span><strong>To‘lovchi qarzdorlikni qoplashga rozi</strong><small>Bu o‘quv mashqidagi shartli rozilik.</small></span></label>
      {error && <p className="lab-form-error" role="alert"><Icon name="alert" size={18} />{error}</p>}
      <button className="btn btn-primary lab-submit" type="submit">Hisob-kitobni ko‘rish</button>
      <button className="lab-sample-button" type="button" onClick={() => {setValues({excess:'15000000',debt:'4000000',penalty:'500000',interest:'0'});setConsent(false);setResult(null);setError('');}}>15 mln — shartli o‘quv misoli</button>
    </form><div className="lab-result-card" aria-live="polite" aria-atomic="true">
      {!result ? <ResultPlaceholder formula="Jami qarzdorlik = qarz + penya + foiz" note="Rozilik katagini belgilang yoki belgilamasdan hisoblang. Ikkala holatdagi farqni solishtiring." /> : <>
        <p className="eyebrow">{result.consent ? 'ROZILIK BERILGAN' : 'ROZILIK BERILMAGAN'}</p><h3 className="lab-result-label">Hisobdagi ortiqcha qoldiq</h3><div className="lab-big-number">{money(result.refundableBalance)}<span>so‘m</span></div>
        <div className="lab-number-rows"><div><span>Jami qarzdorlik</span><strong>{money(result.totalDebt)} so‘m</strong></div><div><span>Qoplanadigan qarz</span><strong>{money(result.coveredDebt)} so‘m</strong></div><div className={result.remainingDebt > 0 ? 'lab-debt-remains' : ''}><span>Qolgan qarzdorlik</span><strong>{money(result.remainingDebt)} so‘m</strong></div></div>
        {result.consent ? <>
          <Formula>Qoplash = min({money(result.excess)}, {money(result.totalDebt)}) = {money(result.coveredDebt)}<br />Qoldiq = max({money(result.excess)} − {money(result.totalDebt)}, 0) = {money(result.refundableBalance)}</Formula>
          <div className="lab-bar" role="img" aria-label={`${money(result.coveredDebt)} so‘m qarzga, ${money(result.refundableBalance)} so‘m ortiqcha qoldiq.`}><span style={{width:`${result.excess ? result.coveredDebt / result.excess * 100 : 0}%`}} /><span className="lab-bar-gold" style={{width:`${result.excess ? result.refundableBalance / result.excess * 100 : 0}%`}} /></div>
          <div className="lab-bar-legend"><span><i />Qarzga yo‘naltiriladi</span><span><i className="gold" />Ortiqcha qoldiq</span></div>
          {result.remainingDebt > 0 && <Notice kind="warning">Ortiqcha mablag‘ qarzning hammasini qoplamaydi. {money(result.remainingDebt)} so‘m qarzdorlik qoladi.</Notice>}
        </> : <Notice kind="warning"><strong>Avtomatik chegirma qilinmadi.</strong><p>Rozilik bo‘lmagani uchun qoplash — 0 so‘m. Ortiqcha mablag‘ va qarzdorlik alohida qoladi; bu natija qaytarishga avtomatik ruxsat degani emas.</p></Notice>}
      </>}
    </div></div>
    <div className="lab-inline-example"><span className="badge">Shartli o‘quv misoli</span><p>Rozilik bo‘lsa: <strong>15 mln − (4 mln qarz + 0,5 mln penya + 0 foiz) = 10,5 mln so‘m</strong>. Qaytarishning boshqa shartlari ham bajarilgan bo‘lishi kerak.</p></div>
    <Notice>Qarzdorlik tarkibidagi <strong>foiz</strong> bilan qaytarilayotgan mablag‘ga hisoblanadigan foizni ajrating: qaytariladigan summaga foiz to‘lanmaydi va u indeksatsiya qilinmaydi.</Notice>
    <SourceNote article={357} />
  </>;
}

const deadlineScenarios = [
  { id:'general', label:'Oddiy ortiqcha to‘lov', period:'3y', event:'payment', article:353,
    body:'Tovar to‘lov nazarda tutilgan bojxona rejimiga joylashtirilgan. Texnik xato tufayli ortiqcha to‘lov aniqlandi. Maxsus rejimga bog‘liq istisno yo‘q.',
    explanation:'Umumiy muddat — uch yil. Uning boshlanishi ortiqcha to‘lov aniqlangan kun emas, tovar to‘lovni nazarda tutuvchi bojxona rejimiga joylashtirilgan sanadir.' },
  { id:'certificate', label:'Rejim va sertifikat', period:'1y', event:'payment', article:353,
    body:'Erkin savdo rejimi tiklandi. To‘lovchi tovarning kelib chiqishi to‘g‘risidagi lozim darajada rasmiylashtirilgan sertifikatni bojxona organiga taqdim etmoqda.',
    explanation:'Maxsus muddat — bir yil. U to‘lov paytidan, ya’ni tegishli to‘lovli rejimga joylashtirish sanasidan hisoblanadi. Rejim qo‘llanishi/tiklanishi va to‘g‘ri sertifikat zarur; sertifikat olingan sana muddatni qayta boshlamaydi.' },
  { id:'reexport', label:'Reeksport', period:'2y', event:'import', article:35,
    body:'Avval import rejimiga joylashtirilgan tovarning nuqsoni aniqlandi va u reeksport qilinadi. Tovar ta’mirlanmagan va faqat qaytarishga sabab bo‘lgan nuqsonni aniqlash uchun zarur doirada ishlatilgan.',
    explanation:'35-moddaga ko‘ra reeksport import rejimiga joylashtirish ma’lum qilingan kundan ikki yil ichida bajarilishi kerak. Faqat amalda reeksport qilingan qism uchun boj va soliqlar qaytariladi. Bu rejim muddati va shartlari, oddiy arizaga alohida ikki yillik muddat emas.' },
  { id:'reimport', label:'Reimport', period:'3y', event:'export', article:59,
    body:'Eksport qilingan tovarni ayni olib chiqqan shaxs qayta olib kirib, reimportga ma’lum qiladi. Bu vaziyat vaqtincha olib chiqish yoki qayta ishlash qoldig‘iga taalluqli emas.',
    explanation:'59-moddadagi umumiy shart — tegishli eksport rejimiga joylashtirilgan paytdan uch yil ichida reimportga ma’lum qilish. Eksport sanasi — shu rejimdagi deklaratsiya rasmiylashtirilgan sana. Vaqtincha olib chiqish hamda qayta ishlash qoldig‘ida tegishli ruxsat etilgan muddatlar qo‘llanadi. 58-moddadagi qaytarish shartlari ham saqlanadi.' },
];
const periodOptions = [{id:'1y',text:'1 yil'},{id:'2y',text:'2 yil'},{id:'3y',text:'3 yil'},{id:'10d',text:'10 ish kuni'}];
const eventOptions = [
  {id:'payment',text:'To‘lovni nazarda tutuvchi rejimga joylashtirilgan sana'},
  {id:'import',text:'Import rejimiga joylashtirish ma’lum qilingan kun'},
  {id:'export',text:'Tegishli eksport rejimiga joylashtirilgan payt'},
  {id:'discovery',text:'Ortiqcha to‘lov aniqlangan kun'},
  {id:'application',text:'Ariza va zarur hujjatlar taqdim etilgan kunning ertasi'},
];

function DeadlineTool({ onActivity,completed }: ActivityProps & {completed:string[]}) {
  const [scenarioIndex,setScenarioIndex] = useState(0), [period,setPeriod] = useState(''), [event,setEvent] = useState('');
  const [checked,setChecked] = useState(false), [solved,setSolved] = useState<string[]>(()=>deadlineScenarios.filter(s=>completed.includes(`lab-deadline-${s.id}`)||completed.includes('lab-deadline')).map(s=>s.id)), [error,setError] = useState('');
  const item = deadlineScenarios[scenarioIndex], correct = period === item.period && event === item.event;
  function switchScenario(index:number) {setScenarioIndex(index);setPeriod('');setEvent('');setChecked(false);setError('');}
  function check(e:FormEvent) {
    e.preventDefault();
    if (!period || !event) { setError('Muddatni ham, uning boshlanish hodisasini ham tanlang.');return; }
    setError('');setChecked(true);
    if (correct) {const next=Array.from(new Set([...solved,item.id]));setSolved(next);onActivity(`lab-deadline-${item.id}`);if(next.length === deadlineScenarios.length) onActivity('lab-deadline');}
  }
  return <>
    <div className="lab-tool-heading"><div><span className="badge">353, 35 va 59-moddalar</span><h2>To‘g‘ri muddatni tanlang</h2><p>Faqat sonni emas, vaqt hisobi qaysi hodisadan boshlanishini ham aniqlang.</p></div><span className="lab-unit-note">{solved.length} / 4 vaziyat yechildi</span></div>
    <div className="lab-scenario-tabs" aria-label="Vaziyatni tanlash">{deadlineScenarios.map((s,i)=><button key={s.id} className={scenarioIndex===i?'active':''} type="button" onClick={()=>switchScenario(i)} aria-pressed={scenarioIndex===i}>{solved.includes(s.id)&&<Icon name="check" size={16}/>} {s.label}</button>)}</div>
    <div className="lab-scenario"><span className="badge">Shartli o‘quv misoli</span><p>{item.body}</p></div>
    <form onSubmit={check} className="lab-deadline-form">
      <fieldset><legend>1. Qaysi muddat qo‘llanadi?</legend><div className="lab-period-options">{periodOptions.map(p=><label key={p.id} className={period===p.id?'selected':''}><input type="radio" name="deadline-period" value={p.id} checked={period===p.id} onChange={()=>{setPeriod(p.id);setChecked(false);}}/><span>{p.text}</span></label>)}</div></fieldset>
      <div className="lab-field"><label htmlFor="deadline-event">2. Muddat qaysi hodisadan boshlanadi?</label><div className="lab-select-wrap"><select id="deadline-event" value={event} onChange={e=>{setEvent(e.target.value);setChecked(false);}}><option value="">Boshlanish hodisasini tanlang</option>{eventOptions.map(o=><option key={o.id} value={o.id}>{o.text}</option>)}</select><Icon name="down" size={18}/></div></div>
      {error&&<p className="lab-form-error" role="alert">{error}</p>}<button className="btn btn-primary" type="submit">Javobni tekshirish</button>
    </form>
    {checked&&<div className="lab-feedback" aria-live="polite"><Notice kind={correct?'success':'error'}><strong>{correct?'To‘g‘ri: muddat ham, boshlanish hodisasi ham mos.':'Hali to‘g‘ri emas. Quyidagi asos bilan solishtiring.'}</strong><p>{item.explanation}</p>{!correct&&<p><strong>To‘g‘ri juftlik:</strong> {periodOptions.find(p=>p.id===item.period)?.text} · {eventOptions.find(e=>e.id===item.event)?.text}.</p>}</Notice><SourceNote article={item.article}/></div>}
    <div className="lab-decision-timeline"><p className="eyebrow">QAROR QABUL QILISHNING ALOHIDA MUDDATI</p><h3>10 ish kuni — qaror uchun</h3><div className="lab-timeline-stages"><div><span className="lab-timeline-dot"/><strong>Ariza + zarur hujjatlar</strong><p>Ikkala shart ham bajariladi.</p></div><div><span className="lab-timeline-dot"/><strong>Ertasidan hisob boshlanadi</strong><p>10 ish kuni ichida qaror qabul qilinadi.</p></div><div><span className="lab-timeline-dot lab-timeline-dot-hollow"/><strong>Zarur bo‘lsa, yana ≤ 10 ish kuni</strong><p>Faqat qo‘shimcha tekshiruv talab etilganda.</p></div></div><Notice>Bu pul hisobvaraqqa tushadigan aniq sana emas. Ish va bayram kunlari kalendari asosida aniq sana hisoblanmayapti.</Notice><SourceNote article={356}/></div>
  </>;
}

const mainSteps = [
  {id:'application',title:'Ariza va hujjatlar',body:'Tegishli bojxona organiga taqdim etiladi.'},
  {id:'check',title:'Ma’lumotlarni tekshirish',body:'Asoslar, muddat va dalillar ko‘rib chiqiladi.'},
  {id:'decision',title:'Qaror qabul qilish',body:'Ijobiy qaror yoki asoslantirilgan rad etish.'},
];
const positiveSteps = [
  {id:'notice',title:'Yozma xabar',body:'Arizachiga ijobiy qaror ma’lum qilinadi.'},
  {id:'reconcile',title:'Taqqoslash dalolatnomasi',body:'Arizachi va bojxona organi birgalikda tuzadi.'},
  {id:'transfer',title:'Tuzatish va mablag‘ni o‘tkazish',body:'357-moddadagi tartib va yo‘nalishlar hisobga olinadi.'},
];
type Step = typeof mainSteps[number];

function OrderList({steps,setSteps,label}:{steps:Step[];setSteps:(steps:Step[])=>void;label:string}) {
  const [dragId,setDragId]=useState<string|null>(null);
  const [message,setMessage]=useState('');
  function move(index:number, delta:number) {
    const target=index+delta;if(target<0||target>=steps.length)return;
    const next=[...steps];[next[index],next[target]]=[next[target],next[index]];setSteps(next);setMessage(`${steps[index].title}: ${target+1}-o‘ringa ko‘chirildi.`);
  }
  function drop(target:number) {
    const from=steps.findIndex(s=>s.id===dragId);if(from<0||from===target)return;
    const next=[...steps];const [step]=next.splice(from,1);next.splice(target,0,step);setSteps(next);setDragId(null);setMessage(`${step.title}: ${target+1}-o‘ringa ko‘chirildi.`);
  }
  return <div className="lab-order-group"><h3>{label}</h3><ol className="lab-order-list">{steps.map((step,index)=><li key={step.id} draggable onDragStart={()=>setDragId(step.id)} onDragEnd={()=>setDragId(null)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();drop(index);}} className={dragId===step.id?'dragging':''}>
    <span className="lab-drag-handle" aria-hidden="true">⋮⋮</span><span className="lab-order-number">{index+1}</span><div className="lab-order-description"><strong>{step.title}</strong><p>{step.body}</p></div><div className="lab-move-controls"><button type="button" onClick={()=>move(index,-1)} disabled={index===0} aria-label={`${step.title}: yuqoriga ko‘chirish`} title="Yuqoriga ko‘chirish"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 14 6-6 6 6"/></svg></button><button type="button" onClick={()=>move(index,1)} disabled={index===steps.length-1} aria-label={`${step.title}: pastga ko‘chirish`} title="Pastga ko‘chirish"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 10 6 6 6-6"/></svg></button></div>
  </li>)}</ol><span className="lab-sr-only" aria-live="polite">{message}</span></div>;
}

function ProcessTool({onActivity}:ActivityProps) {
  const [main,setMain]=useState([mainSteps[2],mainSteps[0],mainSteps[1]]);
  const [positive,setPositive]=useState([positiveSteps[2],positiveSteps[1],positiveSteps[0]]);
  const [checked,setChecked]=useState(false);
  const mainCorrect=main.every((s,i)=>s.id===mainSteps[i].id),positiveCorrect=positive.every((s,i)=>s.id===positiveSteps[i].id);
  function check(){setChecked(true);if(mainCorrect&&positiveCorrect)onActivity('lab-process');}
  return <>
    <div className="lab-tool-heading"><div><span className="badge">355–357-moddalar</span><h2>Jarayonni to‘g‘ri tartiblang</h2><p>Bosqichlarni tutqichdan sudrang yoki yuqoriga/pastga tugmalari bilan joylashtiring.</p></div></div>
    <div className="lab-process-layout"><OrderList steps={main} setSteps={s=>{setMain(s);setChecked(false);}} label="Dastlabki uch bosqich"/>
      <div className="lab-process-branches"><div className="lab-positive-branch"><span className="lab-branch-label"><Icon name="check" size={18}/>Ijobiy qaror</span><OrderList steps={positive} setSteps={s=>{setPositive(s);setChecked(false);}} label="Qarordan keyingi tartib"/></div><div className="lab-negative-branch"><span className="lab-branch-label"><Icon name="alert" size={18}/>Rad etish</span><h3>Asoslantirilgan yozma xabar</h3><p>Qabul qilingan qaror va rad etishning asoslantirilgan sabablari arizachiga yozma shaklda bildiriladi.</p></div></div>
    </div>
    <div className="lab-process-actions"><button type="button" className="btn btn-primary" onClick={check}>Tartibni tekshirish</button><button type="button" className="btn btn-secondary" onClick={()=>{setMain([mainSteps[2],mainSteps[0],mainSteps[1]]);setPositive([positiveSteps[2],positiveSteps[1],positiveSteps[0]]);setChecked(false);}}>Qayta joylashtirish</button></div>
    {checked&&<div className="lab-feedback" aria-live="polite"><Notice kind={mainCorrect&&positiveCorrect?'success':'error'}><strong>{mainCorrect&&positiveCorrect?'To‘g‘ri! Jarayonning ikkala qismi ham tartiblandi.':'Tartibni yana tekshiring.'}</strong><p>{!mainCorrect?'Dastlabki bosqichlar: ariza va hujjatlar, ma’lumotlarni tekshirish, qaror qabul qilish.':'Dastlabki uch bosqich to‘g‘ri.'}</p><p>{!positiveCorrect?'Ijobiy tarmoq: yozma xabar, taqqoslash dalolatnomasi, tuzatish va mablag‘ni o‘tkazish.':'Ijobiy qarordan keyingi tartib to‘g‘ri.'}</p></Notice><SourceNote article={356}/><SourceNote article={357}/></div>}
    <p className="lab-keyboard-help"><Icon name="info" size={17}/>Klaviaturada Tab bilan tugmani tanlang, Enter yoki bo‘sh joy bilan bosqichni ko‘chiring. Sensorli ekranda shu tugmalardan foydalaning.</p>
    <SourceNote article={355}/>
  </>;
}

export default function LabPage({onActivity,completed,activeTab='excess',onTabChange}:LabProps) {
  const [active,setActiveState]=useState(tabs.some(t=>t.id===activeTab)?activeTab:'excess');
  const setActive=(id:string)=>{setActiveState(id);onTabChange?.(id);};
  const tabRefs=useRef<(HTMLButtonElement|null)[]>([]);
  const count=tabs.filter(t=>completed.includes(`lab-${t.id}`)).length;
  function tabKey(e:KeyboardEvent,index:number){let next=index;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();setActive(tabs[next].id);tabRefs.current[next]?.focus();}
  return <div className="lab-page">
    <header className="lab-page-header"><div><p className="eyebrow">AMALIY LABORATORIYA</p><h1 id="page-title" tabIndex={-1}>Bilimni amalda sinang.</h1><p>Hisoblang, solishtiring va huquqiy shartlarni bir-biridan ajrating.</p></div><div className="lab-completion"><span>{count}<small>/ 5</small></span><p>mashq bajarilgan</p></div></header>
    <div className="lab-tabs" role="tablist" aria-label="Amaliy vositalar">{tabs.map((tab,i)=><button key={tab.id} id={`lab-tab-${tab.id}`} ref={el=>{tabRefs.current[i]=el;}} role="tab" aria-selected={active===tab.id} aria-controls={`lab-panel-${tab.id}`} tabIndex={active===tab.id?0:-1} className={active===tab.id?'active':''} onClick={()=>setActive(tab.id)} onKeyDown={e=>tabKey(e,i)}><Icon name={tab.icon} size={19}/><span>{tab.title}</span>{completed.includes(`lab-${tab.id}`)&&<span className="lab-tab-complete" aria-label="Bajarilgan"><Icon name="check" size={14}/></span>}</button>)}</div>
    <section className="lab-panel" role="tabpanel" id={`lab-panel-${active}`} aria-labelledby={`lab-tab-${active}`} tabIndex={0}>
      {active==='excess'&&<ExcessTool onActivity={onActivity}/>}{active==='bhm'&&<BhmTool onActivity={onActivity}/>}{active==='debt'&&<DebtTool onActivity={onActivity}/>}{active==='deadline'&&<DeadlineTool onActivity={onActivity} completed={completed}/>}{active==='process'&&<ProcessTool onActivity={onActivity}/>}
    </section>
  </div>;
}
