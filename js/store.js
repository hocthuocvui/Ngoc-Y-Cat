const DB='ngoc-y-cac-v1';
export const initial=()=>({records:[],hidden:[],folders:[{id:'notes-tcm',title:'Note YHCT',parent:null},{id:'notes-modern',title:'Note YHHĐ',parent:null}],notes:[],wards:[],favorites:[],collections:[{id:'default',title:'Yêu thích'}],history:[],markedQuestions:[],customTree:[],settings:{theme:'light'},version:1});
let db;
export async function open(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('local');req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
export async function load(){await open();return new Promise((res,rej)=>{const r=db.transaction('local').objectStore('local').get('state');r.onsuccess=()=>res({...initial(),...(r.result||{})});r.onerror=()=>rej(r.error)})}
let tail=Promise.resolve();
export function save(state){const snapshot=structuredClone(state);tail=tail.catch(()=>{}).then(()=>new Promise((res,rej)=>{const tx=db.transaction('local','readwrite');tx.objectStore('local').put(snapshot,'state');tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)}));return tail}
const cache={};export async function dataset(name){if(!cache[name])cache[name]=fetch('./data/'+name+'.json').then(r=>{if(!r.ok)throw Error('Không tải được '+name);return r.json()}).catch(e=>{delete cache[name];throw e});return cache[name]}
// Public, read-only feed shared with Chinh phục thuốc YHCT cùng Ngọc.
const SHARE_ROOT='https://hocthuocvui.github.io/hocthuocvui/';
const SHARE_CACHE='ngoc-y-cac-shared-herbs-v1';
const sharedNorm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const sharedFields=['part','taste','meridian','uses','recognition','mnemonic','explanation'];
const validFeed=d=>d?.version===1&&typeof d.updatedAt==='string'&&Number.isFinite(Date.parse(d.updatedAt))&&Array.isArray(d.herbs);
const sharedImage=p=>typeof p==='string'&&/^images\/drive-sync\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/i.test(p)?SHARE_ROOT+p:'';
const isSharedImage=p=>typeof p==='string'&&p.startsWith(SHARE_ROOT+'images/drive-sync/')&&!!sharedImage(p.slice(SHARE_ROOT.length));
async function sharedHerbs(){
 let old;try{old=JSON.parse(localStorage.getItem(SHARE_CACHE)||'null');if(!validFeed(old))old=null}catch{}
 try{const res=await fetch(SHARE_ROOT+'drive-sync.json',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!res.ok)throw Error('Không tải được kho thuốc chung');const d=await res.json();if(!validFeed(d))throw Error('Dữ liệu kho chung không hợp lệ');if(old&&Date.parse(old.updatedAt)>Date.parse(d.updatedAt))return old;try{localStorage.setItem(SHARE_CACHE,JSON.stringify(d))}catch{}return d}catch(e){console.warn('Kho thuốc chung:',e.message);return old||null}
}
function sharedPaths(group,tax){
 const n=sharedNorm(group);if(!n)return [['chua-ro','chua-ro']];
 for(const [k,label,,,subs] of tax)for(const [sub,...names] of subs||[])if(names.some(x=>sharedNorm(x)===n))return [[k,sub]];
 for(const [k,label] of tax)if([sharedNorm(label),sharedNorm(label).replace(/^thuoc /,'')].includes(n))return [[k,'chua-ro']];
 return [['chua-ro','chua-ro']];
}
const joinSource=(old,label)=>[...new Set(String(old||'').split('\n').filter(Boolean).concat(label||[]))].join('\n');
export function mergeSharedHerbs(input,feed,tax){
 if(!validFeed(feed))return input;
 const list=input.map(r=>({...r,fields:{...r.fields},images:[...(r.images||[])]}));
 for(const row of feed.herbs){
  if(!row||typeof row.name!=='string'||!sharedNorm(row.name))continue;
  const name=row.name.trim(),key=sharedNorm(name);
  let matches=list.filter(r=>r.type==='herb'&&sharedNorm(r.title)===key);
  if(!matches.length)matches=list.filter(r=>r.type==='herb'&&r.aliases?.some(a=>sharedNorm(a)===key));
  if(matches.length>1)continue;
  let r=matches[0];
  if(!r){let id='herb:drive-'+key.replace(/ /g,'-');let i=2;while(list.some(x=>x.id===id))id='herb:drive-'+key.replace(/ /g,'-')+'-'+i++;r={id,type:'herb',title:name,paths:sharedPaths(row.group,tax),aliases:[],fields:{},images:[],status:'review'};list.push(r)}
  const imgs=Array.isArray(row.images)?row.images.map(sharedImage).filter(Boolean):[];
  r.images=[...new Set([...imgs,...r.images])];
  if(Array.isArray(row.namImages))r.namImages=[...new Set([...(r.namImages||[]),...row.namImages.map(sharedImage).filter(src=>src&&r.images.includes(src))])];
  for(const f of sharedFields)if(typeof row[f]==='string'&&row[f].trim()&&!String(r.fields[f]||'').trim())r.fields[f]=row[f].trim();
  if(typeof row.source==='string'&&row.source.trim())r.source=joinSource(r.source,'Ghi chú / ảnh học tập Drive: '+row.source.trim());
 }
 return list;
}
export async function publicRecords(){const [h,f,x,t,d]=await Promise.all([dataset('herbs'),dataset('formulas'),dataset('public-extra'),dataset('taxonomy'),sharedHerbs()]);return [...new Map([...mergeSharedHerbs(h,d,t),...f,...x].map(r=>[r.id,r])).values()]}
export function mergeRecords(base,state){const map=new Map(base.map(r=>[r.id,r]));for(const local of state.records){const remote=map.get(local.id);const shared=(remote?.images||[]).filter(isSharedImage);map.set(local.id,local.type==='herb'&&shared.length?{...local,images:[...new Set([...(local.images||[]),...shared])],namImages:[...new Set([...(local.namImages||[]),...(remote?.namImages||[])])]}:local)}return [...map.values()].filter(r=>!state.hidden.includes(r.id))}
export function download(name,value,mime='application/json'){const blob=new Blob([typeof value==='string'?value:JSON.stringify(value,null,2)],{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
