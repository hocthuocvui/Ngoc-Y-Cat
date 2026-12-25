import {esc,uid,norm,wardFields,safeUrl} from './model.js?v=1.1.1';
import {wardReview} from './clinical.js?v=1.1.1';
import {download} from './store.js?v=1.1.1';
let wardTab='modern',noteTimer;
const $=s=>document.querySelector(s);
const button=(id,text,cls='secondary')=>'<button type="button" class="'+cls+'" data-act="'+id+'">'+esc(text)+'</button>';
export function cleanHTML(html){
 const doc=new DOMParser().parseFromString(String(html||''),'text/html');
 const allowed=new Set(['P','DIV','BR','B','STRONG','I','EM','U','H1','H2','H3','H4','UL','OL','LI','TABLE','TBODY','THEAD','TR','TD','TH','SPAN','FONT','A','IMG','BLOCKQUOTE','PRE','CODE']);
 for(const el of [...doc.body.querySelectorAll('*')]){
  if(!allowed.has(el.tagName)){if(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH'].includes(el.tagName))el.remove();else el.replaceWith(...el.childNodes);continue}
  const href=el.getAttribute('href'),src=el.getAttribute('src'),color=el.style.color||el.getAttribute('color'),bg=el.style.backgroundColor;
  for(const a of [...el.attributes])el.removeAttribute(a.name);
  if(el.tagName==='A'&&safeUrl(href)){el.href=safeUrl(href);el.target='_blank';el.rel='noopener noreferrer'}
  if(el.tagName==='IMG'){if(/^data:image\/(jpeg|png|webp|gif);base64,/i.test(src||'')){el.src=src;el.alt='Ảnh ghi chú'}else el.remove()}
  if(color&&/^(#[0-9a-f]{3,8}|rgb\([\d ,]+\)|[a-z]+)$/i.test(color))el.style.color=color;
  if(bg&&/^(#[0-9a-f]{3,8}|rgb\([\d ,]+\)|[a-z]+)$/i.test(bg))el.style.backgroundColor=bg;
 }
 return doc.body.innerHTML;
}
export async function imageData(file){if(!file.type.startsWith('image/'))throw Error('Chỉ nhận tệp ảnh');const blob=URL.createObjectURL(file);try{const img=await new Promise((res,rej)=>{const x=new Image();x.onload=()=>res(x);x.onerror=rej;x.src=blob});const scale=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.84)}finally{URL.revokeObjectURL(blob)}}
function folderPath(s,id){const seen=new Set(),a=[];while(id&&!seen.has(id)){seen.add(id);const f=s.folders.find(x=>x.id===id);if(!f)break;a.unshift(f);id=f.parent}return a}
export function notesPage(ctx,id){
 const {state:s}=ctx,folder=s.folders.find(f=>f.id===id),note=s.notes.find(n=>n.id===id);
 if(note)return noteEditor(ctx,note);
 const path=folderPath(s,id),children=s.folders.filter(f=>(f.parent||'')===(folder?.id||'')),notes=s.notes.filter(n=>(n.parent||'')===(folder?.id||''));
 return '<div class="breadcrumb"><a href="#notes">Sổ tay cá nhân</a>'+path.map(f=>' / <a href="#notes/'+encodeURIComponent(f.id)+'">'+esc(f.title)+'</a>').join('')+'</div><div class="row between"><div><h1>'+esc(folder?.title||'Sổ tay cá nhân')+'</h1><p class="muted">Ghi chú và tài liệu cá nhân · chỉ lưu trên thiết bị này</p></div><div class="row">'+button('folder-add','＋ Thư mục')+button('note-add','＋ Ghi chú','primary')+'</div></div>'+(folder?'<div class="row">'+button('folder-rename','Đổi tên')+button('folder-move','Di chuyển')+button('folder-delete','Xóa thư mục','danger')+'</div>':'')+'<div class="section-title"><h2>Thư mục</h2></div><div class="grid two">'+children.map(f=>'<a class="folder" href="#notes/'+encodeURIComponent(f.id)+'"><span class="tile-icon">▤</span><div class="grow"><h3>'+esc(f.title)+'</h3><p>'+s.notes.filter(n=>n.parent===f.id).length+' ghi chú</p></div><span class="arrow">›</span></a>').join('')+'</div>'+(!children.length?'<p class="muted">Chưa có thư mục con.</p>':'')+'<div class="section-title"><h2>Ghi chú</h2></div><input id="note-search" placeholder="Tìm ghi chú trong sổ tay..."><div id="note-list">'+noteList(notes)+'</div>';
}
function noteList(ns){return ns.length?ns.map(n=>'<a class="list-row" href="#notes/'+encodeURIComponent(n.id)+'"><div class="grow"><b>'+esc(n.title)+'</b><div class="muted">Cập nhật '+esc(new Date(n.updated||Date.now()).toLocaleDateString('vi-VN'))+'</div></div>›</a>').join(''):'<div class="empty">Chưa có ghi chú trong mục này.</div>'}
function noteEditor(ctx,n){
 const s=ctx.state;
 return '<div class="breadcrumb"><a href="#notes">Sổ tay cá nhân</a>'+folderPath(s,n.parent).map(f=>' / <a href="#notes/'+encodeURIComponent(f.id)+'">'+esc(f.title)+'</a>').join('')+'</div><div class="panel"><div class="row between"><label class="field" style="flex:1">Tên ghi chú<input id="note-title" value="'+esc(n.title)+'"></label><div class="row">'+button('note-favorite',s.favorites.some(x=>x.ref===n.id)?'♥ Đã lưu':'♡ Lưu')+button('note-move','Di chuyển')+button('note-delete','Xóa','danger')+'</div></div><p id="note-save" class="muted">Tự động lưu trên thiết bị</p><div class="toolbar"><button data-format="bold"><b>B</b></button><button data-format="italic"><i>I</i></button><button data-format="underline"><u>U</u></button><button data-format="formatBlock" data-value="h2">H2</button><button data-format="insertUnorderedList">• Danh sách</button><button data-format="insertOrderedList">1. Danh sách</button><button data-format="foreColor" data-value="#986576">Màu chữ</button><button data-format="hiliteColor" data-value="#F4DDE4">Tô màu</button><button data-act="note-table">Bảng</button><button data-act="note-link">Link</button><button data-act="note-image">Ảnh</button></div><div id="note-editor" class="editor" contenteditable="true" aria-label="Soạn ghi chú">'+cleanHTML(n.html)+'</div><input type="file" id="note-image-input" accept="image/*" hidden><hr><label class="field">ID kiến thức liên kết (mỗi ID một dòng)<textarea id="note-links" placeholder="herb:...">'+esc((n.links||[]).join('\n'))+'</textarea></label><p class="muted">Có thể sao chép ID trong trang kiến thức. Nội dung ghi chú không được xuất vào dữ liệu công khai.</p><div class="row">'+(n.links||[]).map(id=>'<a class="chip" href="#record/'+encodeURIComponent(id)+'">'+esc(id)+'</a>').join('')+'</div></div>';
}
export function bindNotes(ctx,id){
 const {state:s,save,render,toast}=ctx;const n=s.notes.find(x=>x.id===id),f=s.folders.find(x=>x.id===id);
 const on=(act,fn)=>document.querySelector('[data-act="'+act+'"]')?.addEventListener('click',fn);
 const persist=async()=>{await save();render()};
 const chooseParent=item=>{const options=s.folders.filter(x=>x.id!==item.id&&!folderPath(s,x.id).some(a=>a.id===item.id));const v=prompt('Nhập số thư mục đích (0 = gốc)\n0. Gốc\n'+options.map((x,i)=>(i+1)+'. '+folderPath(s,x.id).map(f=>f.title).join(' / ')).join('\n'));if(v===null)return;const i=Number(v);if(!Number.isInteger(i)||i<0||i>options.length)return toast('Chọn số hợp lệ');item.parent=i?options[i-1].id:null;persist()};
 if(n){
  const update=()=>{n.title=$('#note-title').value.trim()||'Ghi chú chưa đặt tên';n.html=cleanHTML($('#note-editor').innerHTML);n.links=$('#note-links').value.split(/\n|,/).map(x=>x.trim()).filter(Boolean);n.updated=Date.now();clearTimeout(noteTimer);noteTimer=setTimeout(()=>{save().then(()=>{$('#note-save')&&($('#note-save').textContent='Đã lưu trên thiết bị')}).catch(()=>toast('Không lưu được; hãy sao lưu.'))},120);$('#note-save').textContent='Đang lưu…'};
  ['#note-title','#note-editor','#note-links'].forEach(q=>$(q).addEventListener('input',update));
  // Save immediately when leaving an editable field.
  ['#note-title','#note-editor','#note-links'].forEach(q=>$(q).addEventListener('blur',()=>{clearTimeout(noteTimer);save()}));
  document.querySelectorAll('[data-format]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{$('#note-editor').focus();document.execCommand(b.dataset.format,false,b.dataset.value||null);update()}});
  on('note-table',()=>{$('#note-editor').focus();document.execCommand('insertHTML',false,'<table><tbody><tr><td>Ý 1</td><td>Ý 2</td></tr><tr><td> </td><td> </td></tr></tbody></table><p><br></p>');update()});
  on('note-link',()=>{let url=prompt('Đường dẫn tài liệu (Google Drive hoặc HTTPS)');if(!url||!safeUrl(url))return;$('#note-editor').focus();document.execCommand('insertHTML',false,'<a href="'+esc(safeUrl(url))+'">'+esc(url)+'</a>');update()});
  on('note-image',()=>$('#note-image-input').click());$('#note-image-input').onchange=async e=>{const file=e.target.files[0];if(file){try{const src=await imageData(file);$('#note-editor').focus();document.execCommand('insertImage',false,src);update()}catch{toast('Không đọc được ảnh')}}};
  on('note-favorite',async()=>{const c=s.collections[0]?.id||'default';if(s.favorites.some(x=>x.ref===n.id&&x.collection===c))s.favorites=s.favorites.filter(x=>!(x.ref===n.id&&x.collection===c));else s.favorites.push({ref:n.id,collection:c});await save();render()});on('note-move',()=>chooseParent(n));on('note-delete',async()=>{if(confirm('Xóa ghi chú này?')){s.notes=s.notes.filter(x=>x.id!==id);await save();location.hash='#notes'+(n.parent?'/'+encodeURIComponent(n.parent):'')}});
  return;
 }
 on('folder-add',()=>{const title=prompt('Tên thư mục mới');if(title?.trim()){s.folders.push({id:uid('folder'),title:title.trim(),parent:f?.id||null});persist()}});
 on('note-add',async()=>{const title=prompt('Tên ghi chú','Ghi chú mới');if(title?.trim()){const newNote={id:uid('note'),title:title.trim(),parent:f?.id||null,html:'',links:[],updated:Date.now()};s.notes.push(newNote);await save();location.hash='#notes/'+encodeURIComponent(newNote.id)}});
 on('folder-rename',()=>{const title=prompt('Tên mới',f.title);if(title?.trim()){f.title=title.trim();persist()}});
 on('folder-move',()=>chooseParent(f));on('folder-delete',async()=>{if(s.folders.some(x=>x.parent===f.id)||s.notes.some(x=>x.parent===f.id))return toast('Hãy di chuyển ghi chú và thư mục con trước khi xóa.');if(confirm('Xóa thư mục này?')){s.folders=s.folders.filter(x=>x.id!==f.id);await save();location.hash='#notes'}});
 $('#note-search')?.addEventListener('input',e=>{const q=norm(e.target.value);$('#note-list').innerHTML=noteList(s.notes.filter(n=>q?norm(n.title+' '+n.html).includes(q):(n.parent||'')===(f?.id||'')))});
}
export function wardSummary(w){const out=['Phiếu học tập '+w.code];for(const [k,fields] of Object.entries(wardFields)){out.push('\n'+(k==='modern'?'YHHĐ':'YHCT'));fields.forEach(f=>{if(w[k]?.[f]?.trim())out.push(f+': '+w[k][f])})}if(w.symptoms?.length)out.push('\nDữ kiện Tứ chẩn: '+w.symptoms.map(x=>x.title+' — '+x.status).join('; '));if(w.summary)out.push('\nNhận định tự viết: '+w.summary);const missing=Object.entries(wardFields).flatMap(([k,fs])=>fs.filter(f=>!w[k]?.[f]?.trim()));out.push('\nCác trường chưa nhập: '+missing.join(', '));return out.join('\n')}
export function wardsPage(ctx,id){
 const w=ctx.state.wards.find(x=>x.id===id);const privacy='<div class="notice">Chỉ ghi dữ kiện học tập được bệnh viện cho phép; không ghi tên, số điện thoại, địa chỉ, mã bệnh án hay thông tin nhận dạng. Phiếu chỉ lưu IndexedDB, không gửi ra ngoài. Không thay thế bệnh án chính thức.</div>';
 if(!w)return '<h1>Sổ tay đi buồng</h1>'+privacy+'<div class="row between"><h2>Phiếu đang lưu</h2><button class="primary" data-act="ward-add">＋ Tạo phiếu</button></div>'+(ctx.state.wards.length?ctx.state.wards.map(x=>'<a class="list-row" href="#ward/'+encodeURIComponent(x.id)+'"><b>'+esc(x.code)+'</b><span class="muted">'+new Date(x.updated||Date.now()).toLocaleString('vi-VN')+' ›</span></a>').join(''):'<div class="empty">Chưa có phiếu đi buồng.</div>')+'<button class="danger" data-act="ward-clear" '+(!ctx.state.wards.length?'disabled':'')+'>Xóa toàn bộ phiếu</button>';
 return '<div class="breadcrumb"><a href="#ward">Sổ tay đi buồng</a> / '+esc(w.code)+'</div><div class="row between"><h1>'+esc(w.code)+'</h1><button class="danger" data-act="ward-delete">Xóa phiếu</button></div>'+privacy+'<div class="tabs">'+[['modern','YHHĐ'],['tcm','YHCT'],['summary','Tổng kết']].map(([k,v])=>'<button class="'+(wardTab===k?'active':'')+'" data-ward-tab="'+k+'">'+v+'</button>').join('')+'</div><p class="muted" id="ward-status">Tự lưu khi nhập</p>'+(wardTab==='summary'?'<div class="panel"><h3>Tổng hợp dữ kiện đã nhập</h3><pre style="white-space:pre-wrap;font:inherit">'+esc(wardSummary(w))+'</pre>'+wardReview(w,ctx.records)+'<label class="field">Nhận định của bạn<textarea data-ward-summary>'+esc(w.summary||'')+'</textarea></label><div class="notice">Tổng hợp theo trường dữ liệu, không chấm hay xác định chẩn đoán tự động. Tự kiểm tra và loại bỏ thông tin nhận dạng trước khi sao chép.</div><div class="row">'+button('ward-copy','Sao chép (tự xác nhận ẩn danh)')+button('ward-export','Xuất phiếu học tập')+'</div><p class="muted">Không tự động chuyển nội dung sang ChatGPT.</p></div>':'<div class="panel">'+(wardTab==='tcm'?'<a class="secondary" href="#node/tcm-diagnosis">Chọn dữ kiện từ Tứ chẩn</a><div class="datafield"><b>Dữ kiện đã chọn</b>'+((w.symptoms||[]).length?w.symptoms.map(x=>'<div class="list-row"><a href="#node/'+encodeURIComponent(x.id)+'">'+esc(x.title)+' — '+esc(x.status)+'</a><button type="button" class="ghost" data-remove-sym="'+esc(x.id)+'">Bỏ</button></div>').join(''):'Chưa chọn')+'</div>':'')+wardFields[wardTab].map(f=>'<label class="field">'+esc(f)+'<textarea data-ward-field="'+esc(f)+'">'+esc(w[wardTab]?.[f]||'')+'</textarea></label>').join('')+'</div>');
}
export function bindWards(ctx,id){
 const {state:s,save,render,toast}=ctx,w=s.wards.find(x=>x.id===id),on=(act,fn)=>document.querySelector('[data-act="'+act+'"]')?.addEventListener('click',fn);
 on('ward-add',async()=>{let n=1;while(s.wards.some(x=>x.code==='BN'+String(n).padStart(2,'0')))n++;const v={id:uid('ward'),code:'BN'+String(n).padStart(2,'0'),modern:{},tcm:{},symptoms:[],summary:'',updated:Date.now()};s.wards.push(v);await save();wardTab='modern';location.hash='#ward/'+encodeURIComponent(v.id)});
 on('ward-clear',async()=>{if(confirm('Xóa toàn bộ phiếu đi buồng trên thiết bị?')){s.wards=[];await save();render()}});
 if(!w)return;
 document.querySelectorAll('[data-ward-tab]').forEach(b=>b.onclick=()=>{wardTab=b.dataset.wardTab;render()});
 const persist=()=>{w.updated=Date.now();save().then(()=>{$('#ward-status')&&($('#ward-status').textContent='Đã lưu trên thiết bị')}).catch(()=>toast('Lỗi lưu dữ liệu'))};
 document.querySelectorAll('[data-ward-field]').forEach(el=>el.oninput=()=>{w[wardTab]??={};w[wardTab][el.dataset.wardField]=el.value;persist()});
 document.querySelectorAll('[data-remove-sym]').forEach(b=>b.onclick=()=>{w.symptoms=w.symptoms.filter(x=>x.id!==b.dataset.removeSym);persist();render()});
 const sum=$('[data-ward-summary]');if(sum)sum.oninput=()=>{w.summary=sum.value;persist()};
 on('ward-delete',async()=>{if(confirm('Xóa phiếu '+w.code+'?')){s.wards=s.wards.filter(x=>x.id!==w.id);await save();location.hash='#ward'}});
 on('ward-copy',async()=>{if(confirm('Bạn đã kiểm tra và loại bỏ mọi thông tin nhận dạng? Nội dung chỉ được sao chép vào clipboard để bạn tự quyết định sử dụng.')){await navigator.clipboard.writeText(wardSummary(w));toast('Đã sao chép')}});
 on('ward-export',()=>{if(confirm('Xuất phiếu học tập cục bộ? Hãy kiểm tra thông tin nhận dạng trước khi chia sẻ.'))download(w.code+'.txt',wardSummary(w),'text/plain;charset=utf-8')});
}
