import { lessons } from '../data/lessons';
import { cases } from '../data/cases';
import type { Progress } from '../lib/learning';
import { Icon } from './Icon';
import { ProgressRing } from './Shared';

export default function HomePage({progress}:{progress:Progress}) {
  const percent=progress.completedLessons.length*20;
  const started=Object.keys(progress.practice).length>0||progress.completedLessons.length>0||progress.lastLesson>1;
  const next=lessons.find(l=>!progress.completedLessons.includes(l.id))??lessons[4];
  return <>
    <div className="home-intro"><div><p className="eyebrow">BILIMDAN AMALIYOTGA</p><h1 id="page-title" tabIndex={-1}>Bugun yangi bilimga qadam qo‘ying.</h1></div><span className="soft-label"><Icon name="book" size={16}/> Mustaqil ta’lim</span></div>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content"><div className="hero-eyebrow"><span/> BOJXONA KODEKSI · 49-BOB</div><h2 id="hero-title">Bojxona to‘lovlarini<br/><em>qaytarish.</em></h2><p>Qonun normalarini tushuning, vaziyatlarni tahlil qiling va bilimingizni amaliyotda sinab ko‘ring.</p><div className="hero-actions"><a className="btn btn-gold" href={`#/lesson/${started?progress.lastLesson:1}`}><Icon name="play" size={18}/>{started?'Davom ettirish':'O‘rganishni boshlash'}</a><button className="hero-secondary" onClick={()=>document.getElementById('modules')?.scrollIntoView({behavior:'smooth'})}>Darslar bilan tanishish</button></div><div className="hero-foot"><Icon name="shield" size={16}/> 353–357-moddalar <span>•</span> Rasmiy manba: Lex.uz</div></div>
      <div className="hero-art" aria-label="Asosiy qoidalar: umumiy muddat 3 yil, qaror 10 ish kunida, chegara BHMning 20 foizi.">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="law-book"><div className="book-spine"/><div className="book-face"><Icon name="scale" size={59}/><span>O‘ZBEKISTON RESPUBLIKASI</span><strong>BOJXONA<br/>KODEKSI</strong><div className="book-rule"/><small>49-BOB</small></div><div className="book-pages"/></div>
        <div className="floating-note note-years"><span className="note-icon"><Icon name="calendar" size={18}/></span><div><strong>3 yil</strong><span>Umumiy muddat</span></div></div>
        <div className="floating-note note-days"><span className="note-icon"><Icon name="clock" size={18}/></span><div><strong>10 ish kuni</strong><span>Qaror qabul qilish</span></div></div>
        <div className="art-caption">Norma. Tushuncha. Amaliyot.</div>
      </div>
    </section>
    <div className="course-stats"><div><span className="stat-icon"><Icon name="book" size={23}/></span><div><strong>5 ta modul</strong><span>Bosqichma-bosqich o‘rganish</span></div></div><div><span className="stat-icon"><Icon name="case" size={23}/></span><div><strong>{cases.length} ta vaziyat</strong><span>Huquqiy tahlil va amaliy yechim</span></div></div><div><span className="stat-icon"><Icon name="quiz" size={23}/></span><div><strong>30 ta savol</strong><span>Bilimni mustahkamlash uchun</span></div></div></div>
    <div className="dashboard-grid"><section id="modules" className="modules-section"><div className="section-heading"><div><p className="eyebrow">SIZNING O‘QUV YO‘LINGIZ</p><h2>O‘quv dasturi</h2></div><span className="muted">{progress.completedLessons.length}/5 tugallandi</span></div><div className="module-list">{lessons.map(l=>{const done=progress.completedLessons.includes(l.id);return <a className={`module-row ${done?'completed':''}`} href={`#/lesson/${l.id}`} key={l.id}><span className="module-number">{done?<Icon name="check" size={20}/>:String(l.id).padStart(2,'0')}</span><div className="module-text"><span className="module-meta">{l.article}-MODDA <span>·</span> {l.minutes} daqiqa</span><h3>{l.shortTitle}</h3><p>{l.title}</p></div><span className="module-status">{done?'Tugallandi':l.id===next.id?'Boshlash':'Dars'}<Icon name={done?'check':'book'} size={17}/></span></a>})}</div><p className="small-note"><Icon name="info" size={15}/> Darslarni istalgan tartibda ochishingiz mumkin. Tavsiya: birinchi moduldan boshlang.</p></section>
      <aside className="dashboard-aside"><section className="progress-card"><div className="section-heading"><h2>Mening o‘zlashtirishim</h2><Icon name="chart" size={20}/></div><ProgressRing value={percent} size={123}/><strong>{percent===100?'Barcha darslar tugallandi':started?'Yaxshi boshladingiz':'Har bir qadam muhim'}</strong><p>{percent===100?'Yakuniy test bilan bilimingizni tekshiring.':`Besh darsdan ${progress.completedLessons.length} tasi yakunlangan. O‘z sur’atingizda davom eting.`}</p><a href="#/results" className="btn btn-secondary">Natijalarimni ko‘rish</a></section><section className="lab-teaser"><span className="teaser-icon"><Icon name="lab" size={25}/></span><span className="eyebrow">BILIMNI SINAB KO‘RING</span><h2>Raqamlar bilan<br/>ishlab ko‘ramizmi?</h2><p>Ortiqcha summa, BHM chegarasi va qarzdorlikni o‘zingiz hisoblang.</p><a href="#/lab" className="text-link">Amaliy laboratoriya <Icon name="lab" size={17}/></a></section></aside>
    </div>
    <section className="learning-outcomes"><div><p className="eyebrow">DARS YAKUNIDA</p><h2>Qoidani bilishdan —<br/>yechim topishgacha.</h2></div><div className="outcome-grid">{[{icon:'wallet',text:'Ortiqcha to‘lovni aniqlaysiz'},{icon:'calendar',text:'Tegishli muddatni ajratasiz'},{icon:'file',text:'Ariza va dalillarni tushunasiz'},{icon:'scale',text:'Hisob-kitobni asoslab berasiz'}].map(x=><div key={x.text}><Icon name={x.icon}/><span>{x.text}</span></div>)}</div></section>
  </>;
}
