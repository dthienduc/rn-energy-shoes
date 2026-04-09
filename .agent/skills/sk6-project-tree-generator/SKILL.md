---
name: project-tree-generator
description: Scan toàn bộ project và vẽ cây thư mục (directory tree) dạng text art đẹp, tự động loại bỏ các folder không cần thiết (node_modules contents, .git, build, Pods...). Output lưu vào .agent/docs/tree.txt.
---

# Skill: Project Tree Generator

## Mục đích

Skill này scan toàn bộ project directory và tạo ra một **cây thư mục dạng text art** (giống lệnh `tree` trên Unix) với các ký tự `├──`, `└──`, `│` để hiển thị cấu trúc thư mục rõ ràng, đẹp mắt.

## Khi nào sử dụng

Khi user yêu cầu một trong các hành động sau:

- "scan project", "vẽ cây thư mục", "generate tree", "project tree", "directory tree"
- "tạo file tree.txt", "cấu trúc thư mục", "folder structure"
- Hoặc bất kỳ yêu cầu nào liên quan đến việc hiển thị cấu trúc thư mục dự án

## Hướng dẫn sử dụng (bắt buộc tuân thủ)

### Bước 1: Xác định thông tin

1. **Project root**: Xác định thư mục gốc của project (thường là thư mục chứa `package.json`, `pubspec.yaml`, hoặc file config chính).
2. **Depth**: Hỏi user muốn scan sâu bao nhiêu level nếu project lớn. Mặc định là **4 levels** cho `src/` và **2 levels** cho các folder khác.
3. **Output path**: Mặc định lưu vào `.agent/docs/tree.txt`. User có thể chỉ định path khác.

### Bước 2: Tự động nhận diện OS và chạy script tạo tree

Agent phải kiểm tra thông tin hệ điều hành trong `<user_information>` để chọn lệnh phù hợp theo thứ tự ưu tiên sau:

#### 1. Mọi hệ điều hành (Khuyên dùng)
Luôn ưu tiên lệnh **Node.js** vì nó hoạt động nhất quán trên mọi nền tảng (Windows, macOS, Linux) và giữ được đầy đủ các tính năng tùy chỉnh của skill:

```bash
node .agent/skills/sk6-project-tree-generator/scripts/generate-tree.js [PROJECT_ROOT] [OUTPUT_FILE]
```

#### 2. Nếu môi trường là Windows (`OS: windows`)
Nếu lệnh Node.js gặp lỗi, hãy sử dụng lệnh tree native của Windows qua PowerShell:

```powershell
tree [PROJECT_ROOT] /F /A > [OUTPUT_FILE]
```

#### 3. Nếu môi trường là Unix (`OS: linux` hoặc `OS: macos`)
Nếu lệnh Node.js gặp lỗi, hãy sử dụng Bash script:

```bash
bash .agent/skills/sk6-project-tree-generator/scripts/generate-tree.sh [PROJECT_ROOT] [OUTPUT_FILE] [OPTIONS]
```

**Arguments:**

- `PROJECT_ROOT` — Đường dẫn tuyệt đối tới thư mục gốc project (bắt buộc)
- `OUTPUT_FILE` — Đường dẫn file output (mặc định: `PROJECT_ROOT/.agent/docs/tree.txt`)

**Options:**

- `--src-depth N` — Độ sâu scan cho thư mục `src/` hoặc `lib/` (mặc định: 4)
- `--other-depth N` — Độ sâu scan cho các thư mục khác (mặc định: 1)
- `--show-files` — Hiển thị cả files (không chỉ folders). Chỉ hiển thị files ở root level và trong `src/` deep levels.
- `--exclude PATTERN` — Thêm pattern exclude bổ sung (có thể dùng nhiều lần)
- `--include-all` — Không exclude gì cả (scan tất cả)

### Bước 3: Kiểm tra output

Sau khi script chạy xong:

1. Đọc file output và hiển thị cho user
2. Hỏi user có muốn điều chỉnh gì không (ví dụ: tăng depth, bỏ bớt folder, thêm folder...)

## Các folder mặc định bị exclude

Script sẽ tự động loại bỏ các folder sau (tương tự `.gitignore`):

### Node.js / JavaScript

- `node_modules/` — Dependencies (quá lớn, không cần hiển thị nội dung)
- `.cache/`, `.tmp/`
- `dist/`, `build/`, `coverage/`

### Mobile (React Native / Flutter)

- `ios/Pods/` — CocoaPods
- `android/.gradle/`, `android/build/`, `android/.cxx/`
- `ios/build/`, `ios/DerivedData/`
- `.dart_tool/`, `.flutter-plugins*`

### IDE & OS

- `.git/`
- `.idea/`, `.vscode/` (có thể giữ nếu user muốn)
- `.DS_Store`
- `__pycache__/`

### Khác

- `.agent/` — Thư mục internal tool/agent
- `vendor/`
- `*.log` files
- Temporary files

## Lưu ý cho các loại project khác nhau

### React Native Project

- Scan sâu `src/` (depth 4+): actions, reducers, sagas, selectors, components, screens, services...
- Chỉ hiển tên folder cho `android/`, `ios/`, `node_modules/`
- Hiển thị root-level config files: `package.json`, `tsconfig.json`, `babel.config.js`...

### Flutter Project

- Scan sâu `lib/` (depth 4+)
- Hiển thị `pubspec.yaml`, `analysis_options.yaml`
- Folder `test/` scan depth 2-3

### General Web Project

- Scan sâu `src/` hoặc `app/` (depth 4+)
- Hiển thị `package.json`, config files

## Format output mẫu

```
.
├── .circleci/
├── android/
├── ios/
├── node_modules/
├── src/
│   ├── actions/
│   ├── components/
│   │   ├── Avatar/
│   │   │   ├── styles/
│   │   │   └── __tests__/
│   │   │       └── __snapshots__/
│   │   ├── Login/
│   │   └── SignUp/
│   ├── screens/
│   │   ├── ScreenLogin/
│   │   └── ScreenSignup/
│   ├── services/
│   │   ├── HTTP/
│   │   └── Mqtt/
│   └── utils/
├── App.js
├── index.js
├── package.json
└── tsconfig.json
```

## Quy tắc quan trọng

1. **Folders trước, files sau** — Trong mỗi level, liệt kê folders trước rồi đến files
2. **Alphabetical sort** — Sắp xếp theo alphabet trong mỗi nhóm (folders riêng, files riêng)
3. **Trailing `/`** — Tên folder luôn có `/` ở cuối
4. **Node_modules chỉ hiện tên** — `node_modules/` chỉ hiện tên folder, KHÔNG scan nội dung bên trong
5. **Hidden files/folders** — Mặc định hiện hidden files/folders ở root (`.gitignore`, `.npmrc`...) nhưng không scan sâu vào `.git/`
6. **UTF-8 tree characters** — Sử dụng `├──`, `└──`, `│` (Unicode box-drawing characters)
