# HANDOFF.md — Bảng điều phối & Bàn giao hiện tại

- **Cập nhật lần cuối**: `2026-12-29`
- **Workspace**: `D:\Web_CV\personal-portfolio`
- **Trạng thái tổng thể**: `READY_FOR_REVIEW` — TASK-008 (Hero sông sunset + 2 cây tiền cảnh, đẩy cây khi hover giữa, click fly-in vào phần giới thiệu mới) đã hoàn thành, chờ Codex re-verify.
- **Active Task**: `TASK-008`
- **Đơn vị nhận bàn giao**: Codex re-verify TASK-008 (và TASK-007 nếu chưa review). Các phát hiện cleanup khi rời trang và spotlight dưới reduced motion của `REVIEW-TASK-006` đã được xử lý trong Hero/About mới.

## Kết quả review độc lập

- Astro check 0 lỗi, 0 cảnh báo, 1 hint deprecated. Build thành công 5 trang.
- Playwright 33/33 PASS trên production.
- Lighthouse Mobile median Performance 69/70 cho trang chủ/AuditBERT, dưới 95. LCP 1481/912 ms, CLS 0.000327/0.000366, TBT 3809/2783 ms, transfer 175899/117984 B.
- Render-blocking score trang chi tiết bằng 1 cả 3 lượt.
- Hero và Showcase còn giữ listener cũ khi rời trang chủ. Spotlight vẫn cập nhật mask với reduced motion.
- Xem `.ai-office/04_reviews/REVIEW-TASK-006.md` và `.ai-office/05_output/FINAL_REPORT.md`. Log, JSON và Lighthouse ở `.ai-office/05_output/`.
- Bước tiếp theo xử lý cleanup và reduced motion, kiểm tra TBT/CLS và đo lại Lighthouse. Giữ nguyên UI trong lượt review này.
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
- **`TASK-008` (Hero sông `anhbong.png` + 2 cây `anhcay.webp`, intro mới, `2026-12-29`)**:
  - **Tài nguyên ảnh mới (`public/images/`, giữ nguyên `anhbong.png`, `anhcay.webp`)**: `hero-river-bg.webp` (1920x1080, 159.5 KB) + `hero-river-bg-1280.webp` (1280x720, 72.8 KB) đã inpaint watermark; `hero-river-shimmer.webp` (960x540 RGBA, 56.2 KB) glint mặt nước; `hero-tree-left.webp` (1000x1080, 137.4 KB) + `hero-tree-left-720.webp` (667x720, 81.5 KB) và `hero-tree-right.webp` (1000x1080, 152.1 KB) + `hero-tree-right-720.webp` (667x720, 95.5 KB). Script: `C:\Users\Phuc\AppData\Local\Temp\opencode\task008\process_hero_v2.py`.
  - **Hero (`src/components/Hero.astro`, `src/styles/global.css`)**: thay cảnh `canh.jpg` cũ bằng `anhbong.png` (nền + 2 lớp shimmer `mix-blend-mode: screen` trôi nhẹ trên sông, tạm dừng khi khuất viewport/fly-in) và 2 cây RGBA tách từ `anhcay.webp` ở lớp tiền cảnh z-30; title `WELCOME TO MY PORTFOLIO` bọc trong link `#intro` (`data-hero-enter`) + hint “Click to step inside” (ẩn ở portrait/landscape thấp); `.hero-bottom-fade` thu còn 17–19% để lộ sông. Hover gần tâm viewport đẩy 2 cây vào trong nhẹ nhàng (`push = smoothstep(1 - hypot(nx, ny*1.15)/0.58)`, `maxPush = clamp(width*0.04, 16, 56)px`, lerp trong RAF duy nhất, về 0 khi rời chuột/touch/reduced motion); cây neo `-8vw` (`-7vw` portrait) để không lộ mép cắt. Click vùng Hero / title link / scroll cue → `data-hero-flying="true"`: nền zoom 2.15, cây trượt ra ngoài `∓62vw` + scale 1.4, title phóng + mờ dần (760ms) rồi sau 900ms nhảy instant tới `#intro` + `history.pushState('#intro')` + focus `#intro-heading`; reduced motion nhảy thẳng không hiệu ứng; cleanup đầy đủ khi `astro:before-swap`.
  - **Phần giới thiệu mới (`src/components/IntroStory.astro`, `#intro`, `portfolioData.profile.introStage`)**: full-bleed nối liền fade đáy Hero (nền trên khớp `#EDF7FA`/`#09090B`, afterglow warm có mask + topo drift), nội dung tự sáng tạo “Hello, I'm Minh Phúc.” + 2 đoạn giới thiệu + 3 thẻ fact (Curious by default / Calm under pressure / Off the clock) + 4 chip + CTA `More about me` (`#about`) & `Let's talk` (`#contact`); reveal bằng `IntersectionObserver` chỉ khi motion cho phép, reduced motion hiển thị ngay.
  - **Điều chỉnh kèm theo**: `Navbar.astro` map hash `#intro` → `About` và gộp tỉ lệ IntersectionObserver theo element rồi lấy max theo `data-nav-section` (vì `#intro` + `#about` cùng map `about`); `BaseLayout.astro` preload ảnh hero sang `hero-river-bg` + `imagesrcset`; `index.astro` render `Hero → IntroStory → AboutStack`; `portfolio.ts` thêm `introStage` (giữ nguyên 4 dự án, ICIIT 2027 `Under Review`, không Accepted/Paper ID); `tests/portfolio.spec.ts` nâng lên 41 test. Kèm tinh chỉnh theo yêu cầu trước đó: Hero title nhỏ hơn, About 3 cột căn trái + chữ đậm hơn (`font-weight: 500`).
- **`TASK-007` (v2.1 — thay Hero & About, `2026-12-29`)**:
  - **Hero panoramic parallax (`src/components/Hero.astro`, ảnh mới `public/images/hero-sunset-bg*.webp`, `hero-skyline-fg*.webp`)**: thay Hero Spotlight cũ bằng Hero full-viewport 3 lớp từ `canh.jpg` (nền WebP tối ưu + preload/`fetchpriority="high"`, tiêu đề điện ảnh `WELCOME TO MY PORTFOLIO` / `MINH PHÚC · AI · SECURITY · BACKEND`, skyline RGBA tách riêng bằng luminance), parallax scroll + pointer bằng 1 vòng RAF, `IntersectionObserver` tạm dừng parallax/Ken Burns khi khuất viewport, fade đáy về nền About, nút `Scroll to explore`; cleanup khi `astro:before-swap` và tôn trọng reduced motion.
  - **About stage frameless 3 cột (`src/components/AboutStack.astro`, `avatar-phuc-cutout.webp`, `avatar-alter-cutout.webp`)**: bỏ khung bo góc/badge nổi; nền Topographic/Aqua-Teal full-bleed có ambient drift; cutout trong suốt đã căn chỉnh pixel (IoU 0.985), mask fade chân `78% → 100%`, spotlight `radial-gradient` lerp rAF khi hover + toggle `Cyber-AI view` (touch/keyboard, hoạt động cả khi reduced motion); cột trái greeting + headline + CV, cột phải mô tả + 3 pill thông số + `View Projects →`.
  - **Điều chỉnh kèm theo**: `Navbar.astro` chuyển fixed full-width (pill + mascot + drawer `inert` giữ nguyên), `index.astro` tách Hero/About full-bleed khỏi container `max-w-5xl`, `projects/[slug].astro` bù padding-top, `BaseLayout.astro` preload ảnh hero chỉ ở trang chủ, `FolderCards.astro` đổi id trùng `about` → `explore`, `portfolio.ts` thêm `aboutStage` (giữ nguyên 4 dự án, ICIIT 2027 `Under Review`, không Accepted/Paper ID), `global.css` bổ sung CSS/keyframes/reduced-motion; cập nhật `tests/portfolio.spec.ts` lên 38 test.

## 2. Kết quả kiểm chứng sau `TASK-008` (`D:\Web_CV\personal-portfolio`)
- **Tài nguyên ảnh mới** (`public/images/`): `hero-river-bg.webp` 1920x1080 (159,540 B) + `hero-river-bg-1280.webp` 1280x720 (72,778 B); `hero-river-shimmer.webp` 960x540 RGBA (56,204 B); `hero-tree-left.webp` 1000x1080 (137,358 B) + `hero-tree-left-720.webp` 667x720 (81,476 B); `hero-tree-right.webp` 1000x1080 (152,058 B) + `hero-tree-right-720.webp` 667x720 (95,456 B). Giữ nguyên file gốc `anhbong.png`, `anhcay.webp` và ảnh hero cũ không còn tham chiếu (`hero-sunset-bg*`, `hero-skyline-fg*`).
- **Hero (`#home`)**: nền sông `hero-river-bg` + 2 lớp shimmer `screen` + 2 cây RGBA z-30; title link `#intro`; hover giữa đẩy 2 cây vào trong (`maxPush = clamp(width*0.04, 16, 56)px`), rời chuột về 0; click → `data-hero-flying="true"` (760ms) → nhảy instant tới `#intro` + `history.pushState('#intro')` + focus heading (900ms timer); reduced motion: không đẩy cây, không parallax/shimmer animation, nhảy thẳng không fly-in; cleanup khi `astro:before-swap`.
- **Intro (`#intro`)**: nối liền màu fade đáy Hero, heading `Hello, I'm Minh Phúc.`, 2 đoạn giới thiệu, 3 fact card, 4 chip, CTA `#about` / `#contact`, reveal IO chỉ khi motion cho phép; nav `About` active cho cả `#intro` và `#about` (hash `#intro` cũng map về `about`).
- **Kiểm chứng**:
  - `npx astro check`: **0 errors, 0 warnings, 1 hint** (`ts(6387)` deprecated ở `ContactFooter.astro`, có sẵn từ trước).
  - `npm run build`: **Pass** — 5 trang, đúng 4 file `.woff2`, 0 file CSS rời trong `dist/_astro/`.
  - `npm run test:e2e`: **41/41 PASS** (2 test hero TASK-007 cập nhật cho asset mới + shimmer/tree push/parallax; 3 test mới: intro content/CTAs/nav mapping, click fly-in với motion qua cả click nền, title link và scroll cue, reduced motion nhảy thẳng; toàn bộ test overflow/touch targets/theme/drawer/About/FolderCards giữ nguyên và pass).
  - Kiểm tra trực quan ảnh chụp: desktop 1440x900 & 1280x800, 1024x768, tablet 768x1024, mobile 375x812 & 320x640, landscape thấp 667x375, Light/Dark (Hero, hover giữa, mid-fly, intro, seam Hero→Intro): không lỗi console/pageerror, không tràn ngang.
- **Xem nhanh cục bộ**:
  ```powershell
  cd D:\Web_CV\personal-portfolio
  npm run build
  npm run preview -- --host 127.0.0.1 --port 4321
  ```
  Mở `http://127.0.0.1:4321/`: di chuột gần giữa Hero để thấy 2 cây đẩy vào, click bất kỳ đâu trên Hero (hoặc tiêu đề / `Scroll to explore`) để bay vào `#intro`; thử Light/Dark và bật reduced motion trong DevTools để kiểm tra nhảy thẳng.
- **Bàn giao Codex**: chạy lại `npx astro check`, `npm run build`, `npm run test:e2e`; đo lại Lighthouse Mobile (ảnh nền hero mới nặng hơn ~72 KB so với bản cũ, có thêm 2 lớp shimmer lazy + 2 ảnh cây RGBA) và ghi biên bản `.ai-office/04_reviews/REVIEW-TASK-008.md`.

## 3. Kết quả kiểm chứng sau `TASK-007` (v2.1 — `D:\Web_CV\personal-portfolio`)
- **Tài nguyên ảnh mới** (`public/images/`, giữ nguyên file gốc): `hero-sunset-bg.webp` (1920x1440, 87.6 KB) + `hero-sunset-bg-1280.webp` (1280x960, 44.4 KB); `hero-skyline-fg.webp` (1920x1440 RGBA, 59.3 KB) + `hero-skyline-fg-1280.webp` (1280x960 RGBA, 29.2 KB); `avatar-phuc-cutout.webp` (485x1100, 43.1 KB); `avatar-alter-cutout.webp` (485x1100, 44.5 KB). Script tái tạo: `C:\Users\Phuc\AppData\Local\Temp\opencode\task007\process_assets.py`.
- **Hero (`#home`)**: full-viewport `min-h-[100svh]`, 3 lớp (nền WebP + title + skyline RGBA), vignette trên cho navbar, fade đáy `#09090B` (Dark) / `#EDF7FA` (Light), `Scroll to explore` (`#about`, `>= 44px`), parallax scroll/pointer + Ken Burns (chỉ khi `prefers-reduced-motion: no-preference`), tắt hoàn toàn + reset transform khi reduced motion.
- **About (`#about`)**: nền topo drift Dark `#09090B` / Light Aqua-Teal `#EDF7FA → #498C96` nhạt, heading `About Me` canh giữa, 3 cột `1fr · 250px · 1fr` desktop / xếp dọc mobile, cutout frameless mask fade chân, spotlight chỉ phủ silhouette cutout, toggle `Cyber-AI view` (`data-testid="cyber-scan-toggle"`, `aria-pressed`), stats `ICIIT 2027 · Under Review`, `AuditBERT-VN · 3,203 samples`, `CEHv13 · 11 Recon Modules`.
- **Kiểm chứng**:
  - `npx astro check`: **0 errors, 0 warnings, 1 hint** (`ts(6387)` deprecated ở `ContactFooter.astro`, có sẵn từ trước).
  - `npm run build`: **Pass** — 5 trang, đúng 4 file `.woff2`, 0 file CSS rời trong `dist/_astro/`.
  - `npm run test:e2e`: **38/38 PASS** (16 overflow `320/375/768/1440` × Light/Dark × `/` & `/projects/auditbert-vn`; 8 touch targets; theme/drawer/swap/blocked-storage/system; 6 test TASK-007 mới: Hero layers/preload/fixed navbar/reduced motion, parallax pointer+scroll, About 3 cột + cutout + stats/CTA + ICIIT 2027, mobile stack + toggle, spotlight hover + rebind sau 2 chiều ClientRouter, pointer spotlight tắt khi reduced motion).
  - Kiểm tra trực quan ảnh chụp desktop 1440x900 + mobile 375/320 ở Light/Dark (Hero, About, hover spotlight, Cyber toggle, `/projects/auditbert-vn`): không lỗi console/pageerror, không tràn ngang, không lộ mảng vuông khi spotlight.
- **Xem nhanh cục bộ**:
  ```powershell
  cd D:\Web_CV\personal-portfolio
  npm run build
  npm run preview -- --host 127.0.0.1 --port 4321
  ```
  Mở `http://127.0.0.1:4321/` (thử Light/Dark, cuộn Hero, hover nhân vật ở About, bấm `Cyber-AI view`) và `http://127.0.0.1:4321/projects/auditbert-vn`.
- **Bàn giao Codex**: chạy lại `npx astro check`, `npm run build`, `npm run test:e2e`; đo thêm Lighthouse Mobile (LCP ảnh hero, CLS, TBT) và ghi biên bản `.ai-office/04_reviews/REVIEW-TASK-007.md`.

## 4. Kết quả kiểm chứng sau `TASK-006` (`D:\Web_CV\personal-portfolio`)
- `npx astro check`: **`0 errors, 0 warnings, 1 hint`** (`ts(6387)` deprecated trên nhánh fallback `execCommand` ở `ContactFooter.astro`).
- `npm run build`: **Pass** (`5 page(s) built in 1.97s`, đúng `4` file font `.woff2` và `0` file CSS rời trong `dist/_astro/`).
- `npm run test:e2e`: **`33 passed` — 33/33 PASS 100%** (16/16 overflow `320/375/768/1440` × Light/Dark × `/` & `/projects/auditbert-vn` với `htmlOverflowX/bodyOverflowX = visible`, 8/8 touch targets `>= 44x44px` cả khi đóng và mở drawer, modal focus trap, blocked-storage theme, ClientRouter two-way swap, system preference override, và 3 bài test tương tác `TASK-006`).
- Kiểm tra tĩnh 5 file HTML trong `dist/`: JSON-LD `Person` hợp lệ, không xuất hiện `Accepted` / Paper ID / link bản thảo, không rò rỉ URL của 2 repo private (`CareerMate`, `ContainerLoadingDataReport`).
- Kiểm tra nhanh Lighthouse Mobile cục bộ: `Accessibility = 100`, `Best Practices = 100`, `SEO = 100`, `CLS = 0`, `Non-composited animations = 0` *(lưu ý: môi trường sandbox AppContainer của Antigravity chặn GPU phần cứng nên `benchmarkIndex ~ 946` dùng SwiftShader CPU; đề nghị **Codex** đo lại median 3–5 lần trên Chrome headless có GPU bình thường `benchmarkIndex ~ 2500` như ở `TASK-005`)*.

## 5. Việc bàn giao cho Codex (Re-verify `TASK-006` — lưu trữ)
1. Chạy độc lập tại `D:\Web_CV\personal-portfolio`:
   - `npx astro check`
   - `npm run build`
   - `npm run test:e2e` (xác nhận `33/33` pass, lưu log/JSON vào `.ai-office/05_output/`).
2. Chạy **Lighthouse Mobile** trên bản production (`npm run preview`) từ 3–5 lần lấy trung vị (median) cho `/` và `/projects/auditbert-vn`, lưu JSON vào `.ai-office/05_output/lighthouse-task006/`.
3. Xuất biên bản nghiệm thu `.ai-office/04_reviews/REVIEW-003.md` và cập nhật trạng thái `TASK-006.md` / `HANDOFF.md`.

## 6. Lưu ý dữ liệu đang mở cho người dùng trước khi deploy
- `public/cv.pdf` hiện là bản placeholder tối thiểu — cần chép đè bằng CV PDF thật.
- Kiểm tra `site` trong `astro.config.mjs` (hiện đang có hậu tố `/#projects`: `https://personal-portfolio-nine-sigma-12.vercel.app/#projects` — nên để origin gốc `https://personal-portfolio-nine-sigma-12.vercel.app` khi chốt domain chính thức).

