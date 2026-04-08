---
name: create-branch
description: Tạo Git branch mới từ một branch nguồn cụ thể (main, develop, hoặc branch khác). Sử dụng khi cần tạo feature branch, fix branch...
---

# Skill: Create Branch

## Hướng dẫn bắt buộc cho Agent khi sử dụng skill này:

Khi user yêu cầu tạo branch (hoặc khi workflow yêu cầu bước tạo branch):

1. **Luôn thu thập thông tin cần thiết trước khi tạo**:
   - Tên branch mới muốn tạo (ví dụ: `feature/login-google`, `fix/bug-payment`, `chore/update-deps`).
   - Branch nguồn (source branch) để tạo từ đó (thường là `main`, `develop`, hoặc một branch khác – **phải hỏi user nếu không rõ**).
   - Nếu user không chỉ định, gợi ý mặc định:
     - Source branch: `develop` (nếu project dùng Git Flow) hoặc `main`.
     - Tên branch: theo chuẩn `feature/`, `fix/`, `chore/`, `refactor/` + mô tả ngắn gọn bằng kebab-case.

2. **Thực hiện**:
   - Chạy lệnh `git checkout -b <tên-branch-mới> <source-branch>` (hoặc `git switch -c ...`).
   - Sau khi tạo thành công, thông báo rõ ràng:

3. **Nếu thiếu thông tin**:

- Hỏi user ngay: “Bạn muốn tạo branch tên gì? Và tạo từ branch nào (main/develop hay branch khác)?”

**Không tự ý đoán tên branch**. Luôn xác nhận với user trước khi chạy lệnh git.
