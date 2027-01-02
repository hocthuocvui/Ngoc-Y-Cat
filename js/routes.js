// Real document navigation on GitHub Pages, with an addressable fallback for dynamic items.
export const paths=Object.freeze({
 home:'',library:'thu-vien', 'node/tcm':'yhct','node/tcm-found':'yhct/kien-thuc-co-ban',
 'node/tcm-theory':'yhct/kien-thuc-co-ban/ly-luan','node/tcm-pathology':'yhct/kien-thuc-co-ban/benh-hoc',
 'node/tcm-diagnosis':'yhct/kien-thuc-co-ban/chan-doan','node/tcm-drugs':'yhct/dung-thuoc',
 'node/tcm-review':'yhct/dung-thuoc/on-tap', 'node/herbs':'yhct/dung-thuoc/duoc-lieu',
 'node/formulas':'yhct/dung-thuoc/phuong-te', 'node/tcm-nondrug':'yhct/khong-dung-thuoc',
 'node/modern':'yhhd','node/modern-found':'yhhd/kien-thuc-co-ban',
 'node/modern-disease':'yhhd/chuyen-khoa','node/modern-disease-1':'yhhd/chuyen-khoa/noi',
 'node/modern-disease-2':'yhhd/chuyen-khoa/ngoai','node/modern-disease-3':'yhhd/chuyen-khoa/san',
 'node/modern-disease-4':'yhhd/chuyen-khoa/nhi','node/peds-diarrhea':'yhhd/chuyen-khoa/nhi/tieu-chay-cap',
 'node/peds-malnutrition':'yhhd/chuyen-khoa/nhi/suy-dinh-duong','node/peds-pneumonia':'yhhd/chuyen-khoa/nhi/viem-phoi',
 'node/peds-nutrition':'yhhd/chuyen-khoa/nhi/nhu-cau-dinh-duong','node/peds-development':'yhhd/chuyen-khoa/nhi/phat-trien',
 'node/peds-vaccination':'yhhd/chuyen-khoa/nhi/tiem-chung','node/peds-fever':'yhhd/chuyen-khoa/nhi/sot','node/peds-imci':'yhhd/chuyen-khoa/nhi/imci',
 'node/modern-skills':'yhhd/ky-nang','node/modern-tests':'yhhd/can-lam-sang',
 'node/modern-treatment':'yhhd/dieu-tri','node/disease':'cam-nang-benh-ly',
 study:'on-tap',notes:'so-tay',ward:'di-buong',saved:'da-luu',settings:'cai-dat',ask:'hoi-chatgpt'
});
const kinds=new Set(['home','library','node','record','herbs','materia','formulas','search','study','review','compare','notes','ward','saved','ask','settings','edit','mnemonics']);
export function decodeHash(h){try{return decodeURIComponent(h.replace(/^#/,''))}catch{return ''}}
export const validRoute=r=>typeof r==='string'&&kinds.has(r.split('/')[0]);
export function pageURL(r,base=document.baseURI){
 if(!validRoute(r))return new URL('./',base).href;
 if(Object.hasOwn(paths,r))return new URL(paths[r]?paths[r]+'/':'./',base).href;
 const url=new URL('./',base);url.searchParams.set('page',r);return url.href;
}
export function readRoute(loc=location,entry=document.body.dataset.route||'home'){
 const hash=decodeHash(loc.hash);if(validRoute(hash))return hash;
 const q=new URLSearchParams(loc.search).get('page');return validRoute(q)?q:entry;
}
export function rewriteLinks(root=document){
 for(const a of root.querySelectorAll('a[href^="#"]')){
  const r=decodeHash(a.getAttribute('href'));if(validRoute(r))a.href=pageURL(r);
 }
}

