# Cụm từ mỗi ngày

Ứng dụng học 360 cụm từ tiếng Anh được chép từ năm ảnh người dùng cung cấp. Giữ số thứ tự và các mục lặp của tài liệu.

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

Phát âm phụ thuộc giọng tiếng Anh được cài trên thiết bị. Không phải mọi ghi chú đồng nghĩa trong ảnh đều đã được nhập; dữ liệu chính gồm đủ 360 cụm từ và nghĩa.

## Kiểm tra

`node tests/check.cjs`

Kiểm tra dữ liệu, tìm kiếm, lịch ôn, thống kê hằng ngày, đánh dấu, dữ liệu khôi phục và trắc nghiệm.

## Luyện gõ và ghép nối

- Mục **Luyện gõ**: chọn Việt → Anh hoặc Anh → Việt, 10/20 câu, nhóm toàn bộ/đã học/đánh dấu/đến hạn. Bỏ qua chữ hoa, dấu câu và khoảng trắng thừa; nghĩa tiếng Việt nhận cả không dấu. Nhận một số biến thể và từ đồng nghĩa đã khai báo, không dùng dịch máy để chấm mọi cách diễn đạt. Có nút tự xác nhận đáp án tương đương.
- Gợi ý, xem đáp án, nghe phát âm, đánh dấu và luyện lại câu chưa tự nhớ. Điểm là số câu đúng không dùng gợi ý. Kết quả buổi luyện giữ trong phiên trang, tải lại trang sẽ bắt đầu lại.
- Mục **Ghép nối**: 5/8 cặp, loại trùng cụm từ và nghĩa trong mỗi lượt. Kéo thả hoặc chọn lần lượt ô Anh và ô Việt. Sai được thử lại; cặp đúng giữ trên bảng. Có thời gian hoàn thành, không đếm ngược.
- Hai chế độ luyện tập không sửa lịch ôn thẻ ghi nhớ.
