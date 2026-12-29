# HANDOFF.md — Bảng điều phối & Bàn giao hiện tại

- **Cập nhật lần cuối**: `2026-12-29`
- **Nguồn dự án chính thức (Workspace)**: `D:\Web_CV\personal-portfolio` (trong `D:\Web_CV`; không đọc/ghi bản scratch cũ trên ổ `C:`)
- **Trạng thái tổng thể**: `READY_FOR_REVIEW` — Hoàn tất thực thi `TASK-006` (Visual & Interactive Redesign); chờ **Codex** chạy re-verify độc lập + đo Lighthouse Mobile median.
- **Active Task hiện tại**: `TASK-006` — Review chéo & đo Lighthouse Mobile sau redesign (`.ai-office/02_tasks/TASK-006.md`).
- **Đơn vị nhận bàn giao kế tiếp**: **Codex (Phòng Dev phụ / Kiểm thử)**.

## 1. Lịch sử hoàn thành
- **`TASK-001` → `TASK-005` & `TASK-003`**: Khởi tạo Astro `^7.5.4` + Tailwind CSS `^4.3.5` + TypeScript `^6.0.3`; hoàn thiện anti-FOUC + `window.__theme` blocked-storage fallback, mobile modal drawer `100dvh` + `inert` focus trap, tối ưu 4 subset font (`latin` + `vietnamese`) & `inlineStylesheets: 'always'`, đồng bộ dữ liệu thật GitHub (`AuditBERT-VN`, `recon-demo`, `Private repo` cho `CareerMate` & `ContainerLoadingDataReport`), bài nghiên cứu ICIIT 2027, SEO/OG/JSON-LD `Person`. Nghiệm thu độc lập bởi Codex tại `.ai-office/04_reviews/REVIEW-002.md`.
- **`TASK-006` (Antigravity thực thi tại `D:\Web_CV\personal-portfolio` — `2026-12-29`)**:
  - **Hệ màu Aqua/Teal Pastel & Dark Topographic (`src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/ThemeToggle.astro`)**: Áp dụng dải màu người dùng chọn (`#edf7fa`, `#cbeff0`, `#a2e0d7`, `#76c2bd`, `#498c96`) cho Light Mode (`--bg-primary: #EDF7FA`, Pastel Ambient Mesh Gradient đầu trang, `.glass-card`, chữ `#0F172A` / `#475569`, nút CTA `#1B6B78` chữ `#FFFFFF` đạt tương phản `6.14:1` WCAG AA) và Dark Mode (`#09090B` phủ vân đường đồng mức SVG mảnh `--topo-pattern`, card `#121215` viền `border-white/10`, nút accent `#76C2BD` bắt buộc chữ tối `#09090B` đạt `9.68:1` WCAG AAA).
  - **Floating Pill Navbar + Linh vật AI (`src/components/Navbar.astro`)**: Thanh menu viên thuốc nổi căn giữa với 4 mục (`Home`, `About`, `Portfolio`, `Contact`) + `ThemeToggle` (`data-testid="theme-toggle"`), nền pill active và linh vật Cyber-Ghost SVG trượt mượt bằng GPU `transform` theo `IntersectionObserver` / click; bảo toàn nguyên vẹn cơ chế drawer `100dvh` + di chuyển nút `[data-testid="mobile-menu-toggle"]` + `inert` focus trap của `TASK-005`.
  - **Hero Visual-First & Spotlight Alter-Ego Reveal (`src/components/Hero.astro`, `public/images/avatar-*-480.webp`, `public/images/avatar-*-800.webp`)**: Rút gọn văn bản cột trái (`AI · Security · Backend`, headline `Research. Secure. Ship.`, 1 câu phụ đề, 2 CTA `View Projects` + `Download CV`). Cột phải xếp chồng khít pixel `avatar-phuc.jpg` (lớp ngày, `fetchpriority="high"`) và `avatar-alter.webp` (lớp đêm Cyber-AI) kèm bộ ảnh WebP tối ưu đồng nhất khung `2:3` (`23–51 KB`, giữ nguyên 2 file ảnh gốc), rọi chuột `requestAnimationFrame` (`--mx`, `--my`, `--r` + `mask-image`), nhãn HUD `CYBER_AI // ACTIVE`, nút `Cyber Scan` (`data-testid="cyber-scan-toggle"`, `>= 44x44px`, `aria-pressed`) và 3 floating badges (tự thu thành hàng pill dưới ảnh ở `<= 640px`).
  - **Interactive 3D Folder Cards (`src/components/FolderCards.astro`)**: 3 thẻ thư mục 3D (`04 Projects`, `01 Research`, `03 Core Stacks`) mở nghiêng 3D + xòe quạt 3 thẻ preview bên trong khi hover/focus; click tự cuộn tới Showcase và bật đúng tab.
  - **Portfolio & Research Tabbed Showcase (`src/components/PortfolioShowcase.astro`, `src/components/ProjectCard.astro`, `src/components/ProjectBanner.astro`, `src/data/portfolio.ts`)**: Giảm >50% chữ trên trang chủ qua 3 tab viên thuốc chuẩn ARIA (`Projects` | `Research` | `Journey & Stack`, hỗ trợ phím `ArrowLeft`/`ArrowRight`/`Home`/`End` và deep-link hash `#research`, `#journey`). Tab `Projects` có 4 banner SVG minh họa riêng + 1 câu tóm tắt + tối đa 3 pill công nghệ + `Details →` + `GitHub ↗` / `Private repo`. Tab `Research` giữ chuẩn bài **ICIIT 2027** (`Under Review · ICIIT 2027`, nhấn đậm `<strong>Minh Phuc Pham</strong>`, không `Accepted`, không Paper ID, không link bản thảo). Tab `Journey & Stack` hiển thị 2 cột gọn trên nền đường đồng mức với 3 nhóm pill kỹ năng (không thanh phần trăm).
  - **Contact & `/projects/[slug]` (`src/components/ContactFooter.astro`, `src/pages/index.astro`, `src/pages/projects/[slug].astro`)**: Đồng bộ thẻ kính mờ + vân đường đồng mức + banner SVG đầu trang chi tiết; giữ nguyên logic `Copy Email` (`data-testid="copy-email-button"`, `Copied!`, dọn `textarea` trong `finally`).
  - **Mở rộng kiểm thử E2E (`tests/portfolio.spec.ts`)**: Giữ nguyên toàn bộ 30 bài kiểm thử nền tảng của `TASK-005` và bổ sung 3 bài kiểm thử E2E mới cho Floating Pill Navbar + AI mascot, Hero Spotlight + `Cyber Scan` qua 2 chiều `ClientRouter`, và 3D Folder Cards + ARIA Tabs + quy chuẩn ICIIT 2027 ở `320px`.

## 2. Kết quả kiểm chứng sau `TASK-006` (`D:\Web_CV\personal-portfolio`)
- `npx astro check`: **`0 errors, 0 warnings, 1 hint`** (`ts(6387)` deprecated trên nhánh fallback `execCommand` ở `ContactFooter.astro`).
- `npm run build`: **Pass** (`5 page(s) built in 1.97s`, đúng `4` file font `.woff2` và `0` file CSS rời trong `dist/_astro/`).
- `npm run test:e2e`: **`33 passed` — 33/33 PASS 100%** (16/16 overflow `320/375/768/1440` × Light/Dark × `/` & `/projects/auditbert-vn` với `htmlOverflowX/bodyOverflowX = visible`, 8/8 touch targets `>= 44x44px` cả khi đóng và mở drawer, modal focus trap, blocked-storage theme, ClientRouter two-way swap, system preference override, và 3 bài test tương tác `TASK-006`).
- Kiểm tra tĩnh 5 file HTML trong `dist/`: JSON-LD `Person` hợp lệ, không xuất hiện `Accepted` / Paper ID / link bản thảo, không rò rỉ URL của 2 repo private (`CareerMate`, `ContainerLoadingDataReport`).
- Kiểm tra nhanh Lighthouse Mobile cục bộ: `Accessibility = 100`, `Best Practices = 100`, `SEO = 100`, `CLS = 0`, `Non-composited animations = 0` *(lưu ý: môi trường sandbox AppContainer của Antigravity chặn GPU phần cứng nên `benchmarkIndex ~ 946` dùng SwiftShader CPU; đề nghị **Codex** đo lại median 3–5 lần trên Chrome headless có GPU bình thường `benchmarkIndex ~ 2500` như ở `TASK-005`)*.

## 3. Việc bàn giao cho Codex (Re-verify `TASK-006`)
1. Chạy độc lập tại `D:\Web_CV\personal-portfolio`:
   - `npx astro check`
   - `npm run build`
   - `npm run test:e2e` (xác nhận `33/33` pass, lưu log/JSON vào `.ai-office/05_output/`).
2. Chạy **Lighthouse Mobile** trên bản production (`npm run preview`) từ 3–5 lần lấy trung vị (median) cho `/` và `/projects/auditbert-vn`, lưu JSON vào `.ai-office/05_output/lighthouse-task006/`.
3. Xuất biên bản nghiệm thu `.ai-office/04_reviews/REVIEW-003.md` và cập nhật trạng thái `TASK-006.md` / `HANDOFF.md`.

## 4. Lưu ý dữ liệu đang mở cho người dùng trước khi deploy
- `public/cv.pdf` hiện là bản placeholder tối thiểu — cần chép đè bằng CV PDF thật.
- Kiểm tra `site` trong `astro.config.mjs` (hiện đang có hậu tố `/#projects`: `https://personal-portfolio-nine-sigma-12.vercel.app/#projects` — nên để origin gốc `https://personal-portfolio-nine-sigma-12.vercel.app` khi chốt domain chính thức).
