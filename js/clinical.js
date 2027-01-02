import {esc,norm,labels,related,wardFields} from './model.js?v=1.5.0';
const h=(k,v)=>'#'+k+(v?'/'+encodeURIComponent(v):'');
const link=(n,p)=>'<a class="secondary" href="'+esc(p)+'">'+esc(n)+'</a>';
export const diseaseSections=[
 ['overview','Tổng quan',['specialty','region','symptoms','definition','cause','risk','anatomy','redFlags']],
 ['modern','Chẩn đoán YHHĐ',['mechanism','history','exam','differential','tests','criteria']],
 ['tcm','Chẩn đoán YHCT',['tcmName','tcmCause','fourExam','patterns']],
 ['tcm-treatment','Điều trị YHCT',['tcmTreatment','tcmDrugs','nonDrug']],
 ['modern-treatment','Điều trị YHHĐ',['modernTreatment','modernDrugs','modernNonDrug','rehab','intervention']],
 ['combined','Điều trị kết hợp',['combined','interaction','evidence','referral','followup']]
];
export function diseaseDirectory(rs){
 const ds=rs.filter(x=>x.type==='disease'),specialties=['Nội khoa','Ngoại khoa','Sản phụ khoa','Nhi khoa','Da liễu','Thần kinh','Tâm thần','Mắt','Tai mũi họng','Phục hồi chức năng'],regions=['Đầu mặt cổ','Ngực','Bụng','Lưng','Chi trên','Chi dưới','Toàn thân'];
 const opts=a=>'<option value="">Tất cả</option>'+a.map(v=>'<option>'+esc(v)+'</option>').join('');
 return '<div class="breadcrumb"><a href="#home">Trang chủ</a> / Cẩm nang bệnh lý</div><h1>Cẩm nang bệnh lý</h1><p class="muted">Kết nối kiến thức YHCT và YHHĐ theo bệnh danh, triệu chứng, hội chứng và vùng cơ thể. Không đồng nhất bệnh danh Đông – Tây.</p><div class="panel"><label class="field">Bệnh danh, triệu chứng, hội chứng<input id="disease-q" placeholder="Tìm kiếm kiến thức…"></label><div class="grid two"><label class="field">Chuyên khoa<select id="disease-specialty">'+opts(specialties)+'</select></label><label class="field">Vùng cơ thể<select id="disease-region">'+opts(regions)+'</select></label></div><div id="disease-results">'+diseaseResults(ds)+'</div></div><h2>Cấu trúc mỗi bệnh lý</h2><div class="grid two">'+diseaseSections.map(([k,t,fields])=>'<div class="panel"><h3>'+esc(t)+'</h3><p class="muted">'+fields.length+' trường kiến thức</p></div>').join('')+'</div>'+link('＋ Tạo bài bệnh lý','#edit/new:disease:disease');
}
function diseaseResults(ds){return ds.length?ds.map(r=>'<a class="list-row" href="'+h('record',r.id)+'"><div><b>'+esc(r.title)+'</b><small> '+esc(r.fields?.specialty||'Chưa phân chuyên khoa')+'</small></div> ›</a>').join(''):'<div class="empty"><strong>Chờ bổ sung bệnh lý</strong>Thêm bài từ giáo trình, nguồn chính thức hoặc dữ liệu đã kiểm chứng.</div>'}
export function bindDisease(rs){let q=document.querySelector('#disease-q');if(!q)return;const sp=document.querySelector('#disease-specialty'),reg=document.querySelector('#disease-region'),refresh=()=>{const terms=norm(q.value).split(' ').filter(Boolean);document.querySelector('#disease-results').innerHTML=diseaseResults(rs.filter(r=>r.type==='disease'&&(!sp.value||r.fields?.specialty===sp.value)&&(!reg.value||r.fields?.region===reg.value)&&terms.every(t=>norm(r.title+' '+JSON.stringify(r.fields)+' '+JSON.stringify(r.aliases)).includes(t))))};q.oninput=refresh;sp.onchange=reg.onchange=refresh}
export function folderTree(nodes,depth=0){return '<div class="tree-list">'+nodes.map(n=>n.children.length?'<details class="tree-branch" '+(depth===0?'':'')+'><summary><span>'+esc(n.title)+'</span><small>'+n.children.length+' mục</small></summary><a class="tree-open" href="'+h('node',n.id)+'">Mở thư mục ›</a>'+folderTree(n.children,depth+1)+'</details>':'<a class="tree-leaf" href="'+h('node',n.id)+'">'+esc(n.title)+' ›</a>').join('')+'</div>'}
export function wardReview(w,records){
 const obs=w.symptoms||[],hits=obs.filter(o=>o.status==='Có').flatMap(o=>records.filter(r=>r.type==='symptom'&&r.node===o.id&&r.status==='approved').flatMap(r=>related(records,r).filter(x=>x.status==='approved')));
 const a=[...new Map(hits.map(x=>[x.id,x])).values()];
 return '<div class="panel"><h3>Đối chiếu kiến thức đã kiểm chứng</h3><p class="muted">Chỉ liệt kê liên kết từ triệu chứng được đánh dấu có, không xác nhận hội chứng hay tự đề xuất điều trị.</p>'+(a.length?a.map(x=>'<a class="list-row" href="'+h('record',x.id)+'">'+esc(x.title)+' <small>'+esc(labels[x.type])+'</small></a>').join(''):'<p>Chưa có quy tắc / liên kết đã duyệt phù hợp với dữ kiện nhập.</p>')+'</div>';
}

