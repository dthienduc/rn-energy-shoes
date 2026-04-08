---
name: review
description: Review code React Native, kiểm tra lint, format và pipeline. Chỉ approve khi build thành công.
---

# Skill: Code Reviewer

## Hướng dẫn bắt buộc khi sử dụng skill này:

Khi review code, thực hiện đầy đủ các bước sau:

### Bước 1: Kiểm tra lint + format

Chạy lần lượt các lệnh sau và ghi nhận kết quả:

```bash
# Kiểm tra ESLint
npx eslint src/ --ext .js,.jsx,.ts,.tsx

# Kiểm tra Prettier format
npx prettier --check "src/**/*.{js,jsx,ts,tsx,json}"

# Kiểm tra TypeScript (nếu project dùng TS)
npx tsc --noEmit
```

### Bước 2: Review chất lượng code

Checklist review (phải check từng mục):

- [ ] **Naming**: Components, variables, functions đặt tên rõ ràng, đúng convention
- [ ] **Structure**: Code đặt đúng layer (screen, component, action, saga, reducer, selector, service, API)
- [ ] **Imports**: Không có unused imports, import order hợp lý
- [ ] **Error handling**: Có xử lý loading/error state, try/catch cho async operations
- [ ] **Performance**: Sử dụng đúng memo, useCallback, useMemo khi cần
- [ ] **Duplicated code**: Không có logic bị lặp lại, tái sử dụng shared components
- [ ] **Security**: Không hardcode credentials, API keys, sensitive data
- [ ] **Accessibility**: Các interactive elements có accessibilityLabel (nếu áp dụng)

### Bước 3: Phân loại issues theo severity

Mỗi issue tìm thấy phải được phân loại:

| Severity | Ký hiệu | Ý nghĩa                                            | Hành động                                |
| -------- | ------- | -------------------------------------------------- | ---------------------------------------- |
| Blocking | 🔴      | Critical bug, security issue, lint error           | **Phải fix** trước khi approve           |
| Warning  | 🟡      | Code smell, performance concern, missing edge case | **Nên fix**, có thể tạo tech debt ticket |
| Info     | 🟢      | Gợi ý cải thiện, style preference                  | **Tùy chọn**, ghi nhận để cải thiện      |

### Bước 4: Output review result

Trả lời theo format sau:

```markdown
## Review Result: [APPROVED ✅ / CHANGES REQUESTED 🔴]

### Lint & Format

- ESLint: ✅ Pass / ❌ X errors
- Prettier: ✅ Pass / ❌ X files not formatted
- TypeScript: ✅ Pass / ❌ X errors

### Issues Found

🔴 [Blocking issue description] — file:line
🟡 [Warning issue description] — file:line
🟢 [Info/suggestion] — file:line

### Summary

[Tóm tắt ngắn gọn]
```

### Quy tắc approve

- Chỉ approve khi: **0 Blocking issues** + ESLint pass + Prettier pass.
- Nếu có Blocking → trả lời "**Changes Requested**" và liệt kê cụ thể cần fix gì.
- Nếu chỉ có Warning/Info → approve kèm ghi chú: "**Review done** - Code sạch, sẵn sàng tạo PR. Lưu ý: [liệt kê warnings]"
