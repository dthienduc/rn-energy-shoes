# 🗺️ Project Feature Analysis Report

**Project Name:** Energy-Shoes
**Tổng số Features:** 8
**Generated At:** 2026-04-08

---

## 📋 Tổng quan Features

| #   | Feature        | Mô tả ngắn                        | Screens | Components | Complexity |
| --- | -------------- | --------------------------------- | ------- | ---------- | ---------- |
| 1   | Authentication | Đăng nhập, đăng ký, quên mật khẩu | 4       | 4          | ███        |
| 2   | Product Discovery | Home, Search (Upgraded), View All | 3       | 7          | ████       |
| 3   | Product Details | Chi tiết sản phẩm, đánh giá, tags | 1       | 5          | ██         |
| 4   | Cart & Checkout | Giỏ hàng, thanh toán, đơn hàng    | 3       | 4          | ████       |
| 5   | Favourites     | Danh sách yêu thích               | 1       | 1          | ██         |
| 6   | Profile & Settings | Quản lý thông tin, đổi ngôn ngữ, xóa tài khoản | 2       | 3          | ██         |
| 7   | Notifications  | Thông báo đẩy (FCM, Notifee)      | 1       | 0          | ███        |
| 8   | Intro & Onboarding | Màn hình Splash, Intro slider      | 2       | 1          | █          |

> **Complexity:** █ = Simple, ██ = Medium, ███ = Complex, ████ = Very Complex, █████ = Extremely Complex

---

## 🔍 Chi tiết từng Feature

### Feature 1: Authentication & User Profile

**Mô tả:** Quản lý đăng nhập, đăng ký sử dụng AWS Amplify (Cognito). Hỗ trợ xác nhận đăng ký qua OTP và khôi phục mật khẩu.
**Complexity:** ███

#### 📁 File Map

| Layer         | Files                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| 📱 Screens    | `src/screens/Login/Login.tsx`, `src/screens/Signup/Signup.tsx`, `src/screens/ConfirmSignup/ConfirmSignup.tsx`, `src/screens/ForgotPassword/ForgotPassword.tsx`, `src/screens/Profile/Profile.tsx` |
| 🧩 Components | `src/components/Avatar/`, `src/components/TextInput/`, `src/components/Button/` |
| 🎬 Actions    | (RTK Slices) `src/store/slices/user.slice.ts`                           |
| 📦 Reducers   | `src/store/slices/user.slice.ts`                                        |
| 🛠 Auth       | `src/amplifyconfiguration.json`, `index.js` (init)                       |

---

### Feature 2: Product Discovery (Home & Search)

**Mô tả:** Màn hình chính và công cụ tìm kiếm được tối ưu hóa với debouncing, lịch sử tìm kiếm và hiển thị kết quả chi tiết.
**Complexity:** ████

#### 📁 File Map

| Layer         | Files                                                                   |
| ------------- | ----------------------------------------------------------------------- |
| 📱 Screens    | `src/screens/Home/Home.tsx`, `src/screens/SearchForProduct/SearchForProduct.tsx`, `src/screens/ViewAllProducts/ViewAllProducts.tsx` |
| 🧩 Components | `src/components/SearchBar/`, `src/components/Card/`, `src/screens/SearchForProduct/EmptySearchInput.tsx` (Recent Searches) |
| ⚡ Hooks      | `src/hooks/useDebounce.ts` (Optimized search)                           |
| 📦 State/Utils| `src/utils/mmkvStorage.ts` (Search history)                             |
| 🌐 API/Fetch  | `src/hooks/useGetProducts.ts`                                           |

#### 🔄 Data Flow (Upgraded Search)
```
User (Type in Search) → SearchForProduct Screen → useDebounce hook (300ms delay)
→ Filter products from local state/useGetProducts → Update FlatList
→ User Tap Record → navigate to ProductDetails → save to MMKV search_history
→ User open Empty Search → read MMKV search_history → render EmptySearchInput with history
```

---

_Báo cáo được tạo tự động bởi Antigravity Project Feature Analyzer._
_Source: `d:\Energy-Shoes`_
