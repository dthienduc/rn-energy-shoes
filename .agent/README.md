# .agent/ — Antigravity Agent Configuration

Thư mục cấu hình cho Antigravity AI agent, bao gồm agents, skills, workflows, rules và scripts.

## 📁 Cấu trúc

```
.agent/
├── agents/          # Agent personas (vai trò + quy tắc hành xử)
├── docs/            # Auto-generated docs (tree.txt, project-analysis.md)
├── rules/           # Rules luôn active (ESLint, code conventions)
├── scripts/         # Helper scripts (freshness check, etc.)
├── skills/          # Skills (hướng dẫn chi tiết cho từng công việc)
└── workflows/       # Workflows (pipeline nhiều bước)
```

## 🤖 Agents

| Agent          | File                    | Vai trò                             |
| -------------- | ----------------------- | ----------------------------------- |
| Branch Creator | `ag1-branch-creator.md` | Tạo Git branch theo chuẩn           |
| Coder          | `ag2-coder.md`          | Viết/chỉnh sửa code React Native    |
| Committer      | `ag3-committer.md`      | Commit theo Conventional Commits    |
| Reviewer       | `ag4-reviewer.md`       | Review code, lint, format, pipeline |
| PR Creator     | `ag5-pr-creator.md`     | Tạo Pull Request chuyên nghiệp      |

## 🛠️ Skills

| Skill                      | Folder                               | Mục đích               | Dùng bởi Agent |
| -------------------------- | ------------------------------------ | ---------------------- | -------------- |
| sk1-create-branch          | `skills/sk1-create-branch/`          | Tạo Git branch         | ag1            |
| sk2-react-native-code      | `skills/sk2-react-native-code/`      | Viết code React Native | ag2            |
| sk3-commit                 | `skills/sk3-commit/`                 | Commit code            | ag3            |
| sk4-review                 | `skills/sk4-review/`                 | Review code quality    | ag4            |
| sk5-create-pr              | `skills/sk5-create-pr/`              | Tạo Pull Request       | ag5            |
| sk6-project-tree-generator | `skills/sk6-project-tree-generator/` | Scan & vẽ cây thư mục  | Standalone     |
| sk7-project-analyzer       | `skills/sk7-project-analyzer/`       | Phân tích Feature Map  | Standalone     |

## 📋 Workflows

| Workflow             | File                                | Pipeline                             |
| -------------------- | ----------------------------------- | ------------------------------------ |
| wk1-development-flow | `workflows/wk1-development-flow.md` | Branch → Code → Commit → Review → PR |

## 📏 Rules (always active)

| Rule | File                          | Nội dung                        |
| ---- | ----------------------------- | ------------------------------- |
| r1   | `rules/r1-eslint-prettier.md` | ESLint + Prettier settings      |
| r2   | `rules/r2-code-changes.md`    | React Native coding conventions |

## 🔗 Dependency Map

```
Workflow wk1-development-flow
├── ag1 + sk1 (Branch)
├── ag2 + sk2 (Code)
│   ├── check-docs-freshness.sh
│   ├── sk6 → tree.txt
│   └── sk7 → project-analysis.md
├── ag3 + sk3 (Commit)
├── ag4 + sk4 (Review)
└── ag5 + sk5 (PR)
```

## 🚀 Quick Start

```bash
# Chạy full workflow
/wk1-development-flow [Mô tả task]

# Chạy standalone skills
# Scan project tree
# → gọi sk6-project-tree-generator

# Phân tích features
# → gọi sk7-project-analyzer

# Kiểm tra docs freshness
bash .agent/scripts/check-docs-freshness.sh [PROJECT_ROOT]
```
