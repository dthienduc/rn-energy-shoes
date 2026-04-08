---
name: commit
description: Tạo commit theo Conventional Commits trên branch hiện tại. Đảm bảo code sạch trước khi commit.
---

# Skill: Committer

## Hướng dẫn bắt buộc khi sử dụng skill này:

Khi thực hiện commit:

1. **Xác nhận branch hiện tại** trước khi commit:
   - Chạy `git branch --show-current` để biết đang ở branch nào.
   - Thông báo rõ: "Đang commit lên branch: [tên-branch-hiện-tại]"

2. **Commit message phải theo chuẩn Conventional Commits**:
   - Cấu trúc: `<type>(<scope>): <mô tả ngắn gọn>`
   - Types phổ biến: `feat`, `fix`, `chore`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `perf`...
   - Scope (tùy chọn): tên module (ví dụ: `auth`, `ui`, `navigation`)
   - Body (nếu cần): giải thích chi tiết thay đổi, breaking changes, hoặc ticket reference.

3. **Điều kiện trước khi commit**:
   - Code phải đã pass ESLint + Prettier (áp dụng rule r1-eslint-prettier).
   - Chạy `git diff --name-only` để chỉ commit những file liên quan đến task hiện tại.
   - Không commit file không liên quan hoặc file tạm.

4. **Sau khi commit**:
   - Thông báo commit hash ngắn và message đã tạo.
   - Xác nhận vẫn đang ở đúng branch.

Nếu không rõ branch hoặc task, hãy hỏi user trước khi commit.
