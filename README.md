# EnglishVocab

Website học tiếng Anh với flashcard, luyện gõ hai chiều, trắc nghiệm và ghép nối. Dữ liệu gồm 700 mục từ vựng và 360 cụm từ từ ảnh tài liệu; sau gộp trùng còn 1.043 thẻ học. Giữ số thứ tự và vị trí nguồn để đối chiếu.

## Chạy trên máy

Từ thư mục này chạy `python3 -m http.server 4173 --directory dist`, sau đó mở http://localhost:4173.

Không cần cài thư viện hoặc build. Các tệp trong dist là website hoàn chỉnh.

## Chức năng

- Buổi học hằng ngày ưu tiên tối đa 10 từ đến hạn và 10 từ mới (trừ số từ mới đã học hôm nay).
- Flashcard hai chiều, nghe bằng giọng đọc tiếng Anh của thiết bị và đánh dấu từ.
- Chưa nhớ: sau 10 phút; hơi khó: sau 1 ngày; nhớ được/rất dễ: khoảng ôn tăng dần theo mức nhớ.
- Trắc nghiệm 10 câu, tránh các đáp án có nội dung trùng nhau. Trắc nghiệm không thay đổi lịch ôn.
- Tìm tiếng Anh, tiếng Việt không dấu và số thứ tự; lọc trạng thái.
- Tiến độ lưu localStorage theo trình duyệt và địa chỉ web. Sao lưu/khôi phục qua JSON; không đồng bộ giữa thiết bị.

Phát âm phụ thuộc giọng tiếng Anh được cài trên thiết bị. Không phải mọi ghi chú đồng nghĩa trong ảnh đều đã được nhập; dữ liệu chính giữ đủ 1.060 dòng nguồn và nghĩa, gộp thành 1.043 thẻ học.

## Kiểm tra

`node tests/check.cjs`

Kiểm tra dữ liệu, tìm kiếm, lịch ôn, thống kê hằng ngày, đánh dấu, dữ liệu khôi phục và trắc nghiệm.

## Luyện gõ và ghép nối

- Mục **Luyện gõ**: chọn Việt → Anh hoặc Anh → Việt, 10/20 câu, nhóm toàn bộ/đã học/đánh dấu/đến hạn. Bỏ qua chữ hoa, dấu câu và khoảng trắng thừa; nghĩa tiếng Việt nhận cả không dấu. Nhận một số biến thể và từ đồng nghĩa đã khai báo, không dùng dịch máy để chấm mọi cách diễn đạt. Có nút tự xác nhận đáp án tương đương.
- Gợi ý, xem đáp án, nghe phát âm, đánh dấu và luyện lại câu chưa tự nhớ. Điểm là số câu đúng không dùng gợi ý. Kết quả buổi luyện giữ trong phiên trang, tải lại trang sẽ bắt đầu lại.
- Mục **Ghép nối**: 5/8 cặp, loại trùng cụm từ và nghĩa trong mỗi lượt. Kéo thả hoặc chọn lần lượt ô Anh và ô Việt. Sai được thử lại; cặp đúng giữ trên bảng. Có thời gian hoàn thành, không đếm ngược.
- Hai chế độ luyện tập không sửa lịch ôn thẻ ghi nhớ.

## Bộ 700 từ mới

14 ảnh × 50 mục = 700 mục, gồm 698 headword khác nhau. Giữ nguồn của expire và reflect ở cả hai vị trí, gộp thành một thẻ mỗi từ. Dữ liệu nguồn có 1.060 dòng; sau gộp 17 nhóm trùng cả từ và nghĩa, còn 1.043 thẻ học. Bộ mới 698 thẻ, bộ cũ 348 thẻ, 3 thẻ chung hai bộ. Bộ chọn trên đầu trang áp dụng cho tất cả chế độ học. Vị trí ảnh/dòng giúp tra ngược tài liệu; một số dòng lệch nghĩa được hiệu chỉnh và ghi chú.

`node scripts/audit-vocabulary.cjs` kiểm tra số lượng, xuất vocabulary-audit.json và VOCABULARY-AUDIT.md. `node tests/check.cjs` kiểm tra 14 nhóm × 50, mốc đầu/cuối mỗi ảnh, số thứ tự, lọc bộ, bảo toàn tiến độ cũ và sao lưu cho ID mới.

Responsive được kiểm tra qua trình duyệt ở 320px, 390px và 1365px. Tệp sao lưu phiên bản 1 trước đây vẫn được chấp nhận; ID cũ không đổi.

## Gộp trùng và chuyển tiến độ
Các thẻ trùng cả tiếng Anh và nghĩa được gộp; cùng từ nhưng nghĩa khác giữ riêng. Các biến thể nghĩa chỉ gần giống không tự gộp. SOURCE_WORDS giữ đủ 1.060 dòng và ID cũ; CANONICAL_ID chuyển ID trùng sang thẻ lâu nhất. Dấu sao được hợp, lượt ôn được cộng, hạn ôn lấy gần nhất, mức nhớ lấy cao nhất; danh sách từ mới hằng ngày loại trùng. Thao tác chuyển đổi lặp lại không cộng tiến độ hai lần và áp dụng cả khi khôi phục bản sao lưu cũ.

## GitHub Pages

Website: https://HaoHV2k5.github.io/EnglishVocab/

- `main`: mã nguồn, dữ liệu, kiểm tra và tài liệu.
- `gh-pages`: nội dung tĩnh từ `dist/`, được GitHub Pages phục vụ tại thư mục gốc.
- Sau khi thay đổi và commit mã nguồn trên `main`, chạy `bash scripts/deploy-pages.sh` để cập nhật Pages. Cần quyền push repo qua Git/GitHub CLI đã đăng nhập.
- GitHub Pages dùng URL khác với bản Sites. Muốn chuyển tiến độ, chọn **Sao lưu** trên web cũ, rồi **Khôi phục** trên web mới.
