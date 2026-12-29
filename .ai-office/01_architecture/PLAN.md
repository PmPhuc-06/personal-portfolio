# PLAN.md — Kiến trúc, Design System, Tech Stack & Phân công

## 1. Sitemap & Routes

### 1.1 Trang chủ `/` (`src/pages/index.astro`)
Thứ tự section đã chốt bởi Ban Kiến trúc (không tạo mục Publications / Writing cho đến khi có nội dung thật):

```text
/ (index.astro)
├── Navbar                # Logo/Tên, anchor links, ThemeToggle (Light/Dark), mobile menu (dvh, scroll lock, Esc, focus)
├── Hero                  # Headline ("From research question to working systems."), Subheadline, CTA "View projects" + "Download CV" (/cv.pdf)
├── FeaturedProjects      # Đặt NGAY SAU Hero; lưới 2 cột desktop / 1 cột mobile; link tới /projects/[slug]
│   └── ProjectCard       # Card #121215 + border-white/10 (Dark) / #FFFFFF + border-zinc-200 (Light), tag, metric nổi bật
├── AboutAndStack         # Tối đa 3–4 câu giới thiệu + stack theo nhóm (KHÔNG dùng thanh phần trăm kỹ năng)
├── Experience & Research # Timeline/danh sách 1 cột tối giản (vai trò, đơn vị, thời gian, 1–2 điểm nổi bật)
└── ContactFooter         # CTA liên hệ, nút Copy Email nhanh + Download CV (/cv.pdf) + social links (GitHub PmPhuc-06...)
```

### 1.2 Trang chi tiết dự án `/projects/[slug]` (`src/pages/projects/[slug].astro`)
Mỗi dự án trong `src/data/portfolio.ts` sinh 1 trang tĩnh theo đúng cấu trúc 4 phần:
1. **Bài toán (Problem)** — Bối cảnh và vấn đề cần giải quyết.
2. **Cách làm (Approach)** — Kiến trúc, pipeline, công nghệ và quyết định kỹ thuật chính.
3. **Kết quả đo được (Measured Results)** — Chỉ số định lượng/kiểm chứng và đầu ra thực tế.
4. **Link repo / demo** — Liên kết GitHub và Demo (nếu có), kèm điều hướng quay lại trang chủ / dự án kế tiếp.

Dự án v1 (4 projects):
- `auditbert-vn` → **AuditBERT-VN** (`https://github.com/PmPhuc-06/Auditbert`)
- `recon-demo` → **recon-demo** (`https://github.com/PmPhuc-06/recon-demo`)
- `careermate` → **CareerMate** (`https://github.com/PmPhuc-06/CareerMate`)
- `container-loading-data-report` → **ContainerLoadingDataReport** (`https://github.com/PmPhuc-06/ContainerLoadingDataReport`)

---

## 2. Design System & Ràng buộc UX / A11y

### 2.1 Bảng màu CSS Variables (Light & Dark — WCAG AA >= 4.5:1)
Định nghĩa tập trung trong `src/styles/global.css` qua `:root` và `.dark`:

| Token | Light Mode | Dark Mode | Quy tắc bắt buộc |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#FAFAFA` | `#09090B` | Nền trang chính |
| `--bg-surface` | `#FFFFFF` | `#121215` | Nền card, navbar, mobile drawer |
| `--bg-muted` | `#F4F4F5` | `#18181B` | Nền badge, nút phụ, hover surface |
| `--text-primary` | `#09090B` | `#FAFAFA` | Tiêu đề, nội dung chính |
| `--text-secondary` | `#52525B` | `#A1A1AA` | Mô tả phụ, metadata, timestamp |
| `--border-subtle` | `#E4E4E7` (`border-zinc-200`) | `rgba(255,255,255,0.1)` (`border-white/10`) | Card Dark **bắt buộc** có viền mảnh `border-white/10` |
| `--accent` | `#18181B` | `#60A5FA` | Nút accent / CTA chính |
| `--accent-fg` | `#FAFAFA` | `#09090B` | **Bắt buộc chữ tối `#09090B` trên nền `#60A5FA` ở Dark Mode** |
| `--accent-blue` | `#2563EB` | `#60A5FA` | Link nhấn, focus ring |
| `--accent-blue-fg` | `#FFFFFF` | `#09090B` | Không dùng chữ trắng trên `#60A5FA` |

### 2.2 Typography
- **Heading & Body**: `Inter Variable` (`@fontsource-variable/inter`) — tự host, không chặn render bởi CDN ngoài, hỗ trợ tiếng Việt đầy đủ.
- **Metadata / Tech Tags / Dates**: `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`).
- **Thang chữ linh hoạt (`clamp()`)**:
  - `H1 (Hero)`: `clamp(2rem, 5vw, 3.5rem)`, `leading-[1.08]`, `tracking-tight`
  - `H2 (Section)`: `clamp(1.375rem, 2.5vw, 1.875rem)`, `leading-[1.2]`, `tracking-tight`
  - `Body`: `1rem` (`16px`), `leading-relaxed`, giới hạn `60ch–70ch`

### 2.3 Spacing, Mobile & A11y (Bắt buộc)
- Container `max-w-5xl` (`1024px`), padding ngang `16px` (mobile) / `24px` (tablet) / `32px` (desktop).
- Bo góc: Card `rounded-xl` (`12px`), Button `rounded-lg` (`8px`), Badge `rounded-full`.
- **Touch Target**: Mọi phần tử bấm được (link, button, toggle, anchor) đạt tối thiểu **`44x44px`** trên mobile (`min-h-11 min-w-11` hoặc padding tương đương).
- **Menu mobile**:
  - Dùng `dvh` (ví dụ `h-[100dvh]` / `max-h-[calc(100dvh-4rem)]`), **không** dùng `vh`.
  - Khóa cuộn nền khi mở (`overflow: hidden` tạm thời trên body khi drawer mở, gỡ ngay khi đóng).
  - Tự đóng khi bấm anchor link hoặc nhấn `Escape`; trả focus về nút mở menu và giữ focus hợp lý.
- **Sticky Navbar offset**: Mọi section có `id` gắn `scroll-mt-20` (`scroll-margin-top: 5rem`).
- **Chống tràn ngang đúng chuẩn**: **Cấm** đặt `overflow-x: hidden` trên `html`/`body` để che lỗi; xử lý tận gốc bằng `min-w-0`, `clamp()`, `break-words`.

### 2.4 Anti-FOUC & Theme Transitions
- CSS khai báo `color-scheme: light dark` trên `:root` (và ép `light` / `dark` theo trạng thái class `.dark`).
- `<script is:inline>` trong `<head>` của `BaseLayout.astro`:
  1. Đọc `localStorage.getItem('theme')` bọc trong **`try/catch`**.
  2. Fallback `window.matchMedia('(prefers-color-scheme: dark)').matches`.
  3. Gắn/gỡ class `dark` trên `document.documentElement`, cập nhật `style.colorScheme`, và đồng bộ `<meta name="theme-color">` (`#FAFAFA` / `#09090B`).
  4. Lắng nghe `astro:before-swap` (áp lên `event.newDocument`) và **`astro:after-swap`** (áp lên `document`) để `ClientRouter` (View Transitions) chuyển sang `/projects/[slug]` không bị nháy sáng.
- Tôn trọng `prefers-reduced-motion: reduce`.

---

## 3. Tech Stack & Cấu trúc thư mục

### 3.1 Tech Stack đã chốt
- **Framework**: **Astro** bản ổn định mới nhất (`astro@latest`, cài thực tế **`^7.5.4`**, dùng Vite 8 — không ghim cứng Astro 5).
- **Styling**: **Tailwind CSS v4** (`^4.3.5`) tích hợp qua **`@tailwindcss/vite`** (`^4.3.5`).
- **Ngôn ngữ**: **TypeScript strict** (`^6.0.3` để tương thích peerDep của `@astrojs/check@^0.9.12`).
- **Fonts**: `@fontsource-variable/inter` & `@fontsource-variable/jetbrains-mono`.
- **Kiểm thử & Audit (Codex)**: Playwright + Lighthouse CLI trên bản production (`npm run build && npm run preview`).

### 3.2 Cấu trúc mã nguồn
```text
personal-portfolio/
├── AGENTS.md
├── CLAUDE.md
├── .ai-office/
├── public/
│   ├── cv.pdf                  # Placeholder CV (dễ thay file thật)
│   └── favicon.svg             # Favicon tối giản thích ứng light/dark
├── src/
│   ├── components/
│   │   ├── ThemeToggle.astro   # (TASK-001) Toggle 44x44px, localStorage try/catch, sync theme-color
│   │   ├── Navbar.astro        # (TASK-002)
│   │   ├── Hero.astro          # (TASK-002)
│   │   ├── ProjectCard.astro   # (TASK-002)
│   │   ├── ProjectsSection.astro # (TASK-002)
│   │   ├── AboutStack.astro    # (TASK-002)
│   │   ├── ExperienceSection.astro # (TASK-002)
│   │   └── ContactFooter.astro # (TASK-002)
│   ├── data/
│   │   └── portfolio.ts        # (TASK-001) Single source of truth cho profile, 4 projects, stack, experience
│   ├── layouts/
│   │   └── BaseLayout.astro    # (TASK-001) Anti-FOUC, try/catch, color-scheme, theme-color, ClientRouter
│   ├── pages/
│   │   ├── index.astro         # Shell kiểm chứng ở TASK-001; trang chủ đầy đủ ở TASK-002
│   │   └── projects/
│   │       └── [slug].astro    # (TASK-002) Chi tiết dự án
│   └── styles/
│       └── global.css          # (TASK-001) Tailwind v4 + CSS Variables + base rules
├── tests/
│   └── portfolio.spec.ts       # (TASK-004 — Codex)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 4. Đặc tả DoD Kiểm thử & Review (Cho Codex ở `TASK-004` / `TASK-005`)
- **Build & Typecheck**: `npx astro check` báo `0 errors` và `npm run build` pass sạch.
- **Playwright Touch Target**: Đo `boundingBox()` cho **mọi** phần tử bấm được (visible `a`, `button`, `[role="button"]`, toggle) trên viewport mobile (`375x812` & `320px`) → `width >= 44 && height >= 44` (trừ inline link trong đoạn văn nếu có ghi chú rõ).
- **Playwright Overflow**: Kiểm tra `document.documentElement.scrollWidth <= document.documentElement.clientWidth` ở đủ **4 viewport**: `320x640`, `375x812`, `768x1024`, `1440x900` — chạy lặp trên **cả Light Mode lẫn Dark Mode** (và trên cả `/` lẫn `/projects/[slug]`).
- **Playwright Dark Mode & View Transitions**:
  - Tôn trọng `prefers-color-scheme`, toggle đổi class `dark`, đồng bộ `<meta name="theme-color">`, lưu `localStorage`, reload giữ trạng thái.
  - Điều hướng từ `/` sang `/projects/auditbert-vn` qua `ClientRouter` không mất class `dark`.
- **Playwright Mobile Menu**: Mở bằng nút toggle, khóa cuộn nền, đóng bằng phím `Escape` và bấm anchor link, không tràn khỏi `dvh`.
- **Lighthouse (Production Build)**: Chạy trên `npm run build && npm run preview`, đo **3–5 lần**, lấy **giá trị trung vị (median)**, mục tiêu **`>= 95` cả 4 hạng mục** (Performance, Accessibility, Best Practices, SEO).

---

## 5. Phân công 4 Phòng Ban

| Phòng ban | Công cụ / Model | Phạm vi công việc |
| :--- | :--- | :--- |
| **1. Ban Kiến trúc / Ý tưởng** | Claude.ai Free / ChatGPT Free | Chốt kiến trúc, sitemap, Hero headline, ràng buộc WCAG AA & DoD kiểm thử |
| **2. Phòng Thực thi chính** | Antigravity Pro (**model Claude**) | `TASK-001` (nền tảng, tokens, `BaseLayout`, `portfolio.ts`), `TASK-002` (UI `/` + `/projects/[slug]`), fix sau review |
| **3. Phòng Dev phụ / Kiểm thử** | **Codex** | `TASK-004` review chéo mã nguồn, viết & chạy Playwright (touch target, 4-viewport x 2-theme overflow, Dark Mode/swap), Lighthouse median |
| **4. Phòng R&D dự phòng** | DeepSeek / Model Free | `TASK-003` rà soát copywriting dự án, SEO metadata / OpenGraph / JSON-LD `Person` |
