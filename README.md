# Frontend

Khung Next.js (App Router, TypeScript) cho ứng dụng đặt vé máy bay mô phỏng. Xem [README gốc](../README.md) để biết phạm vi và kiến trúc dự án.

## Chạy cục bộ

Yêu cầu Node.js 20 trở lên.

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Mở http://localhost:3000. Trên PowerShell, dùng `Copy-Item .env.example .env.local` thay cho `cp` nếu cần.

`NEXT_PUBLIC_API_BASE_URL` là địa chỉ backend Spring Boot. `src/lib/api.ts` là hàm gọi API dùng chung. Trang chủ hiện là khung giao diện; biểu mẫu tìm kiếm được vô hiệu hóa cho tới khi API chuyến bay được triển khai.
