# tkw_2351050101_minh

npm init -y
npm install tailwindcss @tailwindcss/cli
npm run build

# Sản Phẩm lựa chọn
Quản lý sinh viên dành cho giảng viên
Trong đó:
- Hiển thị danh sách sinh viên
- Trong đó giảng viên có thể thêm, xóa, sửa sinh viên
- Tìm kiếm một sinh viên
- Hiển thị điểm trung bình của sinh viên

# Bảng giá trị
| Vai trò | Giá trị đọc trong Figma | Tên Token | Class Tailwind |
|:--------|:------------------------|:----------|:---------------|
| Màu thương hiệu chính | #09347A | --color-brand-600 | bg-brand-600 / text-brand-600 |
| Màu nhấn | #007DC3 | --color-accent-500 | bg-accent-500 / text-accent-500 |
| chữ chính | 111928 | --color-ink | text-ink |
| Chữ phụ | 6B7280 | --color-muted | text-muted |
| Nền trang | FFFFFF | --color-surface | bg-surface |
| Viền | E5E7EB | --color-line | border-line |
| Phông tiêu đề | Poppins Bold | --font-display | font-display |
| Phông nội dung | Inter | --font-body | font-body |
| H1 / H2 / H3 | 48px / 36px / 24px | --text-h1 / --text-h2 / --text-h3 | text-h1 / text-h2 / text-h3 |
| Padding dọc section | 96px | --spacing-section-y | py-section-y |
| Bo góc thẻ | 16px | --radius-card | rounded-card |


# Màu
Chọn màu : Màu thương hiệu -> Xanh nước biển
--color-brand-50: #EFF8FF;
--color-brand-100: #D9EEFF;
--color-brand-600: #09347A;
--color-brand-700: #062B66;
--color-brand-900: #031B3F;

Màu nhấn : 
--color-accent-300: #67D4FF;
--color-accent-400: #26B6E8;
--color-accent-500: #007DC3;

Màu chữ / nền :
--color-ink: #111928;
--color-ink-invert: #FFFFFF;
--color-muted: #6B7280;
--color-muted-invert: #D1D5DB;
--color-line: #E5E7EB;
--color-line-invert: #334155;
--color-surface: #FFFFFF;
--color-surface-alt: #F8FAFC;
--color-surface-dark: #0B1220;
--color-surface-dark-alt: #111827;


Font :
--font-display: "Poppins", sans-serif;
--font-body: "Inter", sans-serif;

Bo góc :
--radius-card: 16px;


Bảng quy đổi:
figma Tailwindcss
2px	rounded-sm
4	rounded
6	rounded-md
8	rounded-lg
12	rounded-xl
16	rounded-2xl
24	rounded-3xl
9999px	rounded-full
