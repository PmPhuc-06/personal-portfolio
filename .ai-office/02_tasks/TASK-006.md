# TASK-006 — Visual & Interactive Redesign (Aqua/Teal Pastel & Cyber-AI Spotlight)

- **Trạng thái**: `NEEDS_FIX`
- **Phòng đảm nhận**: **Antigravity** thực thi UI/tương tác + **Codex** re-verify & đo Lighthouse Mobile median
- **Phụ thuộc**: `TASK-003`, `TASK-005`
- **Ưu tiên**: P1

## 1. Phạm vi & Quyết định thiết kế (`2026-12-29`)
- **Bảng màu chủ đạo (Người dùng chốt theo bảng màu Aqua/Teal đính kèm)**:
  - **Light Mode**: Nền `#EDF7FA` kết hợp Pastel Ambient Mesh Gradient (`#CBEFF0`, `#A2E0D7`, `#DDD6FE`, giới hạn vùng rasterize `760px` ở đầu trang để tối ưu GPU/CPU), thẻ kính mờ `.glass-card`, chữ chính `#0F172A` (`16.4:1`), chữ phụ `#475569` (`6.96:1` trên `#EDF7FA`, `7.58:1` trên `#FFFFFF`), nút CTA chính `#1B6B78` (hover `#14545F`) với chữ trắng `#FFFFFF` (`6.14:1`, đạt chuẩn WCAG AA `>= 4.5:1`).
  - **Dark Mode**: Nền `#09090B` phủ vân đường đồng mức địa hình SVG mảnh (`--topo-pattern`, `#76C2BD` opacity `6%`) kèm quầng ambient cyan-teal dịu; card `#121215` viền `border-white/10`; mọi nút dùng nền accent `#76C2BD` (hover `#A2E0D7`) dùng chữ tối `#09090B` (`9.68:1`, đạt chuẩn WCAG AAA).
- **5 Điểm chạm tương tác (CSS hiện đại + Vanilla JS nhẹ, không cài Three.js/GSAP)**:
  1. **Floating Pill Navbar + Linh vật AI (`src/components/Navbar.astro`)**: Thanh viên thuốc nổi căn giữa (`Home`, `About`, `Portfolio`, `Contact` + `ThemeToggle`), pill nền active trượt bằng `transform: translate3d(...) scaleX(...)` theo `IntersectionObserver`/click kèm linh vật Cyber-Ghost SVG nhấp nháy mắt ngồi trên mép tab active; giữ nguyên 100% cơ chế mobile drawer `100dvh` + di chuyển nút `[data-testid="mobile-menu-toggle"]` + `inert` focus trap của `TASK-005`.
  2. **Hero Section + Spotlight Alter-Ego Reveal (`src/components/Hero.astro`)**: Cột trái súc tích (`AI · Security · Backend`, headline `Research. Secure. Ship.`, 1 câu phụ đề, 2 CTA `View Projects` + `Download CV`); cột phải xếp chồng khít pixel `avatar-phuc` (lớp ngày, `fetchpriority="high"`) và `avatar-alter` (lớp đêm Cyber-AI) kèm biến thể WebP đồng bộ tỷ lệ `2:3` (`480x720` ~23–27 KB & `800x1200` ~46–51 KB), hiệu ứng rọi chuột `requestAnimationFrame` (`--mx`, `--my`, `--r` + `mask-image`), nhãn HUD `CYBER_AI // ACTIVE`, nút `Cyber Scan` (`>= 44x44px`, `aria-pressed`) cho cảm ứng/bàn phím, và 3 floating badges (tự chuyển thành hàng pill bên dưới ảnh ở `<= 640px`).
  3. **Interactive 3D Folder Cards (`src/components/FolderCards.astro`)**: 3 thư mục 3D (`04 Projects`, `01 Research`, `03 Core Stacks`) mở nghiêng nắp + xòe quạt 3 mini-card bằng GPU `transform` khi hover/focus; click tự động kích hoạt đúng tab và cuộn xuống Showcase.
  4. **Portfolio & Research Tabbed Showcase (`src/components/PortfolioShowcase.astro`, `src/components/ProjectCard.astro`, `src/components/ProjectBanner.astro`)**: Thanh 3 tab viên thuốc (`Projects` | `Research` | `Journey & Stack`) chuẩn ARIA (`role="tablist"`, `role="tab"`, `aria-selected`, điều hướng phím mũi tên `ArrowLeft`/`ArrowRight`/`Home`/`End`), pill trượt bằng `translate3d`. Tab `Projects` hiển thị 4 card với banner đồ họa SVG riêng + 1 câu tóm tắt ngắn + tối đa 3 pill công nghệ + `Details →` + `GitHub ↗` / `Private repo`. Tab `Research` hiển thị bài **ICIIT 2027** (`Under Review · ICIIT 2027`, nhấn đậm **Minh Phuc Pham**, không `Accepted`, không Paper ID, không link bản thảo). Tab `Journey & Stack` bố cục 2 cột trên nền đường đồng mức với 3 câu giới thiệu + mốc chính & 3 nhóm pill kỹ năng (không thanh phần trăm).
  5. **Contact & Trang chi tiết `/projects/[slug]` (`src/components/ContactFooter.astro`, `src/pages/projects/[slug].astro`)**: Đồng bộ thẻ kính mờ + vân đường đồng mức, giữ nguyên `Copy Email` (`data-testid="copy-email-button"`, `Copied!` + `finally` cleanup + fallback) và thêm header banner SVG đồng bộ cho cả 4 trang `/projects/[slug]`.

## 2. Kết quả kiểm chứng (`D:\Web_CV\personal-portfolio`)
- [x] `npx astro check`: `0 errors, 0 warnings, 1 hint` (`ts(6387)` deprecated fallback `execCommand` ở `ContactFooter.astro`).
- [x] `npm run build`: `5 page(s) built`, `4` file font `.woff2`, `0` file CSS rời trong `dist/_astro/`.
- [x] `npm run test:e2e`: **`33 passed` — 33/33 PASS 100%** (30 bài kiểm thử nền tảng từ `TASK-005` + 3 bài kiểm thử tương tác mới cho `TASK-006`).
- [ ] Codex chạy re-verify độc lập + đo Lighthouse Mobile median (3–5 lần) sau redesign.

## Re-verify độc lập
33/33 E2E đạt. Lighthouse median Performance 69/70 và cleanup cần xử lý. Xem .ai-office/04_reviews/REVIEW-TASK-006.md.

