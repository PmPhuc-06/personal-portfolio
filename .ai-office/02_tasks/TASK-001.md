# TASK-001 — Khởi tạo dự án Astro (latest) + Tailwind v4 + Design Tokens + Anti-FOUC + Data

- **Trạng thái**: `DONE`
- **Phòng đảm nhận**: Phòng Thực thi chính (**Antigravity Pro — model Claude**)
- **Ưu tiên**: P0 (Nền tảng bắt buộc)

## Kết quả thực thi thực tế (`2026-12-29`)
- Phiên bản đã cài (kiểm tra từ `npm view`):
  - `astro`: `^7.5.4` (Vite 8)
  - `tailwindcss`: `^4.3.5` + `@tailwindcss/vite`: `^4.3.5`
  - `typescript`: `^6.0.3` + `@astrojs/check`: `^0.9.12` (ghim TS 6.x để tương thích peerDep của `@astrojs/check`)
  - `@fontsource-variable/inter`: `^6.0.1`
  - `@fontsource-variable/jetbrains-mono`: `^6.0.1`
- File đã tạo:
  - `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`
  - `public/favicon.svg` (tự thích ứng light/dark), `public/cv.pdf` (placeholder PDF hợp lệ để link `/cv.pdf` không 404)
  - `src/styles/global.css` (Design Tokens `:root`/`.dark`, `color-scheme: light dark`, `--accent: #60A5FA` / `--accent-fg: #09090B` ở Dark Mode, `scroll-margin-top: 5rem`, không dùng `overflow-x: hidden` trên `html`/`body`, hỗ trợ `prefers-reduced-motion`)
  - `src/layouts/BaseLayout.astro` (anti-FOUC `<script is:inline>`, bọc `localStorage` trong `try/catch`, fallback `prefers-color-scheme`, đồng bộ `<meta name="theme-color">`, `astro:before-swap` & `astro:after-swap`, `<ClientRouter />`)
  - `src/components/ThemeToggle.astro` (nút `min-h-11 min-w-11` >= `44x44px`, `data-testid="theme-toggle"`, `aria-pressed` / `aria-label`, đồng bộ sau View Transitions)
  - `src/data/portfolio.ts` (tác giả **Phạm Minh Phúc**, GitHub `https://github.com/PmPhuc-06`, 2 preset Hero, 3 nhóm kỹ năng, `experience`, và đủ 4 dự án hỗ trợ `/projects/[slug]`: `AuditBERT-VN`, `recon-demo`, `CareerMate`, `ContainerLoadingDataReport`)
  - `src/pages/index.astro` (shell kiểm chứng tối thiểu thuộc phạm vi `TASK-001`, chưa lan sang UI `TASK-002`)

## Tiêu chí nghiệm thu (Acceptance Criteria)
- [x] `npx astro check` báo `0 errors, 0 warnings, 0 hints`.
- [x] `npm run build` hoàn tất sạch (`dist/index.html`, 1.65s).
- [x] Đã thiết lập anti-FOUC + `try/catch` `localStorage` + `color-scheme` + `theme-color` + `astro:after-swap` (`ClientRouter`).
- [x] Đã cấu hình contrast WCAG AA: Dark card `#121215` + `border-white/10`, Light card `#FFFFFF` + `border-zinc-200`, nút accent Dark `#60A5FA` dùng chữ tối `#09090B`.
- [x] `ThemeToggle` đạt kích thước `>= 44x44px` (`min-h-11 min-w-11`) và đầy đủ `aria-*`.
- [x] `AGENTS.md`, `CLAUDE.md`, `.ai-office/` được giữ nguyên và cập nhật đồng bộ.
- [x] Đã cập nhật `.ai-office/03_handoff/HANDOFF.md` bàn giao sang `TASK-002`.
