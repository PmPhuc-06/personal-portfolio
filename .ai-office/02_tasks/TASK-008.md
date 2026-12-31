# TASK-008 — River Sunset Hero (`anhbong.png` + `anhcay.webp`) với chuyển động sông, đẩy cây khi hover giữa & fly-in tới phần giới thiệu bản thân

- **Trạng thái**: `DONE` (chờ Codex re-verify)
- **Phòng đảm nhận**: **Phòng Thực thi chính** (UI + xử lý ảnh) + **Phòng Dev phụ / Kiểm thử** (Playwright, re-verify)
- **Phụ thuộc**: `TASK-007` (Hero panoramic + About stage), `TASK-006` (Floating Pill Navbar, Folder Cards)
- **Ưu tiên**: P1
- **Yêu cầu người dùng (nguyên văn)**: “3. đưa ảnh bóng vào thay thế ảnh trên web ảnh nằm ở D:\Web_CV\personal-portfolio\public\images tên là "anhcay" và phần sông thì tạo chuyển động nhẹ như nhàng. Phần 2 cái cây thì bạn tạo hiệu ứng đẩy từ ngoài vào trong nhẹ nhàng nếu trỏ chuột vào giữa và khi nhấp vào thì bay vào thẳng giới thiệu tên tôi là tạo thêm 1 phần giới thiệu sơ về tôi(bạn tự tạo ngẫu nhiên) .”

## 1. Kế hoạch thực hiện (chốt trước khi sửa code)

### 1.1 Xử lý tài nguyên ảnh (`public/images/`, giữ nguyên file gốc `anhbong.png`, `anhcay.webp`)
- [x] **`anhbong.png` (2688x1512) → `hero-river-bg.webp` (1920x1080) + `hero-river-bg-1280.webp` (1280x720)**: xoá watermark ngôi sao góc dưới-phải bằng mask + `cv2.inpaint`, resize LANCZOS, xuất WebP nhẹ cho LCP.
- [x] **`hero-river-shimmer.webp` (960x540 RGBA)**: trích glint sáng trên mặt nước (high-pass luminance trong water mask có bờ nghiêng `y ≈ 0.633 + 0.021x`), blend `screen` để tạo chuyển động lấp lánh nhẹ nhàng.
- [x] **`hero-tree-left.webp` / `hero-tree-right.webp` (+ bản `-720.webp`)**: tách 2 cây từ `anhcay.webp` bằng luminance keying trong đa giác cho phép (tán + thân + cành rủ trên mặt nước), xoá watermark trên thân phải, bleed màu tối vào vùng trong suốt tránh viền sáng; crop `1000x1080` mỗi bên (bản 720p `667x720`).
- [x] Kiểm tra preview composite trên nền mới (desktop 1440x900, 1920x1080, tablet 768x1024, mobile 375x812) trước khi đưa vào code.

### 1.2 `Hero.astro` — River scene + 2 cây tiền cảnh
- [x] **Lớp 1 (`.hero-bg`)**: `<picture>` nền `hero-river-bg` (`fetchpriority="high"`, Ken Burns + parallax) + 2 lớp `hero-shimmer-a/b` (`mix-blend-mode: screen`, `object-cover object-bottom`, trôi ngang + nhấp nháy chậm) — tạm dừng khi Hero khuất viewport hoặc đang fly-in.
- [x] **Lớp 2 (title)**: giữ tiêu đề `WELCOME TO MY PORTFOLIO` + subtitle, bọc trong link `#intro` (`data-hero-enter`) + hint “Click to step inside”, z-20 dưới tán cây.
- [x] **Lớp 3 (`.hero-trees`)**: 2 `<picture>` RGBA `hero-tree-left/right`, `height:100%`, `aspect-ratio:1000/1080`, neo trái/phải, z-30; portrait (`max-aspect-ratio: 1/1`) thu còn `height:50%`, `left/right:-7vw`; landscape thấp (`max-height: 560px`) `height:68%`.
- [x] **Đẩy cây khi trỏ chuột vào giữa**: tính `nx, ny` chuẩn hoá theo tâm viewport, `distance = hypot(nx, ny*1.15)`, `push = smoothstep(1 - distance/0.58)`; lerp trong RAF duy nhất; cây trái `translateX(+push*maxPush)` + scale nhẹ, cây phải `translateX(-push*maxPush)`; `maxPush = clamp(width*0.04, 16, 56)`; rời chuột/touch/reduced motion → về 0.
- [x] **Click để bay vào giới thiệu**: click vùng Hero (trừ link/button khác) hoặc link tiêu đề / scroll cue → `data-hero-flying="true"` (CSS `!important`: nền zoom ~2.15, cây trái/phải trượt ra ngoài `∓62vw` + scale 1.4, title phóng nhẹ + mờ dần, fade/cue mờ), sau ~900ms nhảy `scrollTo(top #intro, instant)` + `history.pushState('#intro')` + focus `#intro-heading`, reset trạng thái; reduced motion → nhảy thẳng không hiệu ứng; cleanup timer/RAF/listener khi `astro:before-swap`.
- [x] Giảm `.hero-bottom-fade` còn ~17–19% để lộ mặt sông; scroll cue trỏ `#intro`.

### 1.3 Phần giới thiệu sơ về bản thân (`IntroStory.astro`, `#intro`)
- [x] Section full-bleed `id="intro"`, `data-nav-section="about"`, nền trên khớp fade đáy Hero (`#EDF7FA` Light / `#09090B` Dark), warm afterglow masked (không lệch màu ở đường nối) + topo drift + teal glow.
- [x] Nội dung tự sáng tạo: eyebrow “Nice to meet you”, heading `Hello, I'm Minh Phúc.` (gradient highlight), 2 đoạn giới thiệu ngắn (curious builder from Vietnam, NLP/Python backend/security, đời thường: sunset walks, sketching, side projects), 3 thẻ fact (“Curious by default”, “Calm under pressure”, “Off the clock”), 4 chip nhanh, CTA `More about me` → `#about`, `Let's talk` → `#contact`.
- [x] Dữ liệu đặt trong `portfolioData.profile.introStage` (`src/data/portfolio.ts`); reveal bằng `IntersectionObserver` chỉ khi `prefers-reduced-motion: no-preference` (reduced motion hiển thị ngay), cleanup khi swap.

### 1.4 Navbar, Layout & Hiệu năng
- [x] `Navbar.astro`: hash `#intro` map về `About`; gộp tỉ lệ IntersectionObserver theo từng element rồi lấy max theo `data-nav-section` (vì `#intro` và `#about` cùng map `about`).
- [x] `BaseLayout.astro`: preload ảnh hero đổi sang `/images/hero-river-bg.webp` + `imagesrcset` (`-1280.webp 1280w`).
- [x] `index.astro`: render `Hero → IntroStory → AboutStack → …`.

### 1.5 Kiểm thử & Nghiệm thu
- [x] Cập nhật `tests/portfolio.spec.ts`: thay assertion ảnh hero cũ bằng `hero-river-bg` / shimmer / `hero-tree-left/right`, scroll cue `#intro`, preload mới; thêm test cây đẩy khi hover giữa, click fly-in → `data-hero-flying` → URL `#intro` + intro hiển thị + active nav `about`, reduced-motion nhảy thẳng, nội dung intro/cards/CTAs.
- [x] Chạy `npx astro check` → 0 lỗi.
- [x] Chạy `npm run build` → pass, đúng 4 `.woff2`, 0 CSS rời.
- [x] Chạy `npm run test:e2e` → 41/41 PASS.
- [x] Chụp ảnh kiểm tra trực quan desktop/tablet/mobile Light/Dark (Hero, hover giữa, mid-fly, intro, About, landscape thấp) và tinh chỉnh.
- [x] Cập nhật `.ai-office/03_handoff/HANDOFF.md` + đánh dấu `DONE` trong file này.

## 2. Ghi chú thực thi & kiểm chứng

- **Tài nguyên ảnh mới** (`public/images/`, giữ nguyên `anhbong.png` 5.85 MB và `anhcay.webp` 5.76 MB):
  - `hero-river-bg.webp` (1920x1080, 159,540 B) + `hero-river-bg-1280.webp` (1280x720, 72,778 B): đã inpaint watermark ngôi sao góc dưới-phải.
  - `hero-river-shimmer.webp` (960x540 RGBA, 56,204 B): glint mặt nước (water mask bờ nghiêng), phủ 2 lớp `mix-blend-mode: screen`.
  - `hero-tree-left.webp` (1000x1080, 137,358 B) + `hero-tree-left-720.webp` (667x720, 81,476 B); `hero-tree-right.webp` (1000x1080, 152,058 B) + `hero-tree-right-720.webp` (667x720, 95,456 B): tách bằng luminance keying trong đa giác cho phép, đã xoá watermark thân phải, bleed màu tối, feather mép trên; crop mỗi bên 1000px để nhẹ file.
  - Script tái tạo: `C:\Users\Phuc\AppData\Local\Temp\opencode\task008\process_hero_v2.py` (`python ... bg|shimmer|trees|preview`). Ảnh preview: `preview-layout-*.jpg`.
  - Ảnh hero cũ `hero-sunset-bg*.webp`, `hero-skyline-fg*.webp` (từ TASK-007) không còn được tham chiếu trong `src/` nhưng vẫn giữ nguyên trong `public/images/` (không xoá dữ liệu cũ).
- **Hero**: cây neo `left/right: -8vw` (portrait `-7vw`) để khi đẩy tối đa `clamp(width*0.04, 16, 56)px` không lộ mép cắt; portrait `height:50%` + đẩy title lên cao (`padding-bottom: 14rem`) để subtitle nằm trên tán cây; ẩn hint “Click to step inside” ở portrait và landscape thấp (`max-height: 560px`, cây `height:68%`). Fly-in: 760ms CSS transitions + 900ms timer trước khi nhảy `instant` tới `#intro`.
- **Intro**: `data-intro-ready/visible`, `.intro-reveal` chỉ ẩn khi `prefers-reduced-motion: no-preference`; reduced motion hiển thị ngay lập tức. Nền trên `#EDF7FA`/`#09090B` khớp đúng màu cuối của `.hero-bottom-fade`; `.intro-glow` có mask fade ở mép trên nên không lộ đường nối.
- **Kiểm chứng**:
  - `npx astro check`: **0 errors, 0 warnings, 1 hint** (`ts(6387)` deprecated ở `ContactFooter.astro`, có sẵn từ trước).
  - `npm run build`: **Pass** — 5 trang, đúng 4 file `.woff2`, 0 file CSS rời trong `dist/_astro/`.
  - `npm run test:e2e`: **41/41 PASS** (38 test cũ được giữ/cập nhật + 3 test mới: intro content/CTAs/nav mapping, click fly-in với motion + cả 2 trigger title link & scroll cue, reduced motion nhảy thẳng không fly-in/không đẩy cây; 2 test hero cũ được cập nhật cho asset mới, shimmer, tree push và parallax).
  - Kiểm tra trực quan ảnh chụp: desktop 1440x900 & 1280x800, 1024x768, tablet 768x1024, mobile 375x812 & 320x640, landscape thấp 667x375, Light/Dark (Hero, hover giữa, mid-fly, intro, seam Hero→Intro, About): không lỗi console/pageerror, không tràn ngang (`scrollWidth === clientWidth`).
