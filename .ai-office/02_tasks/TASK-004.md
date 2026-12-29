# TASK-004 — Review chéo Mã nguồn & Kiểm thử Tự động (Touch Target + Overflow + Dark Mode + Lighthouse)

- **Trạng thái**: `READY_FOR_REVIEW`
- **Phòng đảm nhận**: Phòng Dev phụ / Kiểm thử (**Codex**)
- **Phụ thuộc**: `TASK-001`, `TASK-002`, `TASK-003` hoàn tất
- **Ưu tiên**: P0 (Cổng kiểm soát chất lượng)

## Đầu vào
- Toàn bộ mã nguồn trong `src/`, `public/`, `package.json`, `astro.config.mjs`
- DoD & đặc tả kiểm thử trong `.ai-office/00_brief/BRIEF.md` và `.ai-office/01_architecture/PLAN.md`

## Các bước thực hiện
1. **Review chéo mã nguồn & UI** theo checklist:
   - Semantic HTML5, heading hierarchy, `aria-*`, `scroll-mt-20` trên mọi section có `id`.
   - **Cấm `overflow-x: hidden`** trên `html`/`body`.
   - Dark Mode contrast WCAG AA: card Dark `#121215` có `border-white/10`, nút `#60A5FA` dùng chữ `#09090B` (không dùng chữ trắng).
   - Menu mobile dùng `dvh`, khóa cuộn nền, đóng bằng `Esc`/anchor link, quản lý focus.
   - `localStorage` bọc `try/catch`, có `color-scheme: light dark`, đồng bộ `<meta name="theme-color">`, lắng nghe `astro:after-swap`.
2. **Build & Typecheck**:
   - Chạy `npx astro check` và `npm run build`.
3. **Playwright E2E Tests (`tests/portfolio.spec.ts`)**:
   - **Touch Target (`>= 44x44px`)**: Tự động đo `boundingBox()` mọi phần tử bấm được (link, button, toggle) trên mobile (`375x812`, `320x640`).
   - **Overflow (`scrollWidth <= clientWidth`)**: Kiểm tra `document.documentElement.scrollWidth <= document.documentElement.clientWidth` ở đủ **4 viewport `320px`, `375px`, `768px`, `1440px`** trên **cả Light và Dark mode** (cả `/` lẫn `/projects/[slug]`).
   - **Dark Mode & View Transitions**: Toggle đổi `.dark`, `theme-color`, `localStorage`, reload giữ trạng thái, chuyển sang `/projects/[slug]` không nháy sáng/mất class `dark`.
   - **Mobile Menu & Copy Email & Không lỗi console/404**.
4. **Lighthouse Production Benchmark**:
   - Chạy trên bản production (`npm run build && npm run preview`), thực hiện **3–5 lần chạy**, tính **trung vị (median)**, kiểm tra mục tiêu **`>= 95` cả 4 hạng mục**.
5. **Xuất báo cáo**: Ghi kết quả, số liệu đo thực tế và danh sách lỗi (`Critical` / `Major` / `Minor`) vào `.ai-office/04_reviews/REVIEW-001.md`.

## Tiêu chí nghiệm thu (Acceptance Criteria)
- [ ] Có bằng chứng chạy thực tế `astro check`, `npm run build`, Playwright tests (4 viewports x 2 themes + `boundingBox() >= 44x44px`) và trung vị Lighthouse 3–5 lần.
- [ ] Ghi rõ lỗi cần **Antigravity (Claude)** sửa ở `TASK-005` (nếu có).

## Kết quả thực thi
Xem .ai-office/04_reviews/REVIEW-TASK-002.md và HANDOFF.md. Playwright 28/30 đạt, còn hai lỗi Major. Trung vị Performance trang chủ 93/100. Bàn giao sửa ở TASK-005.

