import {esc} from './model.js?v=1.6.0';
import {pageURL} from './routes.js?v=1.6.0';
const home='modern-disease-4', doc='https://docs.google.com/document/d/1s2bzKAaplJIN0XdKGjOldW0vKvxxkUQ5eqh3sd551eg/edit';
const folder='https://drive.google.com/drive/folders/1-KIwbWdYrnHkPU2jEtflK0PPSKYvAvdQ';
const slides='https://drive.google.com/drive/folders/1wXtOvi_18Dq0RD91B15vwzFsYwczxUxc';
const lessons=[
 ['diarrhea','Tiêu chảy cấp','Mất nước · cơ chế · phác đồ','t.0','1J0vVCL3L0Ke_J_Tcxb9yuQj4rX7iOCFe','≈','https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease'],
 ['pneumonia','Viêm phổi trẻ em','Dấu hiệu hô hấp · phân biệt','t.fh67de8ei1iw','1SxR5pSCwygbqNL5pDu2xNE3emZUZIXLh','✚','https://www.who.int/news-room/fact-sheets/detail/pneumonia'],
 ['fever','Sốt ở trẻ em','Cơ chế · tiếp cận · phân loại','t.5g8fy7f7oqsx','157H0UBL3TTCMEvMWFMkDllW_HxhdSUZc','°','https://www.nice.org.uk/guidance/ng143'],
 ['imci','IMCI','Đánh giá lồng ghép · phân loại',null,'1kpev2evvr1FchT4cJKEyFGRtTZkrYIpw','⊕','https://iris.who.int/handle/10665/42939'],
 ['malnutrition','Suy dinh dưỡng','Nhân trắc · thể teo và thể phù','t.7v1j4hlfbdbc','1rwZ7Mbv8EazSwfGGYNmZwbyWqZARxeU8','↕','https://www.who.int/tools/child-growth-standards'],
 ['nutrition','Nhu cầu dinh dưỡng và ăn dặm','Đại chất · vi chất · ăn bổ sung','t.cisyoefp98d','1Xo62RGGoLaEp0-6f7XsvSkduo3zMCRGk','✿','https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding'],
 ['development','Phát triển tâm thần vận động','Vận động · ngôn ngữ · xã hội','t.kzchylvm0lhl','12ou0CpaM2whRO79KDGfueC85fVX7Xvtx','✧','https://www.cdc.gov/act-early/milestones/'],
 ['vaccination','Tiêm chủng','Vắc xin · miễn dịch · nhận diện','t.3zyy1sei8z32','1e-f09OSvs4IwICOKo6WsXwGy68AF0G6p','◇','https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html']
].map(([key,title,desc,tab,slide,icon,ref])=>({key,title,desc,tab,slide,icon,ref}));
const byKey=Object.fromEntries(lessons.map(l=>[l.key,l]));
export const isSupported=id=>id===home||!!byKey[id.slice(5)];
let view=null, run=null;
const href=(id,tool='')=>{const u=new URL(pageURL('node/'+id));if(tool)u.searchParams.set('tool',tool);return u.href};
const external=(url,label,sub='')=>'<a class="nhi-source" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><span><strong>'+esc(label)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span><span aria-hidden="true">↗</span></a>';
function link(id,tool,title,desc,icon='▤'){return '<a class="nhi-tile" href="'+esc(href(id,tool))+'"><span class="nhi-icon" aria-hidden="true">'+icon+'</span><span><strong>'+esc(title)+'</strong><small>'+esc(desc)+'</small></span><span aria-hidden="true">›</span></a>'}
function heading(title,sub=''){return '<h1>'+esc(title)+'</h1>'+(sub?'<p class="muted">'+esc(sub)+'</p>':'')}
const label={map:'Sơ đồ & bảng ghi nhớ',flash:'Flashcard',quiz:'Trắc nghiệm',case:'Ca lâm sàng',review:'Ôn tập tổng hợp',sources:'Thư viện tài liệu'};
const storage='ngoc-y-cac-nhi-review-v1';
function stats(){try{return JSON.parse(localStorage.getItem(storage)||'{}')||{}}catch{return {}}}
function saveStat(q,correct){try{const s=stats(),old=s[q.id]||{attempts:0};s[q.id]={attempts:old.attempts+1,correct,at:Date.now()};localStorage.setItem(storage,JSON.stringify(s))}catch{}}
function sourceLinks(l){return '<div class="nhi-source-grid">'+(l.tab?external(doc+'?tab='+l.tab,'Đọc đề cương chi tiết','Google Docs · Nội dung gốc'):external(folder,'Mở thư mục Nhi khoa','IMCI hiện chưa có tab đề cương'))+external('https://drive.google.com/file/d/'+l.slide+'/view','Slide giảng viên','Google Drive · Tài liệu gốc')+'</div>'}
function disclaimer(){return '<p class="nhi-note">Dùng cho ôn thi, không phải công cụ chẩn đoán hoặc kê đơn. Lịch tiêm, liều thuốc và phác đồ cần đối chiếu tài liệu chính thức hiện hành.</p>'}
function lessonGrid(list){return '<div class="nhi-grid">'+list.map(l=>link('peds-'+l.key,'',l.title,l.desc,l.icon)).join('')+'</div>'}
function extras(ctx){return '<div class="panel nhi-extra"><h3>Ghi chú kiến thức của Ngọc</h3>'+(ctx.records||'<p class="muted">Chưa có bài bổ sung.</p>')+'<a class="secondary" href="'+esc(ctx.editLink)+'">＋ Thêm ghi chú bài học</a></div>'}
async function data(key){const r=await fetch(new URL('data/nhi/'+key+'.json',document.baseURI));if(!r.ok)throw Error('Không tải được dữ liệu Nhi khoa');return r.json()}
function items(d,key,mode){return (d[mode==='case'?'cases':mode]||[]).map((item,i)=>mode==='flash'?{id:key+':flash:'+i,q:item[0],a:item[1],title:byKey[key].title}:({...item,id:key+':'+mode+':'+i,title:byKey[key].title}))}
function studySetup(){return '<div class="panel nhi-review"><h2>Chọn bài ôn</h2><fieldset><legend>Chuyên đề</legend><div class="nhi-select-grid">'+lessons.map(l=>'<label><input type="checkbox" name="topic" value="'+l.key+'" checked> '+esc(l.title)+'</label>').join('')+'</div></fieldset><div class="row"><button class="secondary" data-nhi="all">Chọn tất cả</button><button class="secondary" data-nhi="none">Bỏ chọn</button></div><label class="field">Hình thức<select id="nhi-mode"><option value="quiz">Trắc nghiệm</option><option value="flash">Flashcard</option><option value="case">Ca lâm sàng</option></select></label><label class="field">Số câu<select id="nhi-count"><option value="10">10</option><option value="20">20</option><option value="all">Tất cả</option></select></label><label><input type="checkbox" id="nhi-wrong"> Chỉ ôn câu chưa đạt lần trước</label><div class="actions"><button class="primary" data-nhi="start">Bắt đầu ôn</button></div><p id="nhi-status" role="status" class="muted"></p></div><div id="nhi-run"></div>'}
function startRun(list,mode){run={list,mode,i:0,score:0,choice:null,flipped:false,answered:false};renderRun()}
function shuffled(list){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function renderRun(){const el=document.getElementById('nhi-run');if(!el||!run)return;const {list,mode,i,score,choice,flipped,answered}=run,q=list[i];
 if(!q){el.innerHTML='<div class="panel nhi-end"><h2>Kết quả ôn tập</h2><strong class="nhi-result">'+score+' / '+list.length+'</strong><p>Đã trả lời đúng hoặc tự đánh giá nhớ.</p><button class="primary" data-nhi="restart">Ôn lại bộ này</button></div>';return}
 const progress='<div class="row between"><small>'+esc(q.title)+'</small><small>'+ (i+1)+' / '+list.length+'</small></div><progress max="'+list.length+'" value="'+i+'"></progress>';
 let content;
 if(mode==='flash'){content='<button class="nhi-flash" data-nhi="flip" aria-label="Lật thẻ">'+(flipped?'<small>Đáp án</small><strong>'+esc(q.a)+'</strong>':'<small>Câu hỏi</small><strong>'+esc(q.q)+'</strong>')+'<small>Chạm để lật</small></button>'+(flipped?'<div class="row"><button class="secondary" data-nhi="remember-no">Chưa nhớ</button><button class="primary" data-nhi="remember-yes">Đã nhớ</button></div>':'')}
 else{content='<h2>'+esc(q.q)+'</h2><div class="nhi-options">'+q.options.map((o,j)=>'<button data-nhi="choice" data-choice="'+j+'" class="nhi-opt '+(answered?(j===q.answer?'correct':choice===j?'wrong':''):choice===j?'picked':'')+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+j)+'.</b> '+esc(o)+'</button>').join('')+'</div>'+(answered?'<div class="nhi-explain"><strong>'+(choice===q.answer?'Chính xác!':'Cần ôn lại')+'</strong><p>'+esc(q.why)+'</p></div><button class="primary" data-nhi="next">Câu tiếp theo</button>':'<button class="primary" data-nhi="check" '+(choice===null?'disabled':'')+'>Kiểm tra đáp án</button>')}
 el.innerHTML='<div class="panel nhi-run">'+progress+content+'</div>';
}
function answer(correct){const q=run.list[run.i];if(correct)run.score++;saveStat(q,correct)}
function advance(){run.i++;run.choice=null;run.answered=false;run.flipped=false;renderRun()}
function timeline(){const base='https://www.cdc.gov/act-early/milestones/';return '<h2>Mốc vận động theo CDC – xem hình/video gốc</h2><div class="nhi-timeline">'+[['2 tháng','Nâng đầu khi nằm sấp','2-months.html'],['4 tháng','Giữ đầu vững khi được bế','4-months.html'],['6 tháng','Lật từ sấp sang ngửa; chống tay khi ngồi','6-months.html'],['9 tháng','Ngồi không cần đỡ','9-months.html'],['12 tháng','Đứng vịn và đi men đồ đạc','1-year.html']].map(([age,desc,path])=>external(base+path,age,desc)).join('')+'</div><p class="muted">Mốc CDC dùng để theo dõi, không phải ngưỡng chẩn đoán hay thay thế mốc theo slide của trường.</p>'}
function renderMap(d,l){return '<h2>'+esc(d.heading)+'</h2><div class="nhi-flow">'+d.flow.map((x,i)=>'<div class="nhi-step">'+esc(x)+'</div>'+(i===d.flow.length-1?'':'<span aria-hidden="true">↓</span>')).join('')+'</div><div class="nhi-table"><table><thead><tr>'+d.columns.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+d.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(l.key==='development'?timeline():'')+'<div class="nhi-note">Đọc bảng đầy đủ và các ngưỡng theo độ tuổi trong tài liệu gốc.</div>'}
function tools(id){return '<div class="nhi-grid">'+link(id,'map',label.map,'Tóm tắt điểm khó nhớ và liên hệ','▤')+link(id,'flash',label.flash,'Ghi nhớ chủ động hai mặt','▣')+link(id,'quiz',label.quiz,'Chọn đáp án và xem giải thích','✓')+link(id,'case',label.case,'Tình huống giả định, vận dụng kiến thức','✚')+'</div>'}
export async function page(id,ctx){
 if(!document.querySelector('#nhi-css')){let style=document.createElement('link');style.id='nhi-css';style.rel='stylesheet';style.href=new URL('nhi.css?v=1.6.0',document.baseURI);document.head.appendChild(style)}
 const tool=new URLSearchParams(location.search).get('tool')||'',l=byKey[id.slice(5)];view={id,tool,l};run=null;
 let html=ctx.breadcrumb;
 if(id===home){
  if(tool==='review'){html+=heading(label.review,'Chọn nhiều bài, ôn riêng hoặc trộn câu hỏi.')+studySetup()}
  else if(tool==='sources'){html+=heading(label.sources)+external(doc,'Đề cương NHI YHHD','Google Docs')+external(slides,'Toàn bộ 8 slide','Google Drive')+lessons.map(l=>'<section class="panel"><h3>'+esc(l.title)+'</h3>'+sourceLinks(l)+'</section>').join('')}
  else{html+='<section class="nhi-hero"><div><span>NHI KHOA · PEDIATRICS</span><h1>Nhi khoa</h1><p>Học tài liệu gốc, ghi nhớ và áp dụng từng bài.</p></div><span class="nhi-hero-mark" aria-hidden="true">✚</span></section><div class="nhi-source-grid">'+external(doc,'Đề cương Nhi YHHD','Google Docs')+external(slides,'Slide giảng viên','Google Drive')+'</div><h2>Bệnh học & tiếp cận triệu chứng</h2>'+lessonGrid(lessons.slice(0,4))+'<h2>Dinh dưỡng & phát triển</h2>'+lessonGrid(lessons.slice(4,7))+'<h2>Phòng bệnh</h2>'+lessonGrid(lessons.slice(7))+'<h2>Ôn thi Nhi khoa</h2><div class="nhi-grid">'+link(home,'review','Ôn tập tổng hợp','Trắc nghiệm, flashcard, ca lâm sàng','✓')+link(home,'sources','Thư viện tài liệu','8 bài giảng, 7 đề cương','▤')+'</div>'+extras(ctx)}
 }else{
  html+='<p class="muted"><a href="'+esc(href(home))+'">Nhi khoa</a> / <a href="'+esc(href(id))+'">'+esc(l.title)+'</a>'+(tool?' / '+esc(label[tool]||''):'')+'</p>'+heading(tool?label[tool]+' – '+l.title:l.title,l.desc);
  if(!tool){html+=sourceLinks(l)+'<h2>Công cụ học tập</h2>'+tools(id)+external(l.ref,'Nguồn đối chiếu chuyên môn','Tham khảo hướng dẫn / hình minh họa')+extras(ctx)}
  else if(tool==='map'){html+=sourceLinks(l)+renderMap(await data(l.key),l)}
  else if(['flash','quiz','case'].includes(tool)){const d=await data(l.key);view.items=items(d,l.key,tool);html+='<div id="nhi-run"></div><div class="actions"><a class="secondary" href="'+esc(href(id))+'">Về bài học</a>'+external('https://drive.google.com/file/d/'+l.slide+'/view','Đối chiếu slide')+'</div>'}
  else html+='<a class="secondary" href="'+esc(href(id))+'">Về bài học</a>';
 }
 return '<div class="nhi-page">'+html+disclaimer()+'</div>';
}
export function bind(){
 const root=document.querySelector('.nhi-page');if(!root||!view)return;
 if(view.items)startRun(shuffled(view.items.map(q=>randomOptions(q))),view.tool);
 root.onclick=async e=>{
  const b=e.target.closest('[data-nhi]');if(!b||!root.contains(b))return;const a=b.dataset.nhi;
  if(a==='all'||a==='none'){root.querySelectorAll('input[name="topic"]').forEach(c=>c.checked=a==='all');return}
  if(a==='start'){
   const keys=[...root.querySelectorAll('input[name="topic"]:checked')].map(c=>c.value), status=root.querySelector('#nhi-status'), mode=root.querySelector('#nhi-mode').value,count=root.querySelector('#nhi-count').value;
   if(!keys.length){status.textContent='Chọn ít nhất một bài.';return}
   b.disabled=true;status.textContent='Đang tải các bài đã chọn…';
   try{let list=(await Promise.all(keys.map(async k=>items(await data(k),k,mode)))).flat();if(root.querySelector('#nhi-wrong').checked){const s=stats();list=list.filter(q=>s[q.id]?.correct===false)}list=shuffled(list.map(randomOptions));if(count!=='all')list=list.slice(0,Number(count));if(!list.length){status.textContent='Chưa có câu cần ôn lại.';return}status.textContent='Đã tạo '+list.length+' câu.';startRun(list,mode);root.querySelector('#nhi-run').scrollIntoView({behavior:'smooth',block:'start'})}catch(err){status.textContent=err.message}finally{b.disabled=false}
   return;
  }
  if(!run)return;
  if(a==='restart'){startRun(shuffled(run.list.map(randomOptions)),run.mode);return}
  if(a==='flip'){run.flipped=!run.flipped;renderRun()}
  if(a==='remember-no'||a==='remember-yes'){if(!run.flipped)return;answer(a==='remember-yes');advance()}
  if(a==='choice'&&!run.answered){run.choice=Number(b.dataset.choice);renderRun()}
  if(a==='check'&&!run.answered&&run.choice!==null){run.answered=true;answer(run.choice===run.list[run.i].answer);renderRun()}
  if(a==='next'&&run.answered)advance();
 }
}
function randomOptions(q){if(!q.options)return q;const ans=q.options[q.answer], opts=shuffled(q.options);return {...q,options:opts,answer:opts.indexOf(ans)}}
