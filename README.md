# Ngọc Y Các — 玉醫閣
**醫乃仁術 · Y nãi nhân thuật** — Hội tụ tri thức – Kết nối Đông Tây.

Website học YHCT/YHHĐ, HTML/CSS/JavaScript tĩnh, không backend, không API AI, không phí hosting bắt buộc. Dự án riêng, không sửa kho Học thuốc vui.

## Mở web
GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root) → Save.
URL dự kiến: https://hocthuocvui.github.io/Ngoc-Y-Cat/
Chạy local bằng `python -m http.server 8000` tại thư mục này, mở http://localhost:8000. Không mở index.html trực tiếp theo file://.

## Sử dụng
- Kiến thức: mở YHCT/YHHĐ → nhóm → phân nhóm → hồ sơ.
- Thuốc: 217 hồ sơ, 5 phương tễ, 4 nhóm mẹo kế thừa; dữ liệu chưa kiểm chứng ghi "Cần đối chiếu". Nguồn ảnh và ảnh thực hành kế thừa từ website cũ; đường dẫn ảnh ngoại vi có thể hết hiệu lực. Không tự dùng liều học tập làm chỉ định.
- Học: chọn chế độ, chọn môn, tick nhóm/con nhóm, chọn số trạm và giây. Flashcard tự chấm, nhận diện dùng ảnh thực hành, OSCE tự chấm checklist; câu chuyên môn khác chỉ có khi đã nhập ngân hàng. 
- Quản trị: thêm, sửa, nguồn, liên kết ID, ảnh, xem hồ sơ; dữ liệu lưu bản cục bộ. Đánh dấu duyệt khi đã kiểm tra nguồn; xuất public-extra.json rồi upload vào data/public-extra.json trên repo mới. Việc xóa cục bộ không xóa dữ liệu repo. File public-extra.json chứa bản chỉnh sửa đã duyệt, không chứa ghi chú hoặc phiếu đi buồng. Công cụ nhập JSON/CSV lưu bản nháp.
- Ghi chú, tiến độ và phiếu đi buồng lưu IndexedDB tại từng origin/trình duyệt; tự lưu và sao lưu. Không đưa bản sao lưu hoặc dữ kiện người bệnh lên GitHub. Chỉ ghi dữ kiện học tập đã được bệnh viện cho phép, không ghi định danh. Phiếu đi buồng không phải bệnh án chính thức, không có tự động chẩn đoán/kê đơn. Chỉ xóa khi không còn cần thiết.
- PWA: Safari → Chia sẻ → Thêm vào màn hình chính; cache nội dung đã mở, ảnh ngoại vi không bảo đảm offline.
- Góp ý: sao chép mẫu hoặc mở Issues (cần tài khoản GitHub, không ẩn danh). Không gửi thông tin người bệnh.
- Hỏi ChatGPT: sao chép câu hỏi thủ công; không API hay tự gửi dữ liệu.

## Dữ liệu và kiến trúc
`data/herbs.json`, `data/formulas.json`, `data/taxonomy.json`, `data/mnemonics.json` là dữ liệu công khai kế thừa. `data/public-extra.json` bổ sung/ghi đè hồ sơ theo ID. ID ổn định, links chứa ID khác; ingredients có name/ref/role/note. Liên kết ngược xây từ ID. Không nhập giáo trình nguyên văn không có quyền. Các trường chưa có dữ liệu không được tự điền. 
`js/model.js`: loại hồ sơ, cây thư mục, tìm kiếm, validate; `js/store.js`: IndexedDB + tải JSON; `js/study.js`: học; `js/personal.js`: sổ tay; `js/app.js`: điều hướng và quản trị. 
Ví dụ cấu trúc rỗng (không phải nội dung y khoa):
```json
[{"id":"lesson:example","type":"lesson","title":"Tên bài","node":"tcm-found-1","status":"draft","aliases":[],"fields":{"summary":""},"source":"","links":[],"images":[]}]
```
CSV: id,type,title,node,source,fields (JSON). Thêm dữ liệu chuyên môn theo từng tài liệu. Không commit bản sao lưu cá nhân, token hoặc khóa API.

## Phạm vi phiên bản 1.0
Cấu trúc thư mục, dữ liệu thuốc kế thừa, nhập/xuất, liên kết, ghi chú, ward, học tập và PWA. Các dữ liệu lâm sàng, quy tắc biện chứng, OSCE chuẩn trường, bản đồ huyệt giải phẫu và ca lâm sàng sẽ cần nguồn do Ngọc cung cấp; không có AI chấm chẩn đoán hay đồng bộ trực tuyến. Sơ đồ cơ thể chỉ là bộ chọn vùng.

## 1.1
Bổ sung cấu trúc Tứ chẩn nhiều tầng, cây mở/thu gọn, cẩm nang bệnh lý với bộ lọc, so sánh dược liệu từ tài liệu gốc, chế độ nhận diện, trình tạo câu hỏi có trường riêng, liên kết ID bằng danh sách, đối chiếu từ khóa, đánh dấu câu hỏi và liên kết đối chiếu phiếu đi buồng. Nội dung lâm sàng chưa có nguồn vẫn để trống.


## 1.5 — Website đa trang
Mỗi thư mục/bài học có URL và điều hướng tài liệu độc lập. Các chuyên mục chính dùng đường dẫn thư mục tĩnh; các thư mục tạo thêm và hồ sơ động dùng URL `?page=...`. Link hash cũ tự chuyển sang địa chỉ mới. Giao diện, IndexedDB và ID hồ sơ được giữ nguyên trên cùng origin. Trang danh mục chỉ tải dữ liệu bổ sung; kho thuốc, học tập, sổ tay và công cụ chuyên biệt tải dữ liệu/mô-đun khi cần. Service worker chỉ tải trước shell nhỏ, lưu các trang đã truy cập khi có mạng. Nhi khoa có sáu thư mục bài học; nội dung chuyên môn vẫn do người dùng bổ sung/kiểm chứng.
