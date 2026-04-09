---
description: Standard development workflow for new features or bug fixes.
---

# Workflow: Development Flow (wk1)

Workflow thực hiện tuần tự cho React Native project:  
Tạo branch → Code → Commit → Review → Tạo PR

## Quy tắc chung áp dụng toàn workflow:

- Luôn dùng **Rule r1-eslint-prettier** và **Rule r2-code-changes** cho mọi bước liên quan đến code.
- Sử dụng đúng skill tương ứng cho từng bước.

## Các bước thực hiện tuần tự:

1. **Tạo Branch**  
   Sử dụng **Agent Branch Creator** + **Skill sk1-create-branch**.
   - Bắt buộc hỏi user: Tên branch mới + Branch nguồn (thường là develop hoặc main).
   - Sau khi tạo và checkout thành công mới chuyển sang bước 2.

2. **Code**  
   Chuyển sang **Agent Coder** + **Skill sk2-react-native-code**.
   - Agent Coder sẽ tự động kiểm tra freshness docs (`.agent/docs/tree.txt`, `project-analysis.md`).
   - Nếu docs outdated/missing → auto regenerate: sk6 (tree) → sk7 (analysis) trước khi code.
   - Truyền toàn bộ task mô tả của user vào skill này.
   - Agent phải implement chính xác những gì user yêu cầu (ví dụ: thêm screen, component, logic, fix bug…).
   - Sau khi code xong, thông báo những file đã thay đổi và tóm tắt công việc.

3. **Cập nhật Documentation**  
   Chuyển sang **Agent Analyst** + **Skill sk8-update-project-analysis**.
   - Sau khi hoàn thành code ở bước 2, agent phải cập nhật ngay file `.agent/docs/project-analysis.md`.
   - Đảm bảo các file mới và logic mới được phản ánh đúng trong Feature Map.
   - Luôn chạy **Skill sk6-project-tree-generator** trước nếu có thêm/xóa file để cập nhật `tree.txt`.

4. **Commit**  
   Chuyển sang **Agent Committer** + **Skill sk3-commit**.
   - Xác nhận đang ở đúng branch hiện tại.
   - Commit theo Conventional Commits.
   - Đảm bảo bao gồm cả các thay đổi trong docs (`tree.txt`, `project-analysis.md`) vào commit.
   - Đảm bảo code đã sạch lint + format trước khi commit.

5. **Review**  
   Chuyển sang **Agent Reviewer** + **Skill sk4-review**.
   - Kiểm tra lint, format, chất lượng code và pipeline/build thành công.
   - Chỉ khi tất cả OK → trả lời rõ ràng: "**Review done** - Code sạch, pipeline thành công, sẵn sàng tạo PR".

6. **Tạo PR**  
   Chỉ thực hiện khi đã có "**Review done**", chuyển sang **Agent PR Creator** + **Skill sk5-create-pr**.
   - Xác nhận Head branch (branch hiện tại) và Base branch (target, thường là develop hoặc main).

## Cách sử dụng workflow (rất quan trọng):

Gõ lệnh sau trong Antigravity:

/wk1-development-flow [Mô tả task chi tiết]

**Ví dụ tốt:**
`/wk1-development-flow Thêm chức năng đăng nhập bằng Google OAuth. Bao gồm screen Login, button Google Sign-In, xử lý token và lưu vào secure storage.`

**Ví dụ chi tiết hơn:**
`/wk1-development-flow Tạo branch từ develop tên feature/google-auth. 
Thêm screen Login với Google Sign-In button, sử dụng @react-native-google-signin/google-signin, lưu token bằng react-native-keychain.`

Khi chạy, agent sẽ:

- Hỏi tên branch + source nếu chưa có
- Truyền đúng task vào skill code để implement
- Tiếp tục các bước sau