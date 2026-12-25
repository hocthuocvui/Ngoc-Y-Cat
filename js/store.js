const DB='ngoc-y-cac-v1';
export const initial=()=>({records:[],hidden:[],folders:[{id:'notes-tcm',title:'Note YHCT',parent:null},{id:'notes-modern',title:'Note YHHĐ',parent:null}],notes:[],wards:[],favorites:[],collections:[{id:'default',title:'Yêu thích'}],history:[],markedQuestions:[],customTree:[],settings:{theme:'light'},version:1});
let db;
export async function open(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('local');req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
export async function load(){await open();return new Promise((res,rej)=>{const r=db.transaction('local').objectStore('local').get('state');r.onsuccess=()=>res({...initial(),...(r.result||{})});r.onerror=()=>rej(r.error)})}
let tail=Promise.resolve();
export function save(state){const snapshot=structuredClone(state);tail=tail.catch(()=>{}).then(()=>new Promise((res,rej)=>{const tx=db.transaction('local','readwrite');tx.objectStore('local').put(snapshot,'state');tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)}));return tail}
const cache={};export async function dataset(name){if(!cache[name])cache[name]=fetch('./data/'+name+'.json').then(r=>{if(!r.ok)throw Error('Không tải được '+name);return r.json()}).catch(e=>{delete cache[name];throw e});return cache[name]}
export async function publicRecords(){const [h,f,x]=await Promise.all([dataset('herbs'),dataset('formulas'),dataset('public-extra')]);return [...new Map([...h,...f,...x].map(r=>[r.id,r])).values()]}
export function mergeRecords(base,state){return [...new Map([...base,...state.records].map(r=>[r.id,r])).values()].filter(r=>!state.hidden.includes(r.id))}
export function download(name,value,mime='application/json'){const blob=new Blob([typeof value==='string'?value:JSON.stringify(value,null,2)],{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
