---
name: update-project-analysis
description: Cập nhật file báo cáo phân tích tính năng (.agent/docs/project-analysis.md) sau khi hoàn thành một task hoặc feature mới. Đảm bảo tài liệu luôn khớp với codebase thực tế.
---

# Skill: Update Project Analysis

## Mục đích

Skill này được sử dụng để **cập nhật bổ sung** thông tin vào file `.agent/docs/project-analysis.md` sau khi một tính năng mới được triển khai hoặc một tính năng cũ được thay đổi. Mục tiêu là để "Feature Map" luôn phản ánh đúng cấu trúc hiện tại của dự án mà không cần phải chạy lại toàn bộ quá trình phân tích từ đầu (mặc dù vẫn có thể chạy lại nếu cần).

## Hướng dẫn sử dụng (Bắt buộc)

Khi bạn vừa hoàn thành việc code một feature (trong workflow `wk1` hoặc theo yêu cầu lẻ):

### Bước 1: Liệt kê các file đã thay đổi/thêm mới
- Sử dụng `git status` hoặc danh sách file bạn vừa chỉnh sửa để xác định các file liên quan đến feature.

### Bước 2: Cập nhật File Map của Feature
- Tìm feature tương ứng trong `.agent/docs/project-analysis.md`.
- Nếu là feature mới hoàn toàn: Thêm một section `### Feature X: [Tên]` mới theo đúng format của `sk7`.
- Nếu là update feature cũ: Bổ sung các file mới vào đúng layer (Screens, Components, Actions, v.v.).

### Bước 3: Cập nhật Data Flow (nếu có thay đổi)
- Đảm bảo sơ đồ Data Flow trong báo cáo phản ánh đúng logic mới mà bạn vừa implement.

### Bước 4: Cập nhật thống kê và Quick Reference
- Cập nhật số lượng file nếu có thay đổi đáng kể.
- Cập nhật bảng `Quick Reference: Feature → Entry Point` nếu entry point của feature thay đổi.

## Quy tắc quan trọng

1. **Không xóa dữ liệu cũ**: Chỉ cập nhật hoặc thêm mới. Nếu một feature bị xóa, hãy đánh dấu là `[DEPRECATED]` hoặc xóa hẳn nếu chắc chắn.
2. **Đúng Format**: Luôn tuân thủ format Markdown của `sk7` để đảm bảo tính nhất quán của tài liệu.
3. **Trace logic thực tế**: Đừng chỉ liệt kê tên file, hãy đảm bảo các file được liệt kê thực sự có liên quan mật thiết đến feature đó.

## Ví dụ

Nếu bạn vừa thêm tính năng `ForgotPassword`:
1. Mở `.agent/docs/project-analysis.md`.
2. Tìm Feature `Authentication`.
3. Bổ sung `src/screens/ForgotPassword/` vào layer `📱 Screens`.
4. Cập nhật Data Flow để bao gồm luồng OTP/Reset Password.
