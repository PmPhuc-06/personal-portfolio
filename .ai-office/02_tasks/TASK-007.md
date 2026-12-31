# TASK-007 — Panoramic Parallax Opening Hero (`canh.jpg`) & Frameless 3-Column About Stage (v2.1)

- **Trạng thái**: `DONE` (chờ Codex re-verify)
- **Phòng đảm nhận**: **Phòng Thực thi chính** (UI + xử lý ảnh) + **Phòng Dev phụ / Kiểm thử** (Playwright, re-verify)
- **Phụ thuộc**: `TASK-006` (UI v2), `TASK-005` (nền tảng E2E/a11y)
- **Ưu tiên**: P1

## 1. Kế hoạch thực hiện (chốt trước khi sửa code)

### 1.1 Xử lý tài nguyên ảnh (`public/images/`)
- [x] **`canh.jpg` → `hero-sunset-bg.webp` (+ biến thể `hero-sunset-bg-1280.webp`)**:
  - Resize LANCZOS từ `2560x1920` về `1920x1440` (giữ nét desktop 1920px) và `1280x960` (mobile), xuất WebP chất lượng cân bằng LCP.
  - Kiểm tra dung lượng thực tế, mục tiêu ~150–260 KB cho bản 1920px.
- [x] **Tách lớp tiền cảnh `hero-skyline-fg.webp`** (Python + Pillow/NumPy có sẵn sau khi cài):
  - Tính luminance, dựng alpha mask vùng đáy (~22–26% cuối ảnh) theo ngưỡng tối (`L < ~55` đặc, `L > ~105` trong suốt), smoothstep + Gaussian feather mềm.
  - Bleed màu tối ra vùng trong suốt để tránh viền sáng khi WebP lossy; xuất RGBA WebP cùng khung `1920x1440` (và bản 1280x960 nếu nhẹ) để khớp `object-cover` với ảnh nền ở mọi viewport.
- [x] **Cutout chân dung (`avatar-phuc-cutout.webp`, `avatar-alter-cutout.webp`)**:
  - Chưa có bản transparent trong `D:\Web_CV` → cài `rembg[cpu]` + `onnxruntime`, dùng model `u2net_human_seg` tách nền cả 2 ảnh.
  - Căn chỉnh `avatar-alter` về cùng hệ tọa độ với `avatar-phuc` (cùng khung, cùng vị trí mặt/vai) bằng affine alignment trên vùng mặt/thân (OpenCV/ECC hoặc correlation), kiểm chứng bằng overlay IoU + ảnh preview.
  - Crop về cùng bounding box (padding đều), xuất WebP RGBA (~1100px cao) nhẹ cho LCP/CLS, giữ nguyên file gốc.

### 1.2 `Hero.astro` — Panoramic Parallax mở đầu (`#home`)
- [x] Section full-bleed `w-full min-h-[100svh] overflow-hidden`, không bo góc/viền.
- [x] **Lớp 1**: ảnh nền `hero-sunset-bg.webp` (`object-cover object-bottom`), `fetchpriority="high"`, Ken Burns siêu chậm + parallax cuộn/chuột bằng `transform: translate3d/scale` (GPU), vignette tối nhẹ phía trên cho Floating Pill Navbar.
- [x] **Lớp 2**: tiêu đề điện ảnh `WELCOME TO MY PORTFOLIO` + dòng phụ `MINH PHÚC · AI · SECURITY · BACKEND`, `text-shadow` tương phản, nằm giữa trời, trượt lên nhanh hơn khi cuộn để trồi khỏi dải mái nhà.
- [x] **Lớp 3**: `hero-skyline-fg.webp` (RGBA) phủ cùng khung, scale nền lớn hơn fg một chút (origin bottom) để silhouette fg luôn che silhouette trong ảnh nền, parallax tốc độ khác; gradient chuyển sắc đáy sang `#09090B` (Dark) / `#EDF7FA` (Light).
- [x] Chỉ báo cuộn `Scroll to explore` (link `#about`, touch target >= 44px) sát đáy.
- [x] JS: `IntersectionObserver` + `requestAnimationFrame`, một RAF duy nhất, lerp mượt, cleanup triệt để khi `astro:before-swap`/rời trang, tôn trọng `prefers-reduced-motion` (tắt parallax/Ken Burns).

### 1.3 `AboutStack.astro` → About Stage 3 cột frameless (`#about`)
- [x] Background full-bleed `w-full`: Dark Topographic (`#09090B` + topo + glow) / Light Aqua-Teal (`#EDF7FA` → teal nhạt + topo mờ), lớp topo `ambient drift` bằng `transform` (tắt khi reduced motion), quầng sáng mềm sau lưng nhân vật.
- [x] Tiêu đề `About Me` canh giữa; 3 cột desktop (`1fr · portrait · 1fr`), xếp dọc cân đối mobile.
- [x] **Cột trái**: `Hi, I'm Minh Phúc`, tiêu đề lớn `Research. Secure. Ship.`, CTA `Download CV (PDF)`.
- [x] **Giữa**: stage chân dung frameless (không khung/viền/shadow/badge nổi), chân ảnh sát mép dưới + `mask-image: linear-gradient(to bottom, black 78%, transparent 100%)`; 2 lớp cutout `avatar-phuc-cutout.webp` (trên) + `avatar-alter-cutout.webp` (dưới).
- [x] **Phải**: đoạn mô tả (`applied NLP models, secure Python backends, reproducible tools`), danh sách/pill thông số (`ICIIT 2027 · Under Review`, `AuditBERT-VN · 3,203 samples`, `CEHv13 · 11 Recon Modules`) không đè ảnh, nút `View Projects →`.
- [x] **Spotlight Real ↔ Cyber-AI**: `mask-image: radial-gradient(...)` với lerp `requestAnimationFrame` khi di chuột; nút toggle nhỏ gọn dưới chân ảnh (`aria-pressed`, `>= 44x44px`) cho touch/keyboard; tắt pointer spotlight khi reduced motion; chỉ phủ trên silhouette cutout nên không lộ mảng vuông.
- [x] Gỡ `id="about"` trùng ở `FolderCards.astro` (đổi thành `#explore`).

### 1.4 Navbar, Layout & Hiệu năng
- [x] `Navbar.astro`: chuyển header sang `fixed top-0 inset-x-0 z-50` (wrapper `pointer-events-none`, pill `pointer-events-auto`), giữ nguyên Floating Pill, Cyber-Ghost SVG, drawer `100dvh` + `inert`, active theo scroll `#home/#about/#projects/#contact`.
- [x] `index.astro`: bỏ wrapper `max-w-5xl` quanh Hero/About để 2 section full-bleed; giữ container cho FolderCards/Showcase/Contact.
- [x] `projects/[slug].astro`: bù padding-top do Navbar fixed.
- [x] `BaseLayout.astro`: prop preload ảnh hero (`<link rel="preload" as="image" imagesrcset ... fetchpriority="high">`) chỉ ở trang chủ.
- [x] `portfolio.ts`: bổ sung dữ liệu cho About stage (giữ nguyên 4 dự án, ICIIT 2027 `Under Review`, không Accepted/Paper ID).

### 1.5 Kiểm thử & Nghiệm thu
- [x] Cập nhật/bổ sung `tests/portfolio.spec.ts`: giữ 16 overflow + touch targets + theme/drawer/swap; cập nhật test Hero/About cho cấu trúc v2.1 (Hero panoramic `#home`, About 3 cột, cutout, spotlight/toggle, không badge nổi, fixed navbar, reduced motion, preload ảnh).
- [x] Chạy `npx astro check` → 0 lỗi.
- [x] Chạy `npm run build` → pass, đúng 4 file `.woff2`, 0 file CSS rời.
- [x] Chạy `npm run test:e2e` → 100% PASS.
- [x] Cập nhật `.ai-office/03_handoff/HANDOFF.md` + đánh dấu `DONE` trong file này.

## 2. Ghi chú thực thi & kiểm chứng

- **Tài nguyên ảnh mới** (giữ nguyên file gốc `canh.jpg`, `avatar-phuc.jpg`, `avatar-alter.webp`):
  - `public/images/hero-sunset-bg.webp` (1920x1440, 87,642 B, q84) + `hero-sunset-bg-1280.webp` (1280x960, 44,350 B, q82).
  - `public/images/hero-skyline-fg.webp` (1920x1440 RGBA, 59,336 B) + `hero-skyline-fg-1280.webp` (1280x960 RGBA, 29,236 B): tách bằng luminance smoothstep vùng đáy ~26%, feather Gaussian, bleed màu tối, cùng khung ảnh với nền để khớp `object-cover object-bottom`.
  - `public/images/avatar-phuc-cutout.webp` (485x1100, 43,106 B) + `avatar-alter-cutout.webp` (485x1100, 44,488 B): `rembg u2net_human_seg`, căn chỉnh ECC edge-map affine (silhouette IoU 0.985), cùng crop box, đã kiểm tra preview trên nền sáng/tối.
  - Script tái tạo: `C:\Users\Phuc\AppData\Local\Temp\opencode\task007\process_assets.py` (`python ... all|hero|cutout`).
- **Hero**: 3 lớp (bg + fg + title), scale fg 1.08 > bg 1.03 origin bottom để fg luôn che silhouette nền; 1 vòng RAF duy nhất cho scroll/pointer, `IntersectionObserver` tạm dừng parallax + Ken Burns khi Hero ra khỏi viewport, cleanup đầy đủ ở `astro:before-swap`, reset transform khi `prefers-reduced-motion: reduce`.
- **About**: 3 cột `1fr · 250px · 1fr` desktop / xếp dọc mobile, cutout frameless có `mask-image: linear-gradient(to bottom, #000 78%, transparent 100%)`; spotlight `radial-gradient` lerp qua RAF chỉ trên lớp ngày nên không lộ mảng vuông, tắt hoàn toàn khi reduced motion; toggle `Cyber-AI view` (`aria-pressed`, `>= 44x44px`) hoạt động cả khi reduced motion.
- **Kiểm chứng**:
  - `npx astro check`: **0 errors, 0 warnings, 1 hint** (`ts(6387)` deprecated ở `ContactFooter.astro`, có sẵn từ trước).
  - `npm run build`: **Pass** — 5 trang, đúng 4 file `.woff2`, 0 file CSS rời trong `dist/_astro/`.
  - `npm run test:e2e`: **38/38 PASS** (bổ sung 6 test TASK-007: Hero layers/preload/fixed navbar/reduced motion, parallax pointer+scroll, About 3 cột + cutout + stats/CTA + ICIIT 2027, mobile stack + toggle, spotlight hover + rebind sau 2 chiều ClientRouter, pointer spotlight tắt khi reduced motion).
