---
name: project-feature-analyzer
description: Phân tích dự án theo từng Feature/Module, liệt kê chi tiết các file thực thi từng feature xuyên suốt tất cả các layer (actions, reducers, sagas, selectors, services, components, screens, navigation, API). Output là báo cáo dạng Feature Map giúp dev nhanh chóng hiểu dự án hoạt động như thế nào.
---

# Skill: Project Feature Analyzer

## Mục đích

Skill này giúp phân tích dự án React Native **theo chiều sâu từng Feature**, không chỉ dừng lại ở tech stack hay folder structure. Output sẽ là một **Feature Map** chi tiết — mỗi feature liệt kê đầy đủ tất cả các file liên quan từ UI → State → Side Effect → Service → API.

## Sự khác biệt so với Project Analyzer cơ bản

| Project Analyzer (cũ)    | Project Feature Analyzer (mới)                                                            |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| Liệt kê cấu trúc thư mục | Phân tích theo **Feature/Module**                                                         |
| Tech stack tổng quan     | Mỗi feature có **file map** chi tiết                                                      |
| Recommendations chung    | Data flow diagram cho từng feature                                                        |
| Không trace logic        | Trace xuyên suốt: Screen → Component → Action → Saga → Service → API → Reducer → Selector |

## Hướng dẫn sử dụng skill (bắt buộc tuân thủ)

Khi user yêu cầu "analyze features", "phân tích feature", "project feature analyzer", "feature map", hoặc tương tự:

### Bước 1: Thu thập dữ liệu

1. **Đọc file TXT cấu trúc thư mục** (tương tự project-analyzer):
   - Tìm: `tree.txt`, `project-structure.txt`, `folder-structure.txt`, `directory-tree.txt`, `structure.txt`
   - Hoặc user chỉ định file cụ thể

2. **Đọc thêm các file quan trọng** để xác định feature:
   - `package.json` — dependencies, scripts
   - `src/navigation/` — tất cả file trong navigation folder (xác định screens và flow)
   - `src/actions/` — tất cả action files (xác định domain/feature names)
   - `src/reducers/index.ts` hoặc `index.js` — combine reducers (xác định state slices)
   - `src/sagas/index.js` — root saga (xác định saga flows)
   - `src/api/` — tất cả API files
   - `src/services/` — tất cả service folders
   - `src/selectors/` — tất cả selectors

3. **Scan `src/screens/`** — liệt kê tất cả screen folders
4. **Scan `src/components/`** — liệt kê tất cả component folders

### Bước 2: Xác định Features

Dựa trên dữ liệu thu thập, nhóm các files thành **Features** theo logic nghiệp vụ. Một Feature là một nhóm chức năng liên quan mà user có thể tương tác.

**Cách xác định Feature:**

- Từ tên file actions: `rooms.js` → Feature "Calling/Rooms"
- Từ tên screens: `ScreenLogin`, `ScreenSignup` → Feature "Authentication"
- Từ tên services: `services/Mqtt/`, `services/room/` → Feature "Real-time Communication"
- Từ tên components có chung prefix: `Feed*`, `Room*`, `Call*` → nhóm theo domain
- Từ navigation structure: login stack, main stack, tabs → nhóm các screens liên quan

**Danh sách Feature thường gặp trong React Native app:**

- Authentication (Login, Signup, Forgot Password, Guest)
- Messaging/Feed (Chat, Group Chat, File Sharing)
- Calling/VoIP (Audio Call, Video Call, Call Management)
- Contacts/Phonebook
- Profile Management
- Notifications/Push
- Search
- Settings
- Navigation/Routing
- File Management (Upload, Download, Viewer)
- Internationalization (i18n)
- Analytics/Monitoring
- Real-time (MQTT, WebSocket)

### Bước 3: Trace File Map cho mỗi Feature

Với mỗi feature đã xác định, trace và liệt kê **TẤT CẢ** các file liên quan theo các layer sau:

```
📱 Screens      → File nào render UI chính cho feature?
🧩 Components   → Những component nào được sử dụng?
🎬 Actions      → File action nào dispatch cho feature?
🔄 Sagas        → Saga nào handle side effects?
📦 Reducers     → Reducer nào quản lý state?
🔍 Selectors    → Selector nào đọc state?
🌐 API          → API endpoint nào được gọi?
⚙️ Services     → Service nào cung cấp business logic?
🧪 Tests        → File test nào liên quan?
📝 Types        → Type definitions nào liên quan?
```

### Bước 4: Phân tích Data Flow

Với mỗi feature chính, vẽ data flow diagram đơn giản:

```
User Action → Screen → dispatch Action → Saga → call API/Service → update Reducer → Selector → re-render Component
```

### Bước 5: Xuất báo cáo

## Format báo cáo output (bắt buộc dùng cấu trúc này)

Output phải được lưu vào file `.agent/docs/project-analysis.md` và có format sau:

```markdown
# 🗺️ Project Feature Analysis Report

**Project Name:** [Tên project]
**Tổng số Features:** [Số lượng]
**Generated At:** [Ngày]

---

## 📋 Tổng quan Features

| #   | Feature        | Mô tả ngắn                        | Screens | Components | Complexity |
| --- | -------------- | --------------------------------- | ------- | ---------- | ---------- |
| 1   | Authentication | Đăng nhập, đăng ký, quên mật khẩu | 4       | 5          | ⭐⭐       |
| 2   | Messaging/Feed | Chat, group chat, file sharing    | 6       | 20+        | ⭐⭐⭐⭐   |
| ... | ...            | ...                               | ...     | ...        | ...        |

> **Complexity:** ⭐ = Simple, ⭐⭐ = Medium, ⭐⭐⭐ = Complex, ⭐⭐⭐⭐ = Very Complex, ⭐⭐⭐⭐⭐ = Extremely Complex

---

## 🔍 Chi tiết từng Feature

### Feature 1: [Tên Feature]

**Mô tả:** [Mô tả ngắn về feature]
**Complexity:** ⭐⭐⭐

#### 📁 File Map

| Layer         | Files                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| 📱 Screens    | `src/screens/ScreenLogin/index.js`, `src/screens/ScreenSignup/index.js` |
| 🧩 Components | `src/components/Login/index.js`, `src/components/SignUp/index.js`       |
| 🎬 Actions    | `src/actions/profile.ts`                                                |
| 🔄 Sagas      | `src/sagas/company.js`                                                  |
| 📦 Reducers   | `src/reducers/profile.ts`                                               |
| 🔍 Selectors  | `src/selectors/device.js`                                               |
| 🌐 API        | `src/api/profile.ts`, `src/api/guest.ts`                                |
| ⚙️ Services   | `src/services/HTTP/`                                                    |
| 🧪 Tests      | `src/components/Login/__tests__/`                                       |
| 📝 Types      | `src/types/profile.ts`                                                  |

#### 🔄 Data Flow
```

[Mô tả flow chính của feature]
User tap Login → ScreenLogin → Login component → dispatch loginAction
→ companySaga handles → call API /auth/login → update profileReducer
→ deviceSelector checks auth → navigate to MainStack

```

#### 📌 Ghi chú
- [Bất kỳ ghi chú quan trọng nào về feature: known issues, tech debt, v.v.]

---

### Feature 2: [Tên Feature tiếp theo]
... (lặp lại format trên)

---

## 🏗️ Cross-cutting Concerns

### Navigation Architecture
- **Login Stack:** [Liệt kê screens]
- **Main Stack:** [Liệt kê screens]
- **Tab Bar:** [Liệt kê tabs]
- **Drawer:** [Liệt kê items]
- File: `src/navigation/loginStack.js`, `src/navigation/mainStack.js`, `src/navigation/tabbar.js`, `src/navigation/drawer.js`

### State Management Architecture
- **Store config:** `src/reduxStore/`
- **Persist config:** [Mô tả]
- **Middleware:** [Liệt kê: saga, logger, v.v.]

### Shared Services
| Service | Mục đích | Được dùng bởi Features |
|---------|----------|----------------------|
| HTTP | HTTP client wrapper | Tất cả |
| Mqtt | Real-time messaging | Feed, Calling |
| Permissions | OS permissions | Calling, Contacts |
| ... | ... | ... |

### Shared UI Components (dùng chung nhiều features)
| Component | Mục đích | Được dùng bởi Features |
|-----------|----------|----------------------|
| Avatar | Hiển thị avatar user | Profile, Feed, Contacts, Calling |
| Header | App header | Tất cả screens |
| ... | ... | ... |

---

## 📊 Thống kê

### Files theo Layer
| Layer | Số files | % của codebase |
|-------|---------|---------------|
| Screens | X | Y% |
| Components | X | Y% |
| Actions | X | Y% |
| Reducers | X | Y% |
| Sagas | X | Y% |
| ... | ... | ... |

### Feature Complexity Distribution
```

⭐ : ██████ (X features)
⭐⭐ : ████████ (X features)
⭐⭐⭐ : ████ (X features)
⭐⭐⭐⭐ : ██ (X features)
⭐⭐⭐⭐⭐ : █ (X features)

````

### Dependencies giữa các Features
```mermaid
graph LR
    Auth --> Profile
    Auth --> Navigation
    Feed --> FileManagement
    Feed --> Notifications
    Calling --> Permissions
    Calling --> Contacts
    ...
````

---

## 🔗 Quick Reference: Feature → Entry Point

Bảng tra nhanh khi cần bắt đầu debug hoặc phát triển một feature:

| Feature | Bắt đầu từ đâu?            | Action chính             | Saga chính             |
| ------- | -------------------------- | ------------------------ | ---------------------- |
| Auth    | `src/screens/ScreenLogin/` | `src/actions/profile.ts` | `src/sagas/company.js` |
| Feed    | `src/screens/TabFeeds/`    | `src/actions/feeds.js`   | `src/sagas/feeds.js`   |
| Calling | `src/screens/TabCalls/`    | `src/actions/rooms.js`   | `src/sagas/rooms.js`   |
| ...     | ...                        | ...                      | ...                    |

---

_Báo cáo được tạo tự động bởi Antigravity Project Feature Analyzer._
_Source: `[path to project]`_

```

## Lưu ý quan trọng

1. **Phải đọc source code thực tế**, không chỉ dựa vào tên file. Mở và đọc ít nhất phần import/export của mỗi file chính để xác định đúng dependency.

2. **Nếu file quá nhiều**, ưu tiên scan:
    - `index.js` hoặc `index.ts` trong mỗi folder
    - Các file action (nhỏ, dễ đọc, xác định rõ domain)
    - Navigation files (xác định screen mapping)
    - `reducers/index.ts` (xác định state shape)

3. **Không bỏ sót Shared/Common components:**
    - Các `Ui*` components (UiBaseButton, UiRoundButton, v.v.) → nhóm vào "Shared UI"
    - Các Modal* components → nhóm vào "Modals/Dialogs"

4. **Cross-reference với `package.json`** để biết thư viện nào support feature nào:
    - `react-native-webrtc` → Calling feature
    - `react-native-notifications` → Push Notification feature
    - `redux-form` → Forms trong Auth, Profile, Settings

5. **Output file**: Luôn lưu báo cáo vào `.agent/docs/project-analysis.md`

6. **Cập nhật khi cần**: Nếu user yêu cầu analyze lại, overwrite file cũ với dữ liệu mới nhất.
```
