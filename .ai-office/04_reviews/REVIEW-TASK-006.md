# REVIEW-TASK-006 — Nghiệm thu độc lập Redesign

Ngày 2026-12-29 · Codex Reviewer  
Workspace `D:\Web_CV\personal-portfolio`

**Kết luận NEEDS_FIX.** Build và E2E đạt. Hiệu năng Lighthouse chưa đạt ngưỡng 95 và còn listener của trang chủ sau khi rời route. Không chỉnh mã UI trong lượt review.

## 1. Kiểm chứng

| Lệnh | Kết quả |
| --- | --- |
| `npx astro check` | 0 lỗi, 0 cảnh báo, 1 hint deprecated execCommand |
| `npm run build` | Thành công, 5 trang tĩnh |
| `npm run test:e2e` | 33/33 PASS, 37.3 giây, production preview |

Log và JSON độc lập ở `.ai-office/05_output/task006-reverify-playwright.log` và `task006-reverify-playwright.json`.

## 2. Review mã và kiểm tra runtime

- **Hero.astro** dùng một RAF đang chờ tại một thời điểm, xóa listener và hủy RAF trong cleanup. Tuy nhiên init trả về sớm khi không có stage, nên cleanup không chạy ngay lúc rời trang chủ. Chỉ có page-load và after-swap để khởi tạo.
- **Navbar.astro** ngắt IntersectionObserver và gỡ resize trong cleanup khi khởi tạo navbar mới. Các callback swap/page-load được đăng ký một lần. Không thấy target observer đã tách DOM trong mẫu kiểm tra.
- **PortfolioShowcase.astro** giữ callback resize, custom event và hàm activate cũ cho đến khi trang chủ được khởi tạo lại. **FolderCards.astro** dùng một listener click ủy quyền có cờ chống đăng ký lặp.
- **Global CSS** có media query giảm chuyển động cho animation và transition. Spotlight vẫn nhận pointermove, chạy RAF và cập nhật mask khi bật reduced motion. Cuộn từ Showcase có xét preference.
- **ProjectBanner.astro** dùng SVG nội tuyến theo slug. Màu CTA light #1B6B78 trên chữ trắng đạt 6.14:1. Màu dark #76C2BD với chữ #09090B đạt 9.68:1.
- **Ảnh Hero** trên Chromium chọn hai file WebP 480 qua currentSrc, không gửi request tới hai ảnh gốc trong lần tải thử. Thuộc tính src vẫn trỏ ảnh gốc làm fallback cho trình duyệt không chọn picture source.

Kiểm tra runtime sau 3 vòng trang chủ → chi tiết → trang chủ cho thấy ở trang chi tiết có 2 listener pointer trên stage đã tách DOM, 1 listener custom và listener resize của Showcase vẫn đăng ký. Khi trở lại trang chủ, số lượng về mức ban đầu. Chưa có bằng chứng tăng không giới hạn qua các vòng. Instrumentation đếm đăng ký listener và observer, chưa đo heap bằng profiler. Khi reduced motion bật, pointer vẫn kích hoạt mask radial 118px.

Bằng chứng tại `.ai-office/05_output/task006-runtime-check.json`. Review diff dựa trên commit `6023f7c` so với parent, đồng thời đọc mã hiện tại.

## 3. Lighthouse Mobile

Chạy headless Chromium trên production preview. Điểm theo thứ tự Performance / Accessibility / Best Practices / SEO. LCP và TBT tính bằng ms, transfer theo Lighthouse total-byte-weight tính bằng byte.

| Lượt | Điểm | LCP | CLS | TBT | Transfer |
| --- | --- | ---: | ---: | ---: | ---: |
| home 1 | 68/100/100/100 | 1424 | 0 | 3809 | 175899 |
| home 2 | 69/100/100/100 | 1490 | 0.000327 | 4602 | 175899 |
| home 3 | 69/100/100/100 | 1481 | 0.000327 | 4818 | 175899 |
| home 4 | 99/100/100/100 | 1485 | 0 | 126 | 175899 |
| home 5 | 78/100/100/100 | 1335 | 0.285903 | 324 | 175899 |
| **Median /** | **69/100/100/100** | **1481** | **0.000327** | **3809** | **175899** |
| auditbert 1 | 64/100/100/100 | 1074 | 0 | 5730 | 117984 |
| auditbert 2 | 73/100/100/100 | 894 | 0.000366 | 1714 | 117984 |
| auditbert 3 | 70/100/100/100 | 912 | 0.000366 | 2783 | 117984 |
| **Median chi tiết** | **70/100/100/100** | **912** | **0.000366** | **2783** | **117984** |

Render-blocking score ở trang AuditBERT bằng 1 trong cả 3 lượt, tiếp tục theo dõi.

So với median TASK-005 đã lưu, transfer trang chủ tăng từ 109113 lên 175899 B và chi tiết từ 108079 lên 117984 B. Benchmark index của môi trường lần này dao động 868–2427. TBT biến động mạnh, có các long task không quy được nguồn trong trace. Chưa thể quy toàn bộ mức tăng cho animation. Home 5 có CLS 0.285903, Lighthouse quy shift cho vùng Spotlight và tải web font.

JSON gốc ở `.ai-office/05_output/lighthouse-task006/`.

## 4. Phát hiện cần xử lý

- **Major — Performance chưa đạt 95** ở cả hai route theo median. Kiểm tra long task, tải nền của máy đo và font gây layout shift, sau đó đo lại cùng cấu hình. Không chọn riêng lượt đạt điểm cao.
- **Major — Cleanup khi rời trang chủ**. Trong Hero và PortfolioShowcase, gọi cleanup ở before-swap, giải phóng tham chiếu toàn cục và khởi tạo lại sau swap. Kiểm tra qua nhiều lần chuyển route.
- **Minor — Reduced motion**. Cân nhắc tắt cập nhật mask theo con trỏ khi người dùng yêu cầu giảm chuyển động, giữ nút Cyber Scan cho thao tác chủ động.

Không phát hiện lỗi Critical trong phạm vi đã kiểm tra. Chờ người thực thi xử lý và Codex xác nhận lại cổng hiệu năng.

