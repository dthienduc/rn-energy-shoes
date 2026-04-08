---
trigger: always_on
description: React Native coding conventions and best practices.
---

# Rule: React Native Code Conventions

## Naming Conventions

- **Components/Screens**: PascalCase — `LoginScreen`, `AvatarComponent`, `FeedItem`
- **Files**: Match export name — `LoginScreen.tsx`, `useAuth.ts`
- **Hooks**: `use` prefix — `useAuth`, `useNetworkStatus`
- **Actions**: camelCase verb + noun — `loginUser`, `fetchFeeds`, `setProfile`
- **Constants/Action types**: UPPER_SNAKE_CASE — `LOGIN_SUCCESS`, `FETCH_FEEDS`
- **Styles**: camelCase — `containerStyle`, `headerText`

## Folder Structure Patterns

- Screens: `src/screens/Screen[Name]/index.tsx`
- Components: `src/components/[Name]/index.tsx` + `styles.ts`
- Mỗi feature phải có đầy đủ layers tương ứng: Action → Saga → Reducer → Selector → API/Service

## Import Order (tự động bằng ESLint nếu có plugin)

1. React / React Native
2. Third-party libraries
3. Navigation
4. Redux (actions, selectors)
5. Components
6. Utils / Helpers / Constants
7. Types
8. Styles / Assets

## Error Handling

- **API calls**: Luôn wrap trong try/catch, dispatch error action khi fail.
- **Components**: Dùng Error Boundary cho component trees quan trọng.
- **Loading state**: Mọi async operation phải có trạng thái loading + error trong reducer.

## Performance Best Practices

- Dùng `React.memo()` cho components nhận props ít thay đổi.
- Dùng `useCallback` cho callback functions truyền xuống child components.
- Dùng `useMemo` cho computed values tốn tài nguyên.
- Tránh inline object/array trong JSX props (tạo reference mới mỗi render).
- FlatList: luôn có `keyExtractor`, `getItemLayout` nếu item height cố định.

## Quy tắc chung

- Mọi thay đổi code phải tuân thủ ESLint + Prettier (rule r1).
- Code phải rõ ràng, dễ đọc và theo best practices của React Native.
- Functional components + Hooks only (không class components).
- TypeScript strict mode nếu project đang dùng TS.
