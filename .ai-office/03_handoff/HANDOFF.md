# HANDOFF.md — Bảng điều phối & Bàn giao hiện tại

- **Cập nhật lần cuối**: `2026-12-29`
- **Nguồn dự án chính thức (Workspace)**: `D:\Web_CV\personal-portfolio` (trong `D:\Web_CV`; không đọc/ghi bản scratch cũ trên ổ `C:`)
- **Trạng thái tổng thể**: `DONE` — Hoàn tất `TASK-001`, `TASK-002`, `TASK-003`, `TASK-004`, `TASK-005`.
- **Active Task kế tiếp**: Thay `public/cv.pdf` thật và xác nhận domain deploy.
- **Đơn vị nhận bàn giao**: Người dùng.

## 1. Đã hoàn thành
- **`TASK-001`**: Khởi tạo Astro `^7.5.4` + Tailwind CSS `^4.3.5` (`@tailwindcss/vite`) + TypeScript `^6.0.3`, `BaseLayout.astro`, `ThemeToggle.astro`, `global.css`, `public/favicon.svg`, `public/cv.pdf`.
- **`TASK-002`**: Dựng trọn bộ UI trang chủ `/` (`Navbar`, `Hero`, `ProjectsSection`, `ProjectCard`, `AboutStack`, `ExperienceSection`, `ContactFooter`) và route động `/projects/[slug].astro` (email `phucphamk6@gmail.com`, `Private repo` cho 2 repo chưa public).
- **`TASK-004` (Codex review lần 1)**: Phát hiện 2 lỗi Major (`Navbar` modal focus, `BaseLayout` theme reset khi storage bị chặn) + Performance `/` trung vị `93/100`. Báo cáo: `.ai-office/04_reviews/REVIEW-TASK-002.md`.
- **`TASK-005` (Antigravity implement & Codex re-verify PASS — `2026-12-29`)**:
  - Sửa Major #1 (`Navbar.astro` modal focus trap), Major #2 (`BaseLayout.astro`/`ThemeToggle.astro` `window.__theme` fallback khi storage bị chặn), tối ưu font subset & `inlineStylesheets: 'always'`, và dọn `textarea` trong `finally` ở `ContactFooter.astro`.
- **`TASK-003` (Antigravity thực thi tại `D:\Web_CV\personal-portfolio` — `2026-12-29`)**:
  - **Kiểm tra môi trường sau copy `C: -> D:`**: `npx astro check` và Playwright (`v1.66.1`) chạy trực tiếp bình thường tại `D:\Web_CV\personal-portfolio`, không cần cài lại `node_modules`.
  - **Đồng bộ GitHub Profile (`https://github.com/PmPhuc-06`)**: Cập nhật mô tả, tech stack và số liệu có thật trong `src/data/portfolio.ts` từ README của `PmPhuc-06/Auditbert` (public: `vinai/phobert-base` + 20 metadata features, corpus v5 `3,203` mẫu, test split `318` mẫu: `207 TN, 3 FP, 2 FN, 106 TP`) và `PmPhuc-06/recon-demo` (public: `11` module CEHv13 M02, `ScopeGuard` 2 lớp, `12` file `pytest` offline); giữ `isRepoPublic: false` (`Private repo`) cho `CareerMate` và `ContainerLoadingDataReport`.
  - **Bài nghiên cứu thật (`ExperienceSection.astro` & `src/pages/projects/[slug].astro`)**: Thêm block `Selected Research` 1 cột gọn trên đầu phần `Experience & Research` cho bài *"The Limits of Role-Only Evidence Acceptance in Vietnamese Modified Audit Opinions: A Source-Bounded Diagnostic Study"* (ICIIT 2027, Ho Chi Minh City, Mar 2027), nhấn đậm **Minh Phuc Pham**, badge `Under Review · ICIIT 2027` (không `Accepted`, không Paper ID nội bộ, không link bản thảo), kèm liên kết chéo hai chiều với case study `AuditBERT-VN` (mọi link đều `>= 44x44px` và `min-w-0 break-words`).
  - **SEO, OpenGraph, Twitter Card & JSON-LD (`src/layouts/BaseLayout.astro`, `public/images/og-preview.png`)**: Xóa toàn bộ chuỗi mẫu/placeholder, thêm ảnh `public/images/og-preview.png` (`1200x630`), hoàn thiện `og:*`, `twitter:*`, `canonical`, và JSON-LD schema `Person` hợp lệ (không đụng tới `<script is:inline>` theme logic và font preload của `TASK-005`).

## 2. Kết quả kiểm chứng sau `TASK-003` (`D:\Web_CV\personal-portfolio`)
- `npx astro check`: `0 errors, 0 warnings, 1 hint` (`ts(6387)` deprecated trên nhánh fallback `execCommand` ở `ContactFooter.astro`).
- `npm run build`: Pass (`5 page(s) built in 1.36s`, `4` file font và `0` file CSS rời trong `dist/_astro/`, `dist/images/og-preview.png` `23,281 bytes`).
- `npm run test:e2e`: **`30 passed (40.2s)` — 30/30 pass** (16/16 overflow `320/375/768/1440` × Light/Dark × `/` và `/projects/auditbert-vn`, 8/8 touch targets `>= 44x44px` kể cả tiêu đề dài ICIIT 2027, modal focus trap, blocked-storage theme navigation, ClientRouter two-way swap, system preference override).
- Kiểm tra tĩnh `dist/index.html` & `dist/projects/auditbert-vn/index.html`: JSON-LD `Person` hợp lệ, không còn chuỗi placeholder, không xuất hiện `Accepted` / Paper ID / link bản thảo, không rò rỉ URL của 2 repo private.
- **Lưu ý dữ liệu Lighthouse gần nhất (`TASK-005`)**: `/` trung vị `98 / 100 / 100 / 100`, `/projects/auditbert-vn` trung vị `95 / 100 / 100 / 100` (ảnh `og-preview.png` không tải lúc mở trang nên không tăng payload Lighthouse).

## 3. Re-verify độc lập `TASK-005` (Codex) — PASS
- Báo cáo nghiệm thu tại `.ai-office/04_reviews/REVIEW-002.md` và tổng kết tại `.ai-office/05_output/FINAL_REPORT.md`.
- Log và JSON độc lập tại `.ai-office/05_output/task005-reverify-playwright.log` và `.ai-office/05_output/task005-reverify-playwright.json`.

## 4. Lưu ý dữ liệu đang mở (người dùng cập nhật trước khi deploy)
- `public/cv.pdf` hiện là bản placeholder tối thiểu — cần người dùng chép đè bằng CV PDF thật.
- `CareerMate` và `ContainerLoadingDataReport` đang hiển thị `Private repo` (`isRepoPublic: false`); `AuditBERT-VN` và `recon-demo` dùng link GitHub công khai đã xác minh.
- Xác nhận và cập nhật `site: 'https://pmphuc.dev'` trong `astro.config.mjs` nếu sử dụng domain khác khi xuất bản.
