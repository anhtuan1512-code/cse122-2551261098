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
| [17](ex17/index.html) | Biểu mẫu đăng ký với kiểm tra dữ liệu khi rời ô nhập và khi gửi |
| [18](ex18/index.html) | Bài viết “Bông điên điển” với bố cục Grid và danh sách ẩm thực hai cột |
| [19](ex19/index.html) | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” với ảnh và bài viết hai cột |
| [20](ex20/index.html) | Phòng thí nghiệm 13 hiệu ứng ảnh bằng CSS3 và SVG Filter |
| [21](ex21/index.html) | Cổng thông tin 4 vùng với CSS Grid Areas |
| [22](ex22/index.html) | Chuyển đổi giao diện sáng và tối với CSS Variables và JavaScript |
| [23](ex23/index.html) | Thư viện ảnh với hiệu ứng phóng to khi rê chuột |
| [24](ex24/index.html) | Bảng giá ba gói khoá học với CSS Grid và Flexbox |
| [25](ex25/index.html) | Trang giới thiệu du lịch dùng Bootstrap 5 |
| [26](ex26/index.html) | Biểu mẫu đăng ký CLB Lập trình Web với Bootstrap 6 và JavaScript |
| [27](ex27/index.html) | Danh lam thắng cảnh với Card, Dialog và Accordion trong Bootstrap 6 |
| [28](ex28/index.html) | Khám phá điểm đến với Carousel và Tabs trong Bootstrap 6 |
| [29](ex29/index.html) | Bảng kết quả học tập, huy hiệu trạng thái và phân trang với Bootstrap 6 |
| [30](ex30/index.html) | Bảng điều khiển quản trị học phần Web với Bootstrap 6 |

## Cài đặt

Không cần cài đặt gói hay biên dịch. Tải kho về:

```bash
git clone https://github.com/anhtuan1512-code/cse122-2551261098.git
cd cse122-2551261098
```

## Cách sử dụng

Mở `index.html` trong thư mục bài muốn xem bằng trình duyệt. Ví dụ, mở `ex20/index.html` để thử các hiệu ứng ảnh. Nếu muốn chạy qua máy chủ cục bộ, dùng:

```bash
python3 -m http.server 8000
```

Rồi truy cập `http://localhost:8000/ex20/`. Thay `ex20` bằng số bài khác để xem bài tương ứng. Các bài 25–30 tải Bootstrap từ CDN nên cần kết nối Internet để hiển thị đầy đủ giao diện.

Ở Bài 15, nhập biểu thức bằng các phím trên màn hình hoặc bàn phím. Nhấn `Enter` để tính, `Escape` để xóa. Phím `%` thực hiện phép chia lấy dư.

Ở Bài 16, nhập tên việc rồi nhấn `Thêm` hoặc `Enter`; đánh dấu việc đã xong hoặc nhấn `Xóa` để bỏ việc. Số việc chưa hoàn thành tự cập nhật.

Ở Bài 17, điền họ tên, email, mật khẩu và xác nhận mật khẩu. Biểu mẫu kiểm tra từng ô sau khi rời ô nhập, cập nhật thông báo sau một khoảng dừng ngắn khi sửa dữ liệu, rồi kiểm tra toàn bộ khi nhấn `Đăng ký`. Khi hợp lệ, các ô được đặt lại.

Ở Bài 18, bài viết có hai cột theo tỉ lệ 2:1; hộp “Hương vị miền Nam” chia danh sách thành hai cột. Trên màn hình nhỏ, nội dung tự xếp thành một cột.

Ở Bài 19, ảnh đồi cát rộng 300px nằm bên trái bài viết. Tiêu đề có bóng chữ, khung bài viết có viền nét đứt và các địa danh được tô nổi bật. Trên màn hình nhỏ, ảnh xếp phía trên bài viết.

Ở Bài 20, nhấn một trong 13 nút để đổi hiệu ứng trên ảnh hoa hồng. Gray được chọn sẵn; Wave dùng bộ lọc SVG, còn các hiệu ứng khác dùng CSS `filter`, `transform`, `box-shadow` hoặc `mask-image`.

### Bài 26 — Đăng ký CLB Lập trình Web

Mở [Bài 26](http://localhost:8000/ex26/) sau khi chạy máy chủ ở trên. Trang dùng Bootstrap 6.0.0-alpha.2 từ jsDelivr. Từ 768px, bốn trường đầu xếp thành hai cột. Trên màn hình nhỏ hơn, mỗi trường chiếm một hàng.

1. Nhập họ tên, mã sinh viên và email, sau đó chọn lớp và kỹ năng yêu thích.
2. Điền mục tiêu nếu muốn. Đánh dấu cam kết rồi nhấn **Đăng ký ngay** để xem kết quả ngay dưới biểu mẫu. Dữ liệu chỉ được xử lý trong trình duyệt.
3. Nhấn **Nhập lại** để khôi phục các lựa chọn mặc định và ẩn kết quả.

### Bài 27 — Danh lam thắng cảnh

Mở [Bài 27](http://localhost:8000/ex27/) và chọn **Chi tiết** trên từng thẻ để xem lịch trình và giá minh họa. Nhấn **Đóng** hoặc phím Esc để quay lại. Chọn **Chi phí dự kiến** để mở phần chi phí và thu gọn phần kinh nghiệm du lịch. Xem [nguồn và giấy phép ảnh](ex27/images/credits.txt).

### Bài 28 — Khám phá điểm đến

Mở [Bài 28](http://localhost:8000/ex28/) để xem ba ảnh tự chuyển. Dùng mũi tên hoặc chọn một trong ba dấu tròn để chuyển ảnh. Chọn **Giới thiệu**, **Lịch trình** hoặc **Chi phí** để xem thông tin tương ứng. Xem [nguồn và giấy phép ảnh](ex28/images/credits.txt).

### Bài 29 — Bảng kết quả học tập

Mở [Bài 29](http://localhost:8000/ex29/) để xem kết quả của năm sinh viên. Trên màn hình hẹp, cuộn ngang trong bảng để xem các cột bên phải. Chọn số trang hoặc dùng **Trước** và **Sau** để đổi trang đang được đánh dấu. Phần phân trang minh họa trạng thái lựa chọn với cùng năm dòng dữ liệu trong đề.

### Bài 30 — Bảng điều khiển quản trị

Mở [Bài 30](http://localhost:8000/ex30/) để xem số sinh viên, tình hình nộp bài, điểm trung bình và tiến độ bốn chương. Dưới 768px, menu nằm trên phần nội dung và mỗi thẻ thống kê chiếm một hàng. Trang dùng dữ liệu mẫu. Các mục quản trị và nút **+ Thêm bài tập** chỉ minh họa giao diện.

## Ảnh minh họa

Biểu mẫu Bài 26 trên Chrome ở độ rộng 1280px

![Biểu mẫu đăng ký CLB Lập trình Web](ex26/images/demo.png)


Ảnh Vịnh Hạ Long được dùng trong [Bài 14](ex14/index.html):

<img src="ex14/images/1-vinh-ha-long.jpg" alt="Vịnh Hạ Long trong bài giới thiệu sáu kỳ quan thiên nhiên Việt Nam" width="480" height="320">

[Nguồn và giấy phép ảnh](ex14/images/credits.txt).

Hai ảnh chụp biểu mẫu Bài 17 ở trạng thái lỗi và trạng thái gửi hợp lệ sau khi đặt lại các ô:

<img src="ex17/images/form-error.png" alt="Biểu mẫu Bài 17 hiển thị lỗi ở bốn ô nhập" width="450" height="380">
<img src="ex17/images/form-success.png" alt="Biểu mẫu Bài 17 báo hợp lệ và đã xóa dữ liệu trong các ô" width="450" height="380">

Ảnh bông điên điển được dùng trong [Bài 18](ex18/index.html):

<img src="ex18/images/Diendien.jpg" alt="Bông điên điển vàng trong bài viết mùa nước nổi" width="240" height="320">

[Nguồn và giấy phép ảnh](ex18/images/credits.txt).

Ảnh chụp giao diện [Bài 19](ex19/index.html):

<img src="ex19/images/demo.png" alt="Giao diện Bài 19 với ảnh đồi cát bên trái và bài viết Mũi Né bên phải" width="640" height="360">

[Nguồn và giấy phép ảnh đồi cát](ex19/images/credits.txt).

Ảnh chụp [Bài 20](ex20/index.html) với Gray mặc định và sau khi chọn Wave:

<img src="ex20/images/demo-gray.png" alt="Phòng thí nghiệm ảnh với nút Gray đang được chọn" width="500" height="300">
<img src="ex20/images/demo-wave.png" alt="Phòng thí nghiệm ảnh với nút Wave đang được chọn" width="500" height="300">

[Nguồn và giấy phép ảnh hoa hồng](ex20/images/credits.txt).

## Cấu trúc thư mục

Các bài có `index.html` và `css/style.css`. Các bài có JavaScript như Bài 26 dùng `js/script.js`. Hình dùng trong bài được đặt tại thư mục `images/` của chính bài đó.

## Tác giả và liên hệ

Anh Tuan — mã sinh viên `2551261098`. Liên hệ qua [GitHub anhtuan1512-code](https://github.com/anhtuan1512-code).
