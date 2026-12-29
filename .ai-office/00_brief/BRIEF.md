# BRIEF.md — Hồ sơ yêu cầu dự án

## 1. Thông tin tổng quan
- **Tên dự án**: Website Portfolio Cá Nhân — **Phạm Minh Phúc** (`PmPhuc-06`)
- **Khuôn đích đến (Blueprint)**: `web-code`
- **Thư mục dự án**: `D:\Web_CV\personal-portfolio`
- **Ngôn ngữ giao diện**: Tiếng Anh chuẩn tuyển dụng quốc tế cho Hero/CTA/cấu trúc chính (dễ cập nhật hoặc mở rộng song ngữ trong `src/data/portfolio.ts`).
- **GitHub chính**: `https://github.com/PmPhuc-06`

## 2. Hero & CTA đã chốt
- **Preset đang kích hoạt (`systems` — mở rộng cả Backend & Security)**:
  - Headline: `"From research question to working systems."`
  - Subheadline: `"I'm Phúc — Applied NLP, secure backends, and tools you can run."`
- **Preset dự phòng (`mlNlp` — thuần ML/NLP, đổi bằng 1 biến trong `src/data/portfolio.ts`)**:
  - Headline: `"From research question to working model."`
  - Subheadline: `"I'm Phúc — Machine learning and NLP, with code you can run."`
- **CTA chính**: `View projects` (`#projects`)
- **CTA phụ**: `Download CV` (`/cv.pdf`, file mẫu dễ thay thế sau), kèm nút **Copy Email** tại Footer.

## 3. Mục tiêu cuối cùng (Definition of Done)
Sản phẩm hoàn tất khi đạt đủ các tiêu chí sau:
- [ ] **Tech Stack mới nhất**: Astro bản ổn định mới nhất (`astro@latest`, hiện tại `^7.5.4`) + Tailwind CSS v4 qua `@tailwindcss/vite` + TypeScript strict (`typescript@^6.0.3`, `@astrojs/check`).
- [ ] **Sitemap & Routes chuẩn chốt**:
  - Trang chủ `/`: `Navbar` → `Hero` → `FeaturedProjects` (ngay sau Hero) → `AboutAndStack` (tối đa 3–4 câu + stack theo nhóm, **không** dùng thanh phần trăm kỹ năng) → `Experience & Research` (1 cột tối giản) → `ContactFooter` (copy email nhanh + `Download CV` + social links).
  - Route chi tiết `/projects/[slug]` cho từng dự án theo mạch: **Bài toán → Cách làm → Kết quả đo được → Link repo/demo**.
  - **Chưa tạo** mục Publications / Writing cho đến khi có nội dung thật.
- [ ] **Anti-FOUC & Theme mượt**:
  - `<script is:inline>` trong `<head>`, bọc `localStorage` bằng `try/catch`, fallback theo `prefers-color-scheme`.
  - Khai báo CSS `color-scheme: light dark` và đồng bộ `<meta name="theme-color">` (`#FAFAFA` / `#09090B`).
  - Lắng nghe `astro:after-swap` (và `astro:before-swap`) khi bật Astro `ClientRouter` (View Transitions) để chuyển sang `/projects/[slug]` không bị nháy sáng.
- [ ] **Tương phản Dark Mode (WCAG AA >= 4.5:1)**:
  - Nền Dark `#09090B`, Card `#121215` có viền mảnh `border-white/10` (Light card `#FFFFFF` có viền `border-zinc-200`).
  - Chữ phụ: `#52525B` (Light) / `#A1A1AA` (Dark).
  - Nút accent `#60A5FA` ở Dark Mode **bắt buộc dùng chữ tối `#09090B`** (tuyệt đối không dùng chữ trắng trên `#60A5FA`).
- [ ] **Mobile & A11y chuẩn**:
  - Menu mobile dùng `dvh` thay vì `vh`, khóa cuộn nền khi mở, tự đóng khi bấm anchor link hoặc nhấn `Esc`, quản lý focus chuẩn.
  - Mọi section có `id` gắn `scroll-mt-20` để không bị sticky Navbar che tiêu đề.
  - **Không dùng `overflow-x: hidden`** trên `html`/`body` để che lỗi tràn ngang; xử lý đúng bằng `min-w-0`, `clamp()`, `break-words`.
- [ ] **Dữ liệu tách biệt**: Toàn bộ thông tin cá nhân và 4 dự án (`AuditBERT-VN`, `recon-demo`, `CareerMate`, `ContainerLoadingDataReport`) nằm tại `src/data/portfolio.ts`.
- [ ] **Kiểm thử tự động & Hiệu năng (Codex)**:
  - Playwright đo `boundingBox() >= 44x44px` cho mọi phần tử bấm được (link, button, toggle) trên mobile.
  - Playwright kiểm tra `document.documentElement.scrollWidth <= document.documentElement.clientWidth` ở đủ **4 viewport `320px`, `375px`, `768px`, `1440px`** trên cả Light và Dark mode.
  - Lighthouse chạy trên bản production (`npm run build && npm run preview`), lấy **trung vị 3–5 lần chạy**, mục tiêu **`>= 95` cả 4 hạng mục** (Performance, Accessibility, Best Practices, SEO).
  - `npx astro check` và `npm run build` pass sạch không lỗi.

## 4. Đối tượng người xem
- **Nhà tuyển dụng (HR / Tech Lead)**: Nắm nhanh câu định vị, dự án nổi bật và tải CV ngay trong màn hình đầu tiên.
- **Khách hàng freelance / Đối tác kỹ thuật**: Đánh giá được chiều sâu NLP, Backend/Security, độ chỉn chu UI và khả năng chạy thực tế.
- **Cộng đồng / Đồng nghiệp nghiên cứu**: Xem chi tiết bài toán, phương pháp, số liệu đo được và link GitHub từng dự án.

## 5. Phong cách thẩm mỹ
- **Minimalist Modern** — lấy cảm hứng từ Linear, Vercel, Lee Robinson và Rauno Freiberg.
- Ít màu nhưng sắc độ sâu, tương phản sắc nét, khoảng trắng có chủ đích, typography sắc gọn (`Inter Variable` + `JetBrains Mono Variable`).

## 6. Hiện trạng tài nguyên & GitHub đã xác minh
- Thời điểm cập nhật: `2026-12-29`
- Thư mục dự án: `D:\Web_CV\personal-portfolio` (trong `D:\Web_CV`).
- GitHub công khai của `PmPhuc-06` (`Pham Minh Phuc`):
  - `https://github.com/PmPhuc-06/Auditbert` (Python — repo công khai)
  - `https://github.com/PmPhuc-06/recon-demo` (Python — `"CEHv13 Module 02 Reconnaissance & Footprinting Demo (recon-demo)"`, repo công khai)
  - `CareerMate` và `ContainerLoadingDataReport`: đặt URL chuẩn dưới namespace `https://github.com/PmPhuc-06/...` kèm cờ `isRepoPublic` để dễ bật/tắt hoặc cập nhật khi publish.
- File `/cv.pdf` hiện là bản placeholder tối thiểu tại `public/cv.pdf` để người dùng thay bằng CV thật sau.
