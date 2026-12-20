# Bài tập CSE122 — Thiết kế web

Kho lưu các bài tập thực hành HTML, CSS và JavaScript của học phần CSE122. Mỗi bài nằm trong một thư mục `exNN` riêng, với trang bắt đầu là `index.html`.

## Danh sách bài tập

| Bài | Nội dung |
| --- | --- |
| [01](ex01/index.html) | Trang thơ “Bốn mùa” |
| [02](ex02/index.html) | Trang giới thiệu hành trình Trung Hoa |
| [03](ex03/index.html) | Trang giới thiệu Vịnh Hạ Long |
| [04](ex04/index.html) | Trang giới thiệu Đà Nẵng |
| [05](ex05/index.html) | Trang thông tin công ty hoa tươi Nhân Ái |
| [06](ex06/index.html) | Bảng các món ngon Hà Nội |
| [07](ex07/index.html) | Trang khuyến mãi dầu gội Double Rich |
| [08](ex08/index.html) | Cổng nội dung theo chủ đề |
| [09](ex09/index.html) | Hồ sơ cá nhân dạng CV |
| [10](ex10/index.html) | Biểu mẫu liên hệ |
| [11](ex11/index.html) | Thư viện ảnh danh thắng Việt Nam |
| [12](ex12/index.html) | Tra cứu lịch theo ngày, tháng, năm và lời chào theo thời gian |
| [13](ex13/index.html) | Đồng hồ số thời gian thực bằng ảnh GIF |
| [14](ex14/index.html) | Giới thiệu sáu kỳ quan thiên nhiên Việt Nam |
| [15](ex15/index.html) | Máy tính bỏ túi hỗ trợ nhập bằng chuột và bàn phím |
| [16](ex16/index.html) | Danh sách việc cần làm: thêm, hoàn thành, xóa và đếm việc còn lại |
| [17](ex17/index.html) | Biểu mẫu đăng ký với kiểm tra dữ liệu ngay khi nhập |
| [25](ex25/index.html) | Trang giới thiệu du lịch dùng Bootstrap 5 |

## Cách chạy

Không cần cài đặt gói hay biên dịch. Tải kho về, sau đó mở `index.html` trong thư mục bài muốn xem bằng trình duyệt:

```bash
git clone https://github.com/anhtuan1512-code/cse122-2551261098.git
cd cse122-2551261098
```

Ví dụ, mở `ex13/index.html` để xem đồng hồ số. Nếu muốn chạy qua máy chủ cục bộ, dùng:

```bash
python3 -m http.server 8000
```

Rồi truy cập `http://localhost:8000/ex13/`. Thay `ex13` bằng số bài khác để xem bài tương ứng. Bài 25 tải Bootstrap từ CDN nên cần kết nối Internet để hiển thị đầy đủ giao diện.

Ở Bài 15, nhập biểu thức bằng các phím trên màn hình hoặc bàn phím. Nhấn `Enter` để tính, `Escape` để xóa. Phím `%` thực hiện phép chia lấy dư.

Ở Bài 16, nhập tên việc rồi nhấn `Thêm` hoặc `Enter`; đánh dấu việc đã xong hoặc nhấn `Xóa` để bỏ việc. Số việc chưa hoàn thành tự cập nhật.

Ở Bài 17, điền họ tên, email, mật khẩu và xác nhận mật khẩu. Biểu mẫu báo lỗi ngay dưới từng ô khi nhập và kiểm tra lại tất cả các ô khi nhấn `Đăng ký`.

## Ảnh minh họa

Ảnh Vịnh Hạ Long được dùng trong [Bài 14](ex14/index.html):

<img src="ex14/images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long trong bài giới thiệu sáu kỳ quan thiên nhiên Việt Nam" width="480">

[Nguồn và giấy phép ảnh](ex14/images/credits.txt).

## Cấu trúc thư mục

Các bài có `index.html` và `css/style.css`. Bài 12–17 có thêm `js/script.js`; ảnh dùng trong bài được đặt tại thư mục `images/` của chính bài đó.

## Tác giả

Anh Tuan — mã sinh viên `2551261098`.
