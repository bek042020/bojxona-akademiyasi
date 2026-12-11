import type { Question, ModuleId } from '../data/types.ts';
export const STORAGE_KEY = 'bojxona49-progress-v1';
export const MODULE_IDS:ModuleId[]=[1,2,3,4,5];
export interface ExamSession { id:string; questionIds:string[]; orders:Record<string,string[]>; answers:Record<string,string>; startedAt:string; step:number }
export interface Attempt { id:string; finishedAt:string; correct:number; total:number; byModule:Record<number,{correct:number;total:number}>; answers:Record<string,string>; questionIds:string[] }
export interface Progress { version:1; completedLessons:ModuleId[]; activities:string[]; practice:Record<string,string>; attempts:Attempt[]; exam:ExamSession|null; lastLesson:ModuleId; lastRoute:string; labTab:string }
export function freshProgress():Progress { return {version:1,completedLessons:[],activities:[],practice:{},attempts:[],exam:null,lastLesson:1,lastRoute:'/',labTab:'excess'}; }
export function shuffle<T>(items:T[],random:()=>number=Math.random):T[] { const a=[...items]; for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a; }
export function selectExam(bank:Question[],random:()=>number=Math.random):Question[] {
  const result:Question[]=[];
  for(const id of MODULE_IDS){const pool=bank.filter(q=>q.module===id);if(pool.length<3)throw new Error('Har modulda kamida 3 ta savol bo‘lishi kerak.');result.push(...shuffle(pool,random).slice(0,3));}
  if(new Set(result.map(q=>q.id)).size!==15)throw new Error('Takrorlangan savol identifikatori.');
  return shuffle(result,random);
}
export function createExam(bank:Question[]):ExamSession { const qs=selectExam(bank);return {id:globalThis.crypto?.randomUUID?.()??`exam-${Date.now()}-${Math.random()}`,questionIds:qs.map(q=>q.id),orders:Object.fromEntries(qs.map(q=>[q.id,shuffle(q.choices.map(c=>c.id))])),answers:{},startedAt:new Date().toISOString(),step:0}; }
export function gradeExam(exam:ExamSession,bank:Question[],finishedAt=new Date().toISOString()):Attempt {
  const byModule:Attempt['byModule']=Object.fromEntries(MODULE_IDS.map(id=>[id,{correct:0,total:0}]));let correct=0;
  for(const id of exam.questionIds){const q=bank.find(x=>x.id===id);if(!q)throw new Error('Test savoli topilmadi.');byModule[q.module].total++;if(exam.answers[id]===q.correctId){correct++;byModule[q.module].correct++;}}
  return {id:exam.id,finishedAt,correct,total:exam.questionIds.length,byModule,answers:{...exam.answers},questionIds:[...exam.questionIds]};
}
export function readProgress():{progress:Progress;warning:string} {
  try { const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return{progress:freshProgress(),warning:''};const p=JSON.parse(raw);
    if(p.version!==1||!Array.isArray(p.completedLessons)||!Array.isArray(p.activities)||typeof p.practice!=='object'||p.practice===null||!Array.isArray(p.attempts))throw new Error('format');
    const safe:Progress={...freshProgress(),...p,completedLessons:p.completedLessons.filter((v:number)=>MODULE_IDS.includes(v as ModuleId)),activities:p.activities.filter((v:unknown)=>typeof v==='string'),lastLesson:MODULE_IDS.includes(p.lastLesson)?p.lastLesson:1};
    if(safe.exam&&(!Array.isArray(safe.exam.questionIds)||safe.exam.questionIds.length!==15||!safe.exam.answers||!safe.exam.orders))safe.exam=null;
    return{progress:safe,warning:''};
  }catch{return{progress:freshProgress(),warning:'Brauzer saqlangan natijalarni o‘qiy olmadi. Hozirgi seansda o‘rganishni davom ettirishingiz mumkin.'};}
}
export const formatDate=(s:string)=>new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Asia/Tashkent'}).format(new Date(s)).replaceAll('/', '.');
