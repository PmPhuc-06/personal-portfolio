# 04_reviews — Biên bản Review chéo & Kiểm thử (Codex)

Thư mục này lưu toàn bộ biên bản review mã nguồn, kết quả kiểm thử tự động (Playwright) và báo cáo kiểm định lại do **Codex** thực hiện.

## Quy ước đặt tên
- `REVIEW-001.md`: Biên bản review & test lần đầu sau `TASK-001`..`TASK-003` (thuộc `TASK-004`).
- `REVIEW-002.md`: Biên bản verify lại sau khi Antigravity (model Claude) fix lỗi (thuộc `TASK-005`).

## Checklist kiểm thử chéo bắt buộc
- [ ] **Build & Types**: `npm run build` (và `npx astro check` nếu có) pass 100%, không lỗi nghiêm trọng.
- [ ] **Dark Mode**:
  - Tôn trọng `prefers-color-scheme` ở lần truy cập đầu tiên.
  - Inline script `<head>` ngăn FOUC khi tải trang ở chế độ tối.
  - Nút `[data-testid="theme-toggle"]` đổi đúng class `.dark` và lưu `localStorage.theme`.
  - Reload trang giữ đúng trạng thái theme.
- [ ] **Responsive / Mobile-First**:
  - `scrollWidth <= innerWidth` tại `375x812`, `768x1024`, `1440x900` (và kiểm tra thêm `320x640` nếu có).
  - Menu mobile mở/đóng mượt, hỗ trợ phím `Escape`, không che khuất nội dung bất thường.
  - Touch target của nút/link tương tác chính >= `44x44px`.
- [ ] **Accessibility & SEO**:
  - Đủ semantic HTML5, heading hierarchy hợp lệ (`h1 -> h2 -> h3`).
  - Đủ `aria-label` cho nút icon, `alt` cho ảnh, focus ring rõ nét.
  - Tương phản màu Light/Dark đạt WCAG AA (>= 4.5:1 cho chữ thường).
  - Có `<title>`, `<meta description>`, OpenGraph tags, JSON-LD `Person`.
- [ ] **Hiệu năng & Chất lượng**:
  - Không có `console.error`, không có ảnh/link tài nguyên lỗi 404.
  - Ảnh cố định `aspect-ratio` hoặc `width`/`height` chống CLS.
  - Tôn trọng `prefers-reduced-motion: reduce`.
