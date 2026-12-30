# Quản lý kho hàng — Front-end

Vue 3, Vite, Vuetify 3, Pinia, Vue Router, Axios (JavaScript).

## Yêu cầu

Node.js 22.18+ hoặc 24 trở lên. Back-end chạy ở http://localhost:5080 (xem README của `backend/`).

## Chạy

```bash
npm install
npm run dev        # http://localhost:5173
```

Muốn đổi địa chỉ API: sao chép `.env.example` thành `.env` rồi sửa `VITE_API_BASE_URL`.
Cổng 5173 là cố định vì back-end chỉ cho phép CORS từ địa chỉ này (`Cors:Origins`).

## Lệnh khác

| Lệnh              | Việc                    |
| ----------------- | ----------------------- |
| `npm run build`   | Đóng gói vào `dist/`    |
| `npm run preview` | Chạy thử bản đóng gói   |
| `npm run lint`    | Kiểm tra ESLint         |
| `npm run format`  | Định dạng bằng Prettier |

## Trạng thái

Đăng ký, đăng nhập, đăng xuất, chặn trang và menu theo vai trò đã chạy.
Trang chủ, Hàng hóa, Lập phiếu, Chi tiết phiếu, Thống kê, Tài khoản mới có tiêu đề.
