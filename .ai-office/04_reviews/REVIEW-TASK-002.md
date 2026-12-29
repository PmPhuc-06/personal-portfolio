# REVIEW-TASK-002 — Review UI và kiểm thử production

- Ngày chạy 2026-12-29
- Người thực hiện Codex, vai trò REVIEWER
- Kết luận **Cần sửa trước khi đóng cổng TASK-004**. Hai kiểm thử bổ sung thất bại. Trung vị Performance trang chủ ở lượt lưu báo cáo đạt 93/100.
- Phạm vi chỉ review UI, thêm kiểm thử và báo cáo. Không sửa mã UI.

## Kết quả thực chạy

- `npx astro check` thành công, 0 lỗi, 0 cảnh báo, 1 hint về `execCommand` đã deprecated tại `ContactFooter.astro:112`.
- `npm run build` thành công, sinh 5 trang tĩnh.
- `npm run test:e2e` dùng `npm run preview -- --host 127.0.0.1 --port 4321`, Chromium, 28 đạt và 2 thất bại trên tổng 30 bài. Hai bài thất bại là kiểm tra bổ sung được mô tả bên dưới. Mã thoát 1.
- 16 tổ hợp overflow gồm 320, 375, 768, 1440 × light/dark × hai route đều có scrollWidth = clientWidth. Computed overflow-x của html và body đều là visible.
- 8 bài touch target ở 320 và 375, cả hai theme và route, đo mọi phần tử tương tác hiển thị khi drawer đóng và mở. Không có boundingBox nhỏ hơn 44 × 44 px. Số phần tử mỗi lần đo tại trang chủ là 15/21 và trang chi tiết là 10/16 tương ứng đóng/mở.
- Theme và các handler hoạt động sau điều hướng hai chiều khi localStorage khả dụng. Snapshot sau listener của ứng dụng tại before-swap và after-swap đều giữ dark, color-scheme dark và theme-color #09090B. Toggle, navbar và Copy Email hoạt động ở trang đích. Clipboard chứa đúng `phucphamk6@gmail.com`, nút hiện Copied!. Không ghi nhận pageerror, console.error hoặc response >= 400 trong bài điều hướng.
- Kiểm tra drawer xác nhận dvh, khóa cuộn body, đóng bằng Esc và anchor, trả focus về toggle khi Esc, mở lại được sau chuyển route. Kiểm tra theme hệ thống và lưu override sau reload đạt.
- Tỷ lệ tương phản tính từ màu sRGB #60A5FA và #09090B là **7.83:1**, đạt ngưỡng 4.5:1 cho chữ thường. Chữ trắng trên màu xanh chỉ đạt khoảng 2.54:1.
- Kiểm tra snapshot sự kiện xác nhận trạng thái DOM ở thời điểm swap. Chưa đo trực tiếp từng frame hiển thị hoặc thiết bị mobile thật.

## Lighthouse production

Chrome for Testing từ Playwright, Lighthouse CLI, chế độ mobile mặc định, headless, 3 lần mỗi route. Điểm theo thứ tự Performance / Accessibility / Best Practices / SEO.

| Route | Lần 1 | Lần 2 | Lần 3 | Trung vị |
| --- | --- | --- | --- | --- |
| / | 92 / 100 / 100 / 100 | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | **93 / 100 / 100 / 100** |
| /projects/auditbert-vn | 96 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | **96 / 100 / 100 / 100** |

Trang chủ chưa đạt mục tiêu Performance >= 95 trong bộ kết quả lưu. Lần chạy trước có trung vị Performance 99 ở trang chủ và 100 ở trang chi tiết. Sự dao động cho thấy cần đo lại trong điều kiện ổn định. Bộ JSON lưu là lần chạy sau. Ở home-2, Total Blocking Time là 310 ms và Lighthouse ghi nhận render-blocking requests ước tính 110 ms.

Bằng chứng tại `.ai-office/05_output/lighthouse/`, `.ai-office/05_output/task004-playwright.log` và `.ai-office/05_output/task004-playwright.json`. Trace của hai bài thất bại nằm trong `test-results/` trên máy chạy.

## Phát hiện và bàn giao TASK-005

### Major — Focus thoát khỏi dialog khi Shift+Tab

`src/components/Navbar.astro:89–90, 218–231` khai báo aria-modal nhưng đưa nút mở ở ngoài dialog vào chuỗi focus. Mở drawer ở 375 px, nhấn Shift+Tab từ link đầu tiên sẽ đưa focus ra ngoài `#mobile-menu` đến nút toggle. Playwright bài “modal drawer keeps keyboard focus inside the dialog” thất bại. Esc và vòng lặp giữa toggle với các link vẫn hoạt động.

Đề xuất Antigravity đặt nút đóng trong dialog hoặc điều chỉnh mô hình dialog và quản lý focus để phù hợp với vùng modal. Kiểm tra Tab/Shift+Tab ở hai đầu và focus trả về nút mở sau khi đóng.

### Major — Theme bị reset khi storage không khả dụng

`src/layouts/BaseLayout.astro:41–55, 71–76` luôn đọc storage rồi fallback theo theme hệ thống khi swap. Với hệ thống light và localStorage bị chặn, bật dark rồi mở /projects/auditbert-vn sẽ chuyển về light. Bài “theme survives client navigation when storage is unavailable” thất bại. Trường hợp storage bình thường đạt.

Đề xuất giữ lựa chọn theme trong bộ nhớ của trang khi storage không dùng được và dùng giá trị đó trong quá trình swap. Chạy lại bài kiểm thử cả hai hướng điều hướng.

### Minor — Performance trang chủ dưới ngưỡng trong bộ lưu

Trung vị 93/100, xem số liệu Lighthouse ở trên. Kiểm tra thời gian chặn và tài nguyên chặn render, sau đó đo lại 3–5 lần với cùng cấu hình.

### Minor — Dọn textarea khi clipboard fallback ném lỗi

`src/components/ContactFooter.astro:101–117` chỉ xóa textarea sau khi execCommand trả về. Nếu lệnh ném lỗi, catch trả false và textarea vẫn còn trong DOM. Đây là nhận xét từ mã nguồn, chưa xác minh bằng bài kiểm thử riêng. Đề xuất dọn trong finally.

## Review còn lại

Heading trang và section theo thứ tự hợp lý, có nhãn cho navigation và nút icon. Các section có id có scroll-mt-20. Card dark dùng #121215 và dark:border-white/10. CSS không đặt overflow-x: hidden trên html/body. Script head xử lý lỗi storage và đồng bộ theme-color. Drawer dùng 100dvh, overflow-y-auto và gỡ khóa khi đóng hoặc swap.

