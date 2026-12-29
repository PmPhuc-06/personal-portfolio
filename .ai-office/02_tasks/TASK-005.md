# TASK-005 — Fix lỗi sau Review, Tối ưu Lighthouse Mobile & Đóng gói bàn giao

- **Trạng thái**: `DONE`
- **Phòng đảm nhận**: **Antigravity** sửa lỗi + **Codex** kiểm tra lại (re-verify)
- **Phụ thuộc**: `.ai-office/04_reviews/REVIEW-TASK-002.md`
- **Ưu tiên**: P1

## Kết quả thực thi phần Implementer (`2026-12-29`)
1. **Major #1 — Focus modal drawer (`Navbar.astro`)**: Di chuyển node `toggleBtn` vào `#mobile-menu` khi mở, gắn `inert` (`data-drawer-inert`) cho toàn bộ phần tử nền ngoài drawer, khóa vòng lặp `Tab`/`Shift+Tab` bên trong dialog; gỡ `inert`, trả `toggleBtn` về header, mở khóa cuộn và trả focus khi đóng (`toggle`, link, `Esc`, resize `>= 768px`, `astro:before-swap`/`after-swap`/`page-load`).
2. **Major #2 — Theme reset khi `localStorage` bị chặn (`BaseLayout.astro`, `ThemeToggle.astro`)**: Lưu trạng thái theme trong `window.__theme`; lần tải đầu đọc `localStorage` (`try/catch`) hoặc fallback `prefers-color-scheme`; khi toggle cập nhật `window.__theme` + DOM + `theme-color` trước, `localStorage.setItem` best-effort; khi `ClientRouter` swap dùng `window.__theme`, không đọc lại `localStorage`.
3. **Lighthouse Mobile Performance**: Cắt bỏ 10 subset font thừa (`inter-extra` 105.6 KB, `jetbrains-mono-extra` 12.2 KB, cyrillic, greek, latin-ext), chỉ giữ `vietnamese` + `latin`, preload `inter-latin-wght-normal.woff2`, và bật `build: { inlineStylesheets: 'always' }`. Tổng dung lượng `/` giảm từ `227 KB` xuống `107 KB` (`2` fonts, `0` CSS rời).
4. **Minor (`ContactFooter.astro`)**: Đưa thao tác xóa `textarea` tạm của fallback clipboard vào khối `finally`.

## Tiêu chí nghiệm thu (Acceptance Criteria)
- [x] `npx astro check` (`0 errors, 0 warnings, 1 hint` `ts(6387)` deprecated) và `npm run build` (`5 page(s) built`) pass sạch.
- [x] Playwright E2E đạt **30/30 pass** (lưu tại `.ai-office/05_output/task005-playwright.log` và `.json`).
- [x] Lighthouse production (median): `/` đạt **98 / 100 / 100 / 100** (5 lần); `/projects/auditbert-vn` đạt **95 / 100 / 100 / 100** (3 lần).
- [x] Báo cáo đối chiếu trước/sau đã lưu tại `.ai-office/05_output/TASK-005-BEFORE-AFTER.md`.
- [x] Codex re-verify và xuất `.ai-office/04_reviews/REVIEW-002.md` + `.ai-office/05_output/FINAL_REPORT.md`.

Kết quả re-verify độc lập và biên bản nghiệm thu tại .ai-office/04_reviews/REVIEW-002.md.

