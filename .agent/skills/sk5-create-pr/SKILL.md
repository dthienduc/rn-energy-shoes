---
name: create-pr
description: Tạo Pull Request từ branch hiện tại sang target branch. Chỉ thực hiện khi review đã done.
---

# Skill: PR Creator

## Hướng dẫn bắt buộc khi sử dụng skill này:

Khi tạo Pull Request:

1. **Điều kiện tiên quyết**:
   - Chỉ tạo PR khi Agent Reviewer đã trả lời rõ ràng "**Review done**" và pipeline/build thành công.
   - Không tự tạo PR nếu chưa có Review done.

2. **Xác nhận thông tin branch**:
   - Head branch (source): branch hiện tại (`git branch --show-current`).
   - Base branch (target): thường là `develop` hoặc `main`.
     - Nếu user chưa chỉ định, **hỏi user** hoặc dùng mặc định `develop`.
   - Thông báo rõ ràng trước khi tạo:

3. **Nội dung PR**:

- Tiêu đề: Theo Conventional Commits (ví dụ: `feat(auth): add google sign-in`)
- Mô tả:
- Tóm tắt những thay đổi đã thực hiện.
- Cách test.
- Ticket/reference nếu có.
- Ảnh chụp màn hình (nếu là UI React Native).

4. **Sau khi tạo PR**:

- Thông báo link PR (nếu Antigravity hỗ trợ hiển thị).
- Gợi ý user kiểm tra và merge.

Không tạo PR nếu chưa được review approve.
