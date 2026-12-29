# CLAUDE.md — Hướng dẫn cho Antigravity (model Claude)

Mọi quy tắc chung, tiêu chuẩn kỹ thuật và quy trình bàn giao của dự án được định nghĩa tại [AGENTS.md](./AGENTS.md). **Đọc `AGENTS.md` trước khi thực hiện bất kỳ thao tác nào.**

## Tài liệu trọng tâm trong `.ai-office/`
- Brief & mục tiêu: `.ai-office/00_brief/BRIEF.md`
- Sitemap, Design System & Tech Stack: `.ai-office/01_architecture/PLAN.md`
- Bàn giao hiện tại: `.ai-office/03_handoff/HANDOFF.md`
- Danh sách task: `.ai-office/02_tasks/`
- Biên bản review của Codex: `.ai-office/04_reviews/`

## Trọng tâm dành riêng cho model Claude (Phòng Thực thi chính)
1. **Chất lượng UI/UX tối giản hiện đại**: Tập trung vào nhịp điệu khoảng trắng (vertical rhythm), phân cấp typography rõ ràng, viền mảnh tinh tế (`1px`), độ sâu nền hợp lý giữa Light mode và Dark mode (tránh dùng đen tuyệt đối `#000` hoặc xám chói thiếu chiều sâu).
2. **Micro-interactions mượt mà**: Chuyển màu Light/Dark êm (`transition-colors duration-200`), trạng thái hover/focus tinh tế trên card và nút, phản hồi copy email rõ ràng.
3. **Mã nguồn sạch & dễ kiểm thử**: Astro 5 + Tailwind CSS + TypeScript strict. Gắn `data-testid` hợp lý hoặc `aria-label` chuẩn ngữ nghĩa để **Codex** dễ viết và chạy kiểm thử Playwright ở `TASK-004`.
4. **Hiệu quả tool & context**: Khi cần tra cứu cú pháp mới nhất của Astro 5 hoặc Tailwind CSS, ưu tiên tra docs chính thức (ví dụ MCP `context7`) thay vì đoán API cũ.
