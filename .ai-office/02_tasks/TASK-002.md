# TASK-002 — Code trọn bộ UI `/` và Route `/projects/[slug]` chuẩn Mobile-First

- **Trạng thái**: `DONE`
- **Phòng đảm nhận**: Phòng Thực thi chính (**Antigravity Pro — model Claude**)
- **Phụ thuộc**: `TASK-001` hoàn tất
- **Ưu tiên**: P0

## Kết quả thực thi thực tế (`2026-12-29`)
- **Dữ liệu (`src/data/portfolio.ts`)**:
  - Đã đổi email liên hệ và `mailto:` sang `phucphamk6@gmail.com`.
  - Giữ nguyên preset Hero `systems`.
  - Cập nhật trạng thái metric của `CareerMate` và `ContainerLoadingDataReport` (`isRepoPublic: false`) sang `Private repo` (không tạo link GitHub 404).
- **Components đã xây dựng (`src/components/`)**:
  - `Navbar.astro`: Sticky header (`backdrop-blur`), anchor links, `ThemeToggle`, menu mobile drawer đặt ngoài `<header>` dùng `h-[calc(100dvh-4rem)]` (**không dùng `vh`**), khóa cuộn nền (`body.style.overflow = 'hidden'`), đóng khi bấm anchor link / `Escape` / resize `>= 768px` / `ClientRouter` swap, focus trap + trả focus khi đóng bằng `Escape`.
  - `Hero.astro`: Preset `systems`, status badge, H1 `clamp()`, 2 CTA (`View projects` → `#projects`, `Download CV` → `/cv.pdf`).
  - `ProjectCard.astro` & `ProjectsSection.astro`: Đặt **ngay sau Hero**, lưới 2 cột desktop / 1 cột mobile, tối đa **3 tag công nghệ** mỗi thẻ, toàn thẻ điều hướng sang `/projects/[slug]`, thẻ repo public có nút `GitHub ↗` riêng, thẻ `isRepoPublic: false` hiển thị badge tĩnh `Private repo`.
  - `AboutStack.astro`: 3 câu giới thiệu + tech stack chia 3 nhóm vai trò (không dùng thanh phần trăm).
  - `ExperienceSection.astro`: Danh sách **Experience & Research** 1 cột tối giản (kiểu Lee Robinson).
  - `ContactFooter.astro`: Nút **Copy email** (`data-testid="copy-email-button"`) sao chép `phucphamk6@gmail.com` với phản hồi `Copied!`, fallback `execCommand` + hộp fallback bôi đen nếu trình duyệt chặn clipboard; kèm link `Send email`, `Download CV`, `GitHub ↗`.
- **Pages (`src/pages/`)**:
  - `src/pages/index.astro`: Lắp ghép đủ `Navbar` → `Hero` → `ProjectsSection` → `AboutStack` → `ExperienceSection` → `ContactFooter`.
  - `src/pages/projects/[slug].astro`: `getStaticPaths()` sinh đủ 4 trang tĩnh theo mạch `Back to projects` → Header + stack + metrics → `Problem` → `Approach` → `Measurable Results` → `Repository & Demo` (badge `Private repo` + nút yêu cầu walkthrough qua email khi `isRepoPublic: false`) → `Next project`.

## Tiêu chí nghiệm thu (Acceptance Criteria)
- [x] Trang `/` và cả 4 trang `/projects/[slug]` render đầy đủ từ `src/data/portfolio.ts` (đủ 5 trang tĩnh).
- [x] Đạt tương phản WCAG AA trên Light/Dark mode: card `#121215` trên `#09090B` có `border-white/10`; mọi nút `bg-accent` (`#60A5FA` ở Dark) dùng `text-accent-fg` (`#09090B`).
- [x] Menu mobile dùng `dvh`, khóa cuộn nền, đóng bằng `Esc`/anchor link, quản lý focus và tương thích `ClientRouter` (`astro:before-swap` / `astro:after-swap`).
- [x] Mọi phần tử bấm được đều có `min-h-11 min-w-11` (`>= 44x44px`), gắn `scroll-mt-20` cho các section có `id`, **không** đặt `overflow-x: hidden` trên `html`/`body`.
- [x] `npx astro check` và `npm run build` pass sạch (`5 page(s) built`).
- [x] Chưa cài/chạy Playwright (giữ đúng phạm vi bàn giao cho Codex ở `TASK-004`).
