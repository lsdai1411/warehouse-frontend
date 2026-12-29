# Quy tắc tổ chức code — Front-end

**Đầu mỗi phiên, đọc backend/docs/tien-do.md (nằm ở repo backend, cạnh thư mục này: `../backend/docs/tien-do.md`).**

## Lệnh

`npm run dev`, `npm run build`, `npm run lint`, `npm run format`

## Thư mục trong src/

- `api/` mọi lời gọi HTTP; một file cho mỗi nhóm API, dùng chung `http.js`.
- `stores/` Pinia store (kiểu setup).
- `router/` khai báo route và guard.
- `layouts/` khung trang; `views/` mỗi màn hình một file `*View.vue`.
- `components/` thành phần dùng lại.
- `config/` hằng số: biến môi trường, vai trò, menu.

## Tên file

- Component và layout: PascalCase (`PageHeader.vue`, `MainLayout.vue`); màn hình thêm hậu tố `View`.
- File JavaScript: camelCase (`authSync.js`); file trong `api/` và `stores/` đặt theo nhóm nghiệp vụ.

## Tồn kho

Tồn kho chỉ đổi qua phiếu. Không làm màn hình sửa trực tiếp số tồn; bản đầu chưa có hủy phiếu.

## Quy tắc

- JavaScript, `<script setup>`. Import bằng alias `@/`.
- View và component không gọi axios trực tiếp; đi qua `api/` (và store nếu là trạng thái chung).
- Vai trò lấy từ `config/roles.js`. Trang chỉ cho một số vai trò: khai báo `meta.roles` ở route
  và `roles` ở `config/menu.js`. Back-end vẫn là nơi kiểm tra quyền thật.
- Lỗi API hiển thị bằng `errorMessage(error)`.
- Giao diện viết bằng tiếng Việt.
- ESLint chặn import `axios` ngoài `api/` và file dài quá 200 dòng.
- Trước khi commit: `npm run lint && npm run build`.

## Quy trình Git

- Làm việc trên nhánh `lesydai` (chưa có thì tạo từ `develop`).
- Chạy thử đạt mới gộp vào `develop`.
- Chỉ gộp vào `main` khi người dùng yêu cầu.
- Không force push.
