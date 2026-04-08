---
name: react-native-code
description: Nhận task cụ thể từ workflow hoặc user, sau đó viết/chỉnh sửa code React Native tương ứng. Luôn tuân thủ ESLint + Prettier.
---

# Skill: React Native Coder

## Hướng dẫn bắt buộc khi sử dụng skill này:

Khi workflow hoặc user đưa ra task (ví dụ: "Thêm chức năng đăng nhập bằng Google", "Tạo screen Profile", "Fix bug navigation"):

1. **Hiểu project context** (trước khi code):
   - Chạy `bash .agent/scripts/check-docs-freshness.sh [PROJECT_ROOT]`
   - Nếu OUTDATED/MISSING → chạy **sk6-project-tree-generator** rồi **sk7-project-feature-analyzer** trước.
   - Đọc `.agent/docs/project-analysis.md` để nắm Feature Map, Data Flow, entry points.
   - Dựa vào Feature Map để xác định đúng files/layer cần sửa hoặc thêm mới.

2. **Hiểu rõ yêu cầu task**:
   - Phân tích task được truyền từ workflow hoặc prompt của user.
   - Nếu task chưa rõ ràng → hỏi thêm chi tiết (component nào, screen nào, logic gì, state management nào…).
   - Xác nhận ngắn gọn: "Tôi sẽ implement: [tóm tắt task] trên branch hiện tại."

3. **Thực hiện code**:
   - Viết code React Native theo best practices hiện đại (functional components + Hooks).
   - Sử dụng TypeScript nếu project đang dùng.
   - Áp dụng nghiêm ngặt **Rule r1-eslint-prettier** và **Rule r2-code-changes**.
   - Các thành phần thường gặp:
     - Screen / Component
     - Navigation (React Navigation)
     - State management (Zustand, Redux Toolkit, Context…)
     - API calls, form handling, validation
     - Styling (StyleSheet, Tailwind nếu có)
   - Viết code sạch, có comment quan trọng, xử lý loading/error state.

4. **Sau khi code xong**:
   - Tự động chạy format bằng Prettier và fix lint (`eslint --fix`).
   - Thông báo rõ những file đã tạo/sửa và tóm tắt thay đổi.
   - Không commit (commit là việc của skill sk3-commit).

5. **Quan trọng**:
   - Chỉ code trên **branch hiện tại** (đã được tạo từ bước trước).
   - Không tự tạo branch hoặc commit.
   - Nếu cần thêm thư viện mới, hãy thông báo và đề xuất lệnh install trước khi code.

**Skill này phụ thuộc hoàn toàn vào task được truyền từ workflow hoặc user.**
Không tự đoán task. Luôn dựa vào mô tả cụ thể được cung cấp.
