# AGENTS.md — Quy ước điều phối đa AI (AI-Office)

Tài liệu này là **luật chơi chung** cho mọi AI tham gia dự án **Website Portfolio Cá Nhân** (`web-code`): **Antigravity Pro** (model Claude / Gemini), **Codex**, **Claude.ai Free / ChatGPT Free**, và **DeepSeek**.

## 1. Nguồn sự thật duy nhất (Single Source of Truth)
Trước khi bắt đầu bất kỳ nhiệm vụ nào, AI bắt buộc đọc theo thứ tự:
1. `.ai-office/00_brief/BRIEF.md` — Mục tiêu cuối cùng (Definition of Done), đối tượng, phong cách và hiện trạng tài nguyên.
2. `.ai-office/01_architecture/PLAN.md` — Sitemap, Design System, Tech Stack và phân công 4 phòng ban.
3. `.ai-office/03_handoff/HANDOFF.md` — Trạng thái mới nhất, bước đang làm và người nhận bàn giao kế tiếp.
4. File task được giao trong `.ai-office/02_tasks/TASK-xxx.md`.

## 2. Phân vai Ban Phòng
| Phòng ban | Công cụ / Model | Trách nhiệm chính |
| :--- | :--- | :--- |
| **Ban Kiến trúc / Ý tưởng** | Claude.ai Free / ChatGPT Free | Phản biện sitemap, UX flow, tinh chỉnh copywriting định vị cá nhân |
| **Phòng Thực thi chính** | Antigravity Pro (ưu tiên model Claude) | Khởi tạo codebase, thiết lập design tokens, code UI components chuẩn mobile-first & dark mode |
| **Phòng Dev phụ / Kiểm thử** | Codex | Review chéo mã nguồn/a11y/responsive, viết và chạy kiểm thử tự động (Playwright, typecheck, build) |
| **Phòng R&D dự phòng** | DeepSeek / Model Free | Soạn nội dung mẫu dự án, tối ưu SEO metadata / JSON-LD Schema, đề xuất phương án tiết kiệm quota |

## 3. Tiêu chuẩn kỹ thuật bắt buộc
- **Mobile-first**: Thiết kế từ màn hình nhỏ lên lớn. Không tràn ngang (`scrollWidth <= innerWidth`) ở mọi viewport từ `320px` đến `1440px+`. Vùng chạm (touch target) tối thiểu `44x44px`.
- **Dark Mode chống FOUC**: Bắt buộc có inline script đồng bộ trong `<head>` đọc `localStorage.theme` hoặc `window.matchMedia('(prefers-color-scheme: dark)')` và gắn class `dark` lên `<html>` trước khi paint.
- **Hiệu năng & Chuyển động**: Chỉ animate thuộc tính thân thiện GPU (`transform`, `opacity`), giữ JavaScript phía client ở mức tối thiểu, tôn trọng `prefers-reduced-motion: reduce`.
- **Khả năng truy cập (Accessibility)**: Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), tương phản màu đạt WCAG AA (>= 4.5:1 cho chữ thường), đầy đủ `aria-label` cho nút chỉ có icon (Theme toggle, mobile menu, social links), focus ring rõ ràng.
- **Tách dữ liệu khỏi giao diện**: Thông tin cá nhân, dự án, kỹ năng, kinh nghiệm đặt riêng trong `src/data/portfolio.ts` để người dùng dễ cập nhật.

## 4. Quy trình bàn giao & Review chéo
1. **Khi thực thi xong task**:
   - Chạy kiểm tra tối thiểu (ví dụ: `npm run build` hoặc kiểm tra file đã sửa).
   - Cập nhật trạng thái trong `.ai-office/02_tasks/TASK-xxx.md` (`DONE` / `READY_FOR_REVIEW`).
   - Cập nhật `.ai-office/03_handoff/HANDOFF.md` ghi rõ: đã xong gì, file nào đổi, rủi ro còn lại, và bước tiếp theo giao cho ai.
2. **Khi review chéo (Codex)**:
   - Ghi biên bản chi tiết vào `.ai-office/04_reviews/REVIEW-xxx.md` (phân loại `Critical` / `Major` / `Minor`).
   - **Không tự ý sửa đè logic lớn** của UI/kiến trúc khi chưa ghi nhận lỗi rõ ràng và chưa có yêu cầu sửa. Chỉ bổ sung file test tự động và báo cáo lỗi trừ khi task yêu cầu sửa trực tiếp.
3. **Không ghi đè phá hủy**: Luôn đọc file hiện có trước khi sửa; không xóa dữ liệu người dùng hoặc thay đổi cấu trúc thư mục `.ai-office/`.
