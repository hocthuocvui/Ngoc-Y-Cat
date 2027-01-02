export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const uid=p=>p+':'+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
export const labels={herb:'Thuốc YHCT',formula:'Phương tễ',symptom:'Triệu chứng',syndrome:'Hội chứng YHCT',point:'Huyệt vị',disease:'Bệnh lý',modernDrug:'Thuốc YHHĐ',skill:'Kỹ năng lâm sàng',test:'Cận lâm sàng',lesson:'Bài kiến thức',question:'Câu hỏi',osce:'Trạm OSCE',case:'Ca lâm sàng',mnemonic:'Mẹo ghi nhớ'};
export const types=Object.keys(labels);
export const schemas={
 herb:{scientific:'Tên khoa học',part:'Bộ phận dùng',taste:'Tính vị',meridian:'Quy kinh',uses:'Công dụng',indications:'Chủ trị',explanation:'Giải thích công dụng',dose:'Liều dùng tham khảo',contra:'Kiêng kỵ / chống chỉ định',safety:'Tương tác và lưu ý an toàn',pharmacology:'Dược lý hiện đại',recognition:'Nhận diện và phân biệt',mnemonic:'Mẹo cá nhân'},
 formula:{origin:'Xuất xứ',uses:'Công dụng',pattern:'Chủ trị',logic:'Phối ngũ Quân – Thần – Tá – Sứ',dose:'Liều lượng tham khảo',mechanism:'Bệnh cơ',variation:'Gia giảm',contra:'Chống chỉ định',comparison:'Phương tễ dễ nhầm',notes:'Ghi chú'},
 symptom:{description:'Mô tả',syndromes:'Hội chứng có thể liên quan',mechanism:'Bệnh nguyên, bệnh cơ',ask:'Triệu chứng cần khai thác thêm',differential:'Điểm phân biệt',principles:'Nguyên tắc điều trị'},
 syndrome:{description:'Định nghĩa',cause:'Bệnh nguyên',mechanism:'Bệnh cơ',symptoms:'Biểu hiện',differential:'Phân biệt',principles:'Pháp trị'},
 point:{code:'Mã huyệt',meridian:'Đường kinh',region:'Vùng cơ thể',location:'Vị trí giải phẫu',identify:'Cách xác định',uses:'Công dụng',indications:'Chủ trị',combination:'Phối huyệt',safety:'Lưu ý an toàn'},
 disease:{specialty:'Chuyên khoa',region:'Vùng cơ thể',symptoms:'Triệu chứng / từ khóa',definition:'Định nghĩa',cause:'Nguyên nhân',risk:'Yếu tố nguy cơ',anatomy:'Giải phẫu và sinh lý',redFlags:'Dấu hiệu cảnh báo',mechanism:'Cơ chế bệnh sinh YHHĐ',history:'Hỏi bệnh và triệu chứng',exam:'Khám / nghiệm pháp',differential:'Chẩn đoán phân biệt',tests:'Cận lâm sàng',criteria:'Tiêu chuẩn chẩn đoán',tcmName:'Bệnh danh YHCT liên quan',tcmCause:'Bệnh nguyên / bệnh cơ',fourExam:'Tứ chẩn',patterns:'Bát cương / tạng phủ / đường kinh / hội chứng',tcmTreatment:'Pháp trị theo thể bệnh',tcmDrugs:'Thuốc và phương tễ',nonDrug:'Châm cứu, xoa bóp, dưỡng sinh, thực trị',modernTreatment:'Nguyên tắc điều trị YHHĐ',modernDrugs:'Nhóm thuốc theo chỉ định',modernNonDrug:'Điều trị không dùng thuốc',intervention:'Can thiệp khi cần',rehab:'Phục hồi chức năng',combined:'Vai trò và khả năng phối hợp',interaction:'Tương tác thuốc',evidence:'Mức độ bằng chứng',followup:'Theo dõi đáp ứng',referral:'Chuyển chuyên khoa và theo dõi'},
 skill:{objective:'Mục đích',equipment:'Dụng cụ',steps:'Trình tự thực hiện',normal:'Kết quả bình thường',abnormal:'Bất thường',meaning:'Ý nghĩa lâm sàng',limits:'Giới hạn',checklist:'Checklist'},
 test:{purpose:'Mục đích',method:'Phương pháp',interpretation:'Diễn giải',limits:'Giới hạn'},
 modernDrug:{class:'Nhóm thuốc',mechanism:'Cơ chế',indications:'Chỉ định',contra:'Chống chỉ định',safety:'Tương tác / an toàn',monitor:'Theo dõi'},
 lesson:{summary:'Nội dung',mechanism:'Cơ chế / liên hệ',notes:'Ghi chú'},
 mnemonic:{summary:'Mẹo nhớ cá nhân',notes:'Giải thích'},
 question:{prompt:'Câu hỏi',answer:'Đáp án mẫu',explanation:'Giải thích'},
 osce:{scenario:'Tình huống',prompt:'Đề bài',equipment:'Dụng cụ',answer:'Đáp án / hướng dẫn',critical:'Lỗi quan trọng'},
 case:{scenario:'Tình huống mô phỏng',history:'Bệnh sử',exam:'Khám',tests:'Cận lâm sàng',answer:'Đáp án và giải thích'}
};
const node=(id,title,children=[],type='lesson')=>({id,title,children,type});
const list=(prefix,items,type='lesson')=>items.map((title,i)=>node(prefix+'-'+(i+1),title,[],type));
export const tree=[
 node('tcm','Y học cổ truyền',[
 node('tcm-found','Kiến thức lâm sàng',[
 node('tcm-theory','Lý luận YHCT',[
 node('tcm-found-1','Lý luận YHCT ứng dụng'),node('tcm-found-2','Âm dương, ngũ hành'),node('tcm-found-3','Tạng tượng'),node('tcm-found-4','Khí, huyết, tinh, tân dịch')]),
 node('tcm-pathology','Bệnh học YHCT',[
 node('tcm-found-5','Bệnh học lục dâm'),node('tcm-found-6','Bệnh học nội thương'),node('tcm-found-7','Bệnh học tạng phủ'),node('tcm-found-8','Bệnh học khí huyết tân dịch'),node('tcm-found-9','Bệnh học đường kinh')]),
 node('tcm-diagnosis','Chẩn đoán YHCT',[
 node('tcm-found-10','Tổng quan các phương pháp biện chứng'),
 node('inspection','Vọng chẩn',[node('spirit','Vọng thần',[], 'symptom'),node('complexion','Vọng sắc',[node('white','Sắc trắng',list('white',['Trắng nhợt','Trắng bệch','Trắng sáng phù'],'symptom')),node('other-color','Các sắc khác',[],'symptom')],'symptom'),...list('inspection',['Vọng hình','Vọng thái','Vọng các bộ phận','Vọng lưỡi','Vọng chất tiết','Vọng chỉ văn'],'symptom')]),
 node('listening','Văn chẩn',list('listening',['Nghe tiếng nói','Nghe âm thanh','Ngửi mùi'],'symptom')),node('asking','Vấn chẩn',list('asking',['Hàn nhiệt','Đầu thân','Đại tiểu tiện','Ẩm thực','Hung phúc','Giấc ngủ','Bệnh cũ','Kinh đới, thai sản'],'symptom')),node('palpation','Thiết chẩn',list('palpation',['Mạch chẩn','Xúc chẩn','Khám kinh lạc'],'symptom')),...list('patterns',['Bát cương','Biện chứng tạng phủ','Biện chứng kinh lạc','Biện chứng khí huyết tân dịch','Biện chứng lục kinh','Biện chứng vệ khí dinh huyết','Biện chứng tam tiêu','Các phương pháp biện chứng khác'],'syndrome')])]),
 node('tcm-drugs','Điều trị dùng thuốc',[node('tcm-review','Ôn tập'),node('formulas','Phương tễ',[],'formula'),node('herbs','Kho dược liệu',[],'herb')]),
 node('tcm-nondrug','Điều trị không dùng thuốc',[node('meridians','Kinh lạc – Huyệt vị',[],'point'),...list('tcm-nondrug',['Châm cứu','Xoa bóp bấm huyệt','Dưỡng sinh','Thực trị và dinh dưỡng','Điều trị không dùng thuốc khác'])]),node('note-tcm','Note YHCT')]),
 node('modern','Y học hiện đại',[node('modern-found','Kiến thức nền lâm sàng',list('modern-found',['Giải phẫu ứng dụng','Sinh lý ứng dụng','Sinh lý bệnh','Dược lý ứng dụng','Kiến thức cơ sở khác'])),node('modern-disease','Bệnh lý chuyên khoa',list('modern-disease',['Nội khoa','Ngoại khoa','Sản phụ khoa','Nhi khoa','Da liễu','Thần kinh','Tâm thần','Mắt','Tai mũi họng','Phục hồi chức năng','Chuyên khoa khác'],'disease')),node('modern-skills','Kỹ năng lâm sàng',list('modern-skills',['Hỏi bệnh','SOCRATES','ICE','Khai thác bệnh sử','Khai thác tiền sử','Khám tổng quát','Đo dấu hiệu sinh tồn','Khám tim','Khám phổi','Khám bụng','Khám thần kinh','Khám cơ xương khớp','Khám đầu mặt cổ','Các nghiệm pháp lâm sàng'],'skill')),node('modern-tests','Cận lâm sàng',list('modern-tests',['Xét nghiệm máu','Xét nghiệm nước tiểu','Sinh hóa','Điện tâm đồ','Siêu âm','X-quang','CT, MRI','Xét nghiệm khác'],'test')),node('modern-treatment','Điều trị',[node('modern-drugs','Thuốc YHHĐ',[],'modernDrug'),...list('modern-treatment',['Nguyên tắc điều trị','Dinh dưỡng','Phục hồi chức năng','Tương tác thuốc','Theo dõi đáp ứng'])]),node('note-modern','Note YHHĐ')]),
 node('disease','Cẩm nang bệnh lý',[], 'disease')
];
// Folder labels only, not diagnostic claims. Existing IDs retained for saved records.
const byId=(id,nodes=tree)=>{for(const n of nodes){if(n.id===id)return n;const a=byId(id,n.children);if(a)return a}};
// Preserve the existing Nhi khoa ID; each new topic is an addressable folder.
const pediatrics=byId('modern-disease-4');
pediatrics.children=[
 node('peds-diarrhea','Tiêu chảy cấp'),node('peds-malnutrition','Suy dinh dưỡng'),
 node('peds-pneumonia','Viêm phổi trẻ em'),node('peds-imci','IMCI – Xử trí lồng ghép trẻ bệnh'),node('peds-fever','Sốt ở trẻ em'),node('peds-nutrition','Nhu cầu dinh dưỡng và ăn dặm'),
 node('peds-development','Phát triển tâm thần vận động'),node('peds-vaccination','Tiêm chủng')
];
const branch=(id,prefix,titles,type='symptom')=>{const n=byId(id);if(n)n.children=list(prefix,titles,type)};
branch('spirit','spirit',['Đắc thần','Thất thần','Giả thần','Thiểu thần','Thần loạn']);
branch('other-color','color',['Sắc đỏ','Sắc vàng','Sắc xanh','Sắc đen']);
branch('inspection-1','shape',['Thể trạng','Hình thể','Hình thái bất thường']);
branch('inspection-2','posture',['Tư thế','Dáng đi','Cử động']);
branch('inspection-3','parts',['Đầu mặt','Mắt','Mũi','Tai','Miệng môi','Răng nướu','Cổ gáy','Ngực bụng','Tứ chi','Da']);
branch('inspection-4','tongue',['Thần lưỡi','Sắc lưỡi','Hình lưỡi','Thái lưỡi','Sắc rêu','Chất rêu','Rêu lưỡi theo vùng']);
branch('inspection-5','secret',['Đờm','Dãi','Nước mũi','Chất nôn','Phân','Nước tiểu','Mồ hôi']);
branch('inspection-6','finger',['Vị trí','Màu sắc','Hình thái']);
branch('listening-1','voice',['Âm lượng','Âm sắc','Cách nói']);
branch('listening-2','noise',['Ho','Thở','Nôn','Ợ','Nấc']);
branch('listening-3','smell',['Hơi thở','Mùi chất tiết','Mùi cơ thể']);
branch('asking-1','temperature',['Sợ lạnh','Sợ nóng','Sốt','Mồ hôi']);
branch('asking-2','pain',['Đau đầu','Đau thân','Chóng mặt','Đau khớp']);
branch('asking-3','excretion',['Đại tiện','Tiểu tiện']);
branch('asking-4','food',['Khát','Ăn uống','Khẩu vị']);
branch('asking-5','chest',['Ngực','Bụng','Hông sườn']);
branch('palpation-1','pulse',['Vị trí','Tần số','Độ sâu','Hình thái','Sức mạch']);
branch('palpation-2','touch',['Da','Tứ chi','Ngực bụng','Vùng đau']);
branch('palpation-3','channel',['Vùng đau','Dữ kiện dọc đường kinh']);
branch('tcm-found-5','six',['Phong','Hàn','Thử','Thấp','Táo','Hỏa'],'lesson');
branch('tcm-found-7','organs',['Tâm','Can','Tỳ','Phế','Thận','Đởm','Vị','Tiểu trường','Đại trường','Bàng quang','Tam tiêu'],'syndrome');
branch('patterns-1','eight',['Biểu – Lý','Hàn – Nhiệt','Hư – Thực','Âm – Dương'],'syndrome');
branch('patterns-2','organ-pattern',['Tâm','Can','Tỳ','Phế','Thận','Phủ','Kết hợp tạng phủ'],'syndrome');
export const flatten=(nodes=tree,parent=null)=>nodes.flatMap(n=>[{...n,parent},...flatten(n.children,n.id)]);
export function combinedTree(custom=[]){const root=structuredClone(tree),pending=custom.map(x=>({...x,children:[]}));while(pending.length){const i=pending.findIndex(x=>!x.parent||flatten(root).some(n=>n.id===x.parent));if(i<0){root.push(...pending);break}const x=pending.splice(i,1)[0];function add(nodes){for(const n of nodes){if(n.id===x.parent){n.children.push(x);return true}if(add(n.children))return true}return false}if(!x.parent||!add(root))root.push(x)}return root}
export const findNode=(id,custom=[])=>flatten(combinedTree(custom)).find(n=>n.id===id);
export const contextOf=record=>['herb','formula','point','modernDrug'].includes(record.type)?'Điều trị':record.type==='symptom'||record.type==='syndrome'?'YHCT':record.type==='disease'?'Bệnh lý':record.type==='skill'?'Kỹ năng lâm sàng':record.type==='modernDrug'||record.type==='test'?'YHHĐ':record.node?.startsWith('modern')?'YHHĐ':record.node?.startsWith('tcm')?'YHCT':'Kiến thức';
export const safeUrl=s=>{if(typeof s!=='string'||!s.trim())return '';try{const u=new URL(s,document.baseURI);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
export const isImage=s=>typeof s==='string'&&(/^data:image\/(jpeg|png|webp|gif);base64,/i.test(s)||/^https:\/\//i.test(s)||/^assets\//.test(s));
export const parseCSV=text=>{let rows=[],row=[],v='',quote=false;for(let i=0;i<text.length;i++){let c=text[i];if(c==='"'){if(quote&&text[i+1]==='"'){v+='"';i++}else quote=!quote}else if(c===','&&!quote){row.push(v);v=''}else if((c==='\r'||c==='\n')&&!quote){if(c==='\r'&&text[i+1]==='\n')i++;row.push(v);rows.push(row);row=[];v=''}else v+=c}if(v||row.length){row.push(v);rows.push(row)}const head=rows.shift()||[];return rows.filter(r=>r.join('').trim()).map(r=>Object.fromEntries(head.map((k,i)=>[k.trim().replace(/^\uFEFF/,''),r[i]||''])))};
export function validateRecord(r){return r&&typeof r.id==='string'&&r.id.length<=150&&types.includes(r.type)&&typeof r.title==='string'&&r.title.trim()&&(!r.fields||typeof r.fields==='object')&&(!r.images||Array.isArray(r.images)&&r.images.every(isImage))}
export function searchable(r){return norm([r.title,...(r.aliases||[]),r.type,labels[r.type],r.source,r.node,(r.paths||[]).map(p=>p.join(' ')),JSON.stringify(r.fields||{}),JSON.stringify(r.ingredients||[]),r.keywords].join(' '))}
export function searchRecords(records,q){const tokens=norm(q).split(' ').filter(Boolean);if(!tokens.length)return [];const direct=records.filter(r=>tokens.every(t=>searchable(r).includes(t))).sort((a,b)=>Number(norm(b.title).includes(norm(q)))-Number(norm(a.title).includes(norm(q))));const ids=new Set(direct.map(r=>r.id));const linked=direct.flatMap(r=>related(records,r)).filter(r=>!ids.has(r.id));return [...direct,...new Map(linked.map(r=>[r.id,r])).values()]}
export function related(records,r){const links=new Set([...(r.links||[]),...(r.ingredients||[]).map(i=>i.ref)]);return records.filter(x=>x.id!==r.id&&(links.has(x.id)||(x.links||[]).includes(r.id)||(x.ingredients||[]).some(i=>i.ref===r.id)))}
export const wardFields={modern:['Lý do vào viện','Bệnh sử','SOCRATES','ICE','Triệu chứng kèm theo','Tiền sử','Thuốc đang dùng và dị ứng','Khám tổng quát','Dấu hiệu sinh tồn','Khám tim','Khám phổi','Khám bụng','Khám thần kinh','Khám cơ xương khớp','Khám cơ quan khác','Cận lâm sàng','Tóm tắt','Chẩn đoán sơ bộ','Chẩn đoán phân biệt','Đề nghị cận lâm sàng','Hướng xử trí'],tcm:['Vọng chẩn','Văn chẩn','Vấn chẩn','Thiết chẩn','Khám kinh lạc','Ghi chú tự do','Bệnh danh','Bát cương','Bệnh nguyên','Bệnh vị','Bệnh tính','Bệnh cơ','Hội chứng chính / kiêm','Pháp trị']};


