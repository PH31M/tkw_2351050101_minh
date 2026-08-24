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



# Responsive — Nhiệm vụ 1

## Cách đọc breakpoint Tailwind

Tailwind dùng breakpoint theo **min-width**. Class không có tiền tố là giao diện mobile mặc định; class có tiền tố chỉ áp dụng từ ngưỡng đó trở lên.

Ví dụ `text-4xl sm:text-5xl lg:text-6xl` được đọc là:

- mặc định: `text-4xl`;
- từ `640px` (`sm`) trở lên: `text-5xl`;
- từ `1024px` (`lg`) trở lên: `text-6xl`.

Các breakpoint mặc định:

| Tiền tố | Áp dụng từ | Ý nghĩa |
|:--|--:|:--|
| Không có | 0px | Mobile mặc định |
| `sm:` | 640px | Nâng cấp từ màn hình nhỏ trở lên |
| `md:` | 768px | Nâng cấp từ tablet trở lên |
| `lg:` | 1024px | Nâng cấp từ laptop trở lên |
| `xl:` | 1280px | Nâng cấp từ desktop lớn trở lên |
| `2xl:` | 1536px | Nâng cấp từ desktop rất lớn trở lên |

Ưu tiên viết mobile-first. Chỉ dùng `max-*:` khi thật sự cần giới hạn một ngoại lệ; không dùng nó để mô phỏng quy trình desktop-first.

## Bốn rủi ro layout cần kiểm tra trước khi chỉnh sửa

Không có frame Figma mobile hoặc liên kết Figma trong workspace để đối chiếu trực tiếp. Danh sách dưới đây được lập từ mã hiện tại, trước khi thực hiện kiểm tra viewport:

1. **Thanh điều hướng tại 360px** — thương hiệu, liên kết “Đăng nhập” và nút “Dùng thử” cùng nằm một hàng, nên có rủi ro thiếu không gian ngang khi nội dung hoặc cỡ chữ thay đổi.
2. **Thẻ dashboard của hero tại 360px** — `hero-visual` và `dashboard-card` đều có `p-6`, làm phần nội dung hữu dụng bị thu hẹp đáng kể trên màn hình hẹp.
3. **Bảng giá tại 1024px** — lưới chuyển thẳng lên ba cột tại `lg`; gói có giá và danh sách quyền lợi dài có thể bị ép dòng, làm các thẻ cao không đồng đều hoặc tràn ngang.
4. **Khu vực số liệu tại 1024px** — bốn chỉ số cũng chuyển thẳng lên bốn cột tại `lg`, cần xác nhận nhãn dài không làm chật bố cục.

## Quy trình kiểm tra responsive

Thực hiện theo thứ tự cố định trong DevTools: **360px → 768px → 1024px → 1440px**. Ở mỗi kích thước, kiểm tra không có cuộn ngang ngoài ý muốn, nội dung đọc được, khoảng cách hợp lý và lưới chuyển cột đúng ngưỡng.

| Viewport | Trạng thái | Ghi chú |
|:--|:--|:--|
| 360px | Chưa kiểm tra | Chờ kiểm tra trực tiếp trong trình duyệt |
| 768px | Chưa kiểm tra | Chờ kiểm tra trực tiếp trong trình duyệt |
| 1024px | Chưa kiểm tra | Chờ kiểm tra trực tiếp trong trình duyệt |
| 1440px | Chưa kiểm tra | Chờ kiểm tra trực tiếp trong trình duyệt |


# Dark mode bằng token — Tiết 3

## Variant

Khai báo trong `src/input.css`, ngay sau `@import "tailwindcss";`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Bật/tắt bằng cách thêm hoặc bỏ `class="dark"` ở thẻ `<html>`. Ở tiết này kiểm tra bằng tay trong DevTools (Elements → chọn `<html>` → gõ thêm `class="dark"`); nút bấm chuyển theme để buổi sau làm.

## Cặp màu — khai báo theo token, không đảo tùy hứng

| Token sáng | Giá trị | Token tối | Giá trị | Dùng cho |
|:--|:--|:--|:--|:--|
| `--color-ink` | `#111928` | `--color-ink-invert` | `#e7edf6` | chữ chính |
| `--color-muted` | `#6b7280` | `--color-muted-invert` | `#b6c0cf` | chữ phụ |
| `--color-line` | `#e5e7eb` | `--color-line-invert` | `#4d6f96` | viền |
| `--color-surface` | `#ffffff` | `--color-surface-dark` | `#0b1220` | nền trang (`<body>`) |
| — | — | `--color-surface-dark-alt` | `#111827` | nền bề mặt "nổi" (card, nav, input...) |

Ba nguyên tắc đã áp dụng:

1. **Nền tối không phải màu đen.** `--color-surface-dark` là xanh navy rất tối (`#0b1220`), cùng tông với `--color-brand-900` (`#031b3f`), không dùng `#000`.
2. **Chữ sáng không phải màu trắng.** `--color-ink-invert` là `#e7edf6` — trắng ngả xanh nhẹ, không phải `#ffffff` thuần.
3. **Bóng đổ đổi thành viền.** `.card` tắt hẳn `shadow-sm` ở dark (`dark:shadow-none`) và dùng `dark:border-line-invert` để phân tách khối. `--color-line-invert` được chọn đủ sáng (`#4d6f96`, tương phản ≈3.4:1 trên nền `surface-dark-alt`) để tự nó nhìn thấy được, không cần bóng.

Đã tự kiểm bằng công thức WCAG: mọi cặp chữ/nền trong dark mode đều đạt tối thiểu ~7.5:1 (yêu cầu AA cho chữ thường chỉ là 4.5:1), viền đạt ~3.4:1 (yêu cầu cho thành phần UI không phải chữ là 3:1).

## Áp dụng trong component, không rải rác khắp HTML

Đúng mẫu bài cho:

```css
.card {
  @apply flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-sm
    dark:border-line-invert dark:bg-surface-dark-alt dark:shadow-none;
}
```

Cả 9 component ở tiết 4 (`.section .eyebrow .btn .btn-primary .btn-ghost .card .badge .field-label .field-input`) đều có biến thể `dark:` viết trong `src/input.css`, không phải trong HTML — trừ hai trường hợp cố ý:

- `.btn-primary` không cần biến thể dark: nút nền đặc màu thương hiệu, chữ trắng trên nền màu (không phải chữ trên nền trang) nên vẫn đủ tương phản ở cả hai theme.
- `.badge` không tự mang màu (màu nền/chữ được gán bằng utility tại nơi dùng, ví dụ `bg-accent-300 text-brand-900`), nên phần `dark:` cũng đi kèm ngay tại nơi dùng đó bằng đúng token đã khai báo — đây không phải "rải rác tùy hứng" mà là dùng token nhất quán ở một chỗ utility vẫn còn tồn tại theo quy tắc trích component của tiết 4.

Những màu utility lặp lại nhiều nơi trong HTML (`text-brand-900` cho tiêu đề, `text-ink`, `text-muted`, `border-line`, `bg-surface`, `bg-surface-alt`...) cũng được gắn thêm đúng token `dark:` tương ứng tại từng nơi dùng, để bật `class="dark"` không làm vỡ giao diện ở bất cứ đâu trên cả 3 trang.

# Trích component & dựng trang — Tiết 4

## Quy tắc trích

Chỉ đưa vào `@layer components` những mẫu lặp lại **từ 3 lần trở lên** trên toàn bộ site (3 trang). Mọi bố cục chỉ xuất hiện một lần được viết bằng utility class thẳng trong HTML — `@apply` cho mọi thứ là quay lại viết CSS truyền thống, mất hết lợi thế của utility (sửa tại chỗ, thấy ngay, không phải nhảy file).

Kết quả: đúng 9 component trong `src/input.css`, không hơn.

| Component | Vai trò | Ví dụ nơi dùng |
|:--|:--|:--|
| `.section` | khung `max-w-6xl` + padding dọc dùng cho gần như mọi `<section>` | hero, tính năng, bảng giá, liên hệ... |
| `.eyebrow` | nhãn nhỏ in hoa phía trên tiêu đề section | "Tính năng", "Bảng giá", "Liên hệ"... |
| `.btn` | khung nút chung (bo tròn pill, padding, cỡ chữ) | mọi nút gọi hành động |
| `.btn-primary` | biến thể nút màu thương hiệu | "Dùng thử", "Chọn gói Khoa" |
| `.btn-ghost` | biến thể nút viền, nền trắng | "Bảng giá & FAQ", "Chọn gói Cơ bản" |
| `.card` | khung thẻ bo góc, viền, đổ bóng nhẹ | thẻ tính năng, thẻ giá, FAQ, thông tin liên hệ |
| `.badge` | nhãn pill nhỏ | "89 sinh viên", "Được chọn nhiều nhất", "Trong 24 giờ" |
| `.field-label` | nhãn cho trường trong form | các trường trong `contact.html` |
| `.field-input` | khung input/textarea trong form | các trường trong `contact.html` |

Header và footer **không** được trích thành component dù xuất hiện trên cả 3 trang — lý do xem mục "Sẽ làm lại nếu có thêm thời gian" bên dưới.

## Trang mới

- `pricing.html` — bảng giá đầy đủ (3 gói, tái dùng `.card`, `.badge`, `.btn`), bảng so sánh tính năng bọc trong `overflow-x-auto` để cuộn ngang trên mobile, và một FAQ riêng về thanh toán (hình thức thanh toán, xuất hóa đơn, đổi gói, hoàn tiền).
- `contact.html` — form liên hệ dùng `.field-label` / `.field-input`, cột thông tin liên hệ dùng `.card`, và phần "Sau khi gửi thì sao?" mô tả 3 bước xử lý sau khi gửi form.

Cả hai trang chủ yếu ghép lại các component và bố cục đã có ở `index.html`, chỉ viết thêm nội dung mới (bảng so sánh, FAQ thanh toán, form, quy trình sau khi gửi).

## Sẽ làm lại nếu có thêm thời gian

Header và footer hiện đang bị **chép tay giống hệt nhau ở cả ba trang** (`index.html`, `pricing.html`, `contact.html`). Đây là giới hạn thật của HTML tĩnh, không phải lỗi khi trích component: header/footer là một khối bố cục nguyên vẹn chứ không phải một "mẫu utility nhỏ lặp lại", và HTML thuần không có cách import một khối HTML dùng chung vào nhiều file mà không cần thêm công cụ dựng (build tool) hoặc include phía server. Hệ quả là nếu sửa một liên kết trong nav hoặc đổi thông tin ở footer, phải sửa tay đúng ba nơi và rất dễ bỏ sót một trang.

Nếu có thêm thời gian, hoặc học đến các môn về component/framework sau này, sẽ tách header và footer thành component thật sự bằng một trong hai hướng:

- Dùng một công cụ dựng HTML tĩnh có hỗ trợ partial/include (ví dụ Eleventy, Astro, hoặc include phía server) để header/footer chỉ viết một lần rồi dựng ra 3 trang.
- Chuyển sang một framework component (React, Vue, Svelte...) nơi `<Header />` và `<Footer />` chỉ định nghĩa một lần và tái sử dụng ở mọi trang.

Đây chính là cầu nối sang các môn học về component và framework sau này: chúng giải quyết đúng vấn đề mà bài thực hành HTML tĩnh này đang gặp phải.


