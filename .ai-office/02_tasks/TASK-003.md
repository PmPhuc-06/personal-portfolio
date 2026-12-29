# TASK-003 — Hoàn thiện Nội dung mẫu, SEO Metadata, OpenGraph & JSON-LD Schema

- **Trạng thái**: `DONE`
- **Phòng đảm nhận**: Phòng Thực thi chính (**Antigravity**) phối hợp **Phòng R&D dự phòng (DeepSeek)**
- **Phụ thuộc**: `TASK-002` hoàn tất
- **Ưu tiên**: P1

## Đầu vào
- `src/data/portfolio.ts` và `src/layouts/BaseLayout.astro` từ `TASK-001`..`TASK-002`

## Các bước thực hiện
1. **(DeepSeek / R&D dự phòng)**: Rà soát và đề xuất bản copywriting ngắn gọn, thuyết phục (đúng phong cách tối giản hiện đại) cho tagline Hero, mô tả dự án (tập trung vào kết quả/tác động) và mục giới thiệu.
2. **(Antigravity)**: Hoàn thiện metadata SEO trong `src/layouts/BaseLayout.astro`:
   - `<title>`, `<meta name="description">`, `<link rel="canonical">` (dựa trên cấu hình `site` của Astro).
   - OpenGraph tags (`og:type`, `og:title`, `og:description`, `og:image`, `og:locale`) và Twitter Card tags.
   - `<meta name="theme-color">` động cho cả Light (`#FAFAFA`) và Dark (`#09090B`).
   - Structured Data **JSON-LD** schema `Person` lấy dữ liệu trực tiếp từ `src/data/portfolio.ts`.
3. Tạo `public/favicon.svg` tối giản thích ứng màu theo `prefers-color-scheme`.
4. Kiểm tra và thêm `@astrojs/sitemap` (nếu cấu hình `site` đã sẵn sàng) hoặc ghi chú hướng dẫn thay domain thật trước khi deploy.
5. Tạo ảnh placeholder sắc nét / SVG preview tối giản trong `public/images/` cho các dự án mẫu (đảm bảo không có link ảnh bị lỗi 404).

## Đầu ra dự kiến
- `src/layouts/BaseLayout.astro` (cập nhật SEO, OG, JSON-LD)
- `src/data/portfolio.ts` (nội dung mẫu hoàn chỉnh, dễ thay bằng thông tin thật)
- `public/favicon.svg`
- `public/images/` (ảnh preview mẫu tối ưu dung lượng)

## Tiêu chí nghiệm thu (Acceptance Criteria)
- [x] Không còn thẻ `<title>`/`<meta>` mặc định của Astro hay link ảnh gãy (404).
- [x] JSON-LD `Person` hợp lệ cú pháp JSON và khớp dữ liệu với giao diện.
- [x] Favicon hiển thị rõ trên cả nền sáng và nền tối của trình duyệt.
- [x] `npm run build` pass thành công.

## Kết quả thực thi (`2026-12-29` tại `D:\Web_CV\personal-portfolio`)
- **Đồng bộ GitHub thật (`https://github.com/PmPhuc-06`)**: Cập nhật mô tả, tech stack và kết quả có thật trong `src/data/portfolio.ts` từ README của `PmPhuc-06/Auditbert` (public) và `PmPhuc-06/recon-demo` (public); giữ `isRepoPublic: false` (`Private repo`) cho `CareerMate` và `ContainerLoadingDataReport` (không tạo link 404). Bổ sung ghi nhận backend/stack thực tế cho `CareerMate` từ collaborator repo `TienPhuc03/UTH_CareerMate`.
- **Bổ sung bài nghiên cứu thật (`ICIIT 2027`)**: Render block `Selected Research` 1 cột gọn trong `src/components/ExperienceSection.astro` với tiêu đề đầy đủ, nhấn đậm **Minh Phuc Pham**, badge `Under Review · ICIIT 2027` (không ghi `Accepted`, không Paper ID nội bộ, không link bản thảo), và liên kết chéo hai chiều với case study `AuditBERT-VN` (`src/pages/projects/[slug].astro`).
- **SEO, OpenGraph, Twitter Card & JSON-LD `Person`**: Tạo ảnh raster `public/images/og-preview.png` (`1200x630`, `23,281 bytes`), hoàn thiện `og:*`, `twitter:*`, `canonical`, và JSON-LD `Person` trong `src/layouts/BaseLayout.astro` (giữ nguyên toàn bộ `<script is:inline>` theme logic và preload font của `TASK-005`).
- **Kiểm chứng bắt buộc**:
  - `npx astro check`: `0 errors, 0 warnings, 1 hint` (`ts(6387)` deprecated `legacyDoc.execCommand` ở `ContactFooter.astro`).
  - `npm run build`: `5 page(s) built in 1.36s`, `4` file font và `0` file CSS rời trong `dist/_astro/`.
  - `npm run test:e2e`: **`30 passed (40.2s)` — 30/30 PASS** (16/16 overflow `320/375/768/1440`, 8/8 touch targets `>= 44x44px`, focus trap, blocked-storage theme, ClientRouter two-way swap).
- **Lưu ý trước khi xuất bản**:
  - `public/cv.pdf` hiện vẫn là file placeholder tối thiểu, chờ người dùng chép đè CV PDF thật.
  - `site: 'https://pmphuc.dev'` trong `astro.config.mjs` cần được thay bằng domain production thật khi deploy (kèm cân nhắc thêm `@astrojs/sitemap` nếu cần).
