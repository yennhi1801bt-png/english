# English Library Management

Hệ thống quản lý sách tiếng Anh cho thư viện — đơn giản, dễ mở rộng.

## Cấu trúc project

```
en-education/
├── api-en-education/   # Backend — Spring Boot + H2 (+ Thymeleaf Bambi UI)
├── web-en-education/   # Frontend — Vue quản lý sách thư viện
└── web-english/        # Frontend — Vue **English** (UI Figma, tách biệt)
```

## Chạy nhanh

**Terminal 1 — Backend:**

```powershell
cd api-en-education
.\run-backend.cmd
```

**Terminal 2 — Frontend:**

```bash
cd web-en-education
npm install
npm run dev
```

Truy cập: http://localhost:5173

**English (Vue — theo Figma):**

```bash
cd web-english
npm install
npm run dev
```

Truy cập: http://localhost:5174 — đăng nhập `admin@gmail.com` / `123456`
