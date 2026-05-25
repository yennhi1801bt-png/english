# English — Vue.js (Figma UI)

Frontend **hoàn toàn tách biệt** theo thiết kế [Figma Bambi English Center](https://www.figma.com/design/UCHpSlWBTtHNJeuh0utgwr/Untitled). Giao diện xanh dương, brand **BAMBI / English Center** như file Figma.

Không dùng chung code với `web-en-education` (quản lý sách thư viện).

## Yêu cầu

- Node.js 18+

## Chạy

```bash
cd web-english
npm install
npm run dev
```

Mở: **http://localhost:5174**

## Đăng nhập

- Email: `admin@gmail.com`
- Password: `123456`

## Các trang

| Route | Màn hình |
|-------|----------|
| `/login` | Landing + đăng nhập |
| `/dashboard` | Tổng quan, thống kê, biểu đồ |
| `/students` | Quản lý học viên |
| `/teachers` | Quản lý giáo viên |
| `/courses` | Quản lý khóa học |
| `/payments` | Thanh toán / doanh thu |
| `/schedule`, `/settings` | Placeholder |

Dữ liệu hiện dùng mock trong `src/data/mockData.js`. Có thể nối API Spring Boot sau.
