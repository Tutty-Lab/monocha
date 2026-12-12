# Ảnh trên website

## Trang chủ: ảnh đã duyệt, không thay

Trang chủ dùng đúng 13 ảnh đã duyệt trong `public/images/home/`, giữ nguyên cấu trúc thư mục của gói bàn giao (`01-hero` … `05-brand`). File gốc được giữ nguyên từng byte: không cắt, không chỉnh màu, không tạo lại bằng AI. Script `optimize-images` chỉ tạo thêm các bản WebP thu nhỏ trong `public/images/responsive/home/`.

| Section | File | Kích thước gốc |
|---|---|---|
| 01 Hero | `01-hero/hero-matcha.jpg` | 1080 × 1350 (4:5), hiển thị trọn ảnh |
| 02 Kollektionen | `02-collections/matcha.jpg`, `bubble-tea.jpg`, `kaffee.jpg`, `banh-mi.jpg` | 1600 × 1600 |
| 03 Essentials | `03-essentials/drink-01.png` … `drink-04.png` | 1122 × 1402, cùng khổ nên ly cùng tỉ lệ và cùng đường đáy |
| 04 Was uns besonders macht | `04-features/01-handwerk.jpg`, `02-kreationen.jpg`, `03-auszeit.jpg` | 1400 × 1400 |
| 05 Brand | `05-brand/wide-lifestyle.jpg` | 2400 × 1350, hiển thị trọn khung 16:9 |

Muốn đổi một ảnh trang chủ: ghi đè file cùng tên với ảnh mới đã duyệt, cùng tỉ lệ. Nếu đổi kích thước, cập nhật độ rộng gốc trong `homeImages` ở `src/imageWidths.ts`.

## Các trang khác: ô ảnh có thể tạo lại bằng GPT

Thay ảnh bằng cách **ghi đè file cùng tên** trong `public/images/`, rồi chạy `npm run dev` hoặc `npm run build`: script `optimize-images` tự tạo lại các bản WebP. Các ô dưới đây hiện dùng ảnh tạm (copy từ ảnh dọc cũ), nên trên khung ngang sẽ bị cắt và hơi mờ.

### Phong cách chung (dán vào đầu mỗi prompt)

> Ảnh chụp sản phẩm đồ uống, ánh sáng tự nhiên mềm, nền tím lavender nhạt (#E9E3F3) phối xanh matcha (#97DE98), bóng đổ dài, màu tươi nhưng không gắt. Cốc nhựa trong in logo đen "MONOCHA" xếp 3 dòng (MO / NO / CHA). Không có chữ nào khác trong ảnh, không watermark.

- Đừng để GPT tự viết chữ lên ảnh: chữ trên web đã được đặt bằng code.
- Logo trên cốc nên lấy từ ảnh thật (dùng chức năng sửa ảnh với ảnh gốc trong thư mục), vì GPT hay vẽ sai chữ.
- Không dùng ảnh GPT cho món không có trong thực đơn hoặc khung cảnh quán không có thật.
- Xuất JPG, chất lượng cao.

### Ảnh đầu trang (toàn màn hình)

Tỉ lệ **16:9**, kích thước **2400 × 1350 px**. Tiêu đề nằm ở **góc dưới bên trái**, nên khoảng đó cần nền yên; đặt món chính lệch sang phải. Trên điện thoại ảnh bị cắt còn phần giữa, nên giữ món chính trong khoảng 40% giữa ảnh.

| File | Trang | Gợi ý nội dung |
|---|---|---|
| `page-bubble-tea.jpg` | Bubble Tea | Hàng cốc milk tea và fruit tea, trân châu, popping boba |
| `page-matcha.jpg` | Matcha | Matcha latte tầng xanh trắng, bột matcha rắc nhẹ, bánh lady finger |
| `page-sushi.jpg` | Sushi & Bowls | Nhìn từ trên xuống: hộp sushi, maki, poke bowl cá hồi, ly trà |
| `page-banh-mi.jpg` | Bánh Mì | Bánh mì kẹp đầy rau thơm, đồ chua, nhìn nghiêng trên giấy gói |
| `page-kaffee.jpg` | Kaffee | Cà phê phin nhỏ giọt, ly cà phê sữa đá, ly tiramisu kaffee |
| `page-about.jpg` | Über uns | Quầy MONOCHA, nhân viên đang pha, khách đứng chờ, ánh sáng ấm |

### Ảnh bìa blog

Hiện ở thẻ 4:3 trong danh sách và ở đầu bài toàn màn hình. Dùng **2400 × 1350 px (16:9)**, món ở giữa, góc dưới trái yên để đặt tiêu đề.

| File | Bài viết |
|---|---|
| `blog-bubble-tea-heidenheim.jpg` | Bubble Tea in Heidenheim: Sorten, Toppings und Preise |
| `blog-matcha-heidenheim.jpg` | Matcha in Heidenheim |
| `blog-sushi-heidenheim.jpg` | Sushi in Heidenheim |
| `blog-vietnamesischer-kaffee.jpg` | Vietnamesischer Kaffee |
| `blog-matcha-oder-kaffee.jpg` | Matcha oder Kaffee? |
| `blog-was-ist-bubble-tea.jpg` | Was ist Bubble Tea? |

### Ảnh trong trang danh mục

- Thẻ "Und sonst?" cuối mỗi trang danh mục (khung 4:5): `category-bubble-tea-lav.jpg`, `matcha-lav.jpg`, `sushi-lav.jpg`, `banhmi-lav.jpg`, `category-kaffee-lav.jpg`. Nên dùng **1600 × 1600 px**, món ở giữa.
- Lưới sản phẩm (ô vuông 1:1, **1600 × 1600 px**, một ly hoặc một món ở giữa, nền lavender trơn): ảnh lấy theo `menuImages` trong `src/MenuPage.tsx`; món chưa có ảnh hiện ô chữ.

### Ảnh trong Speisekarte (`/speisekarte/`)

- Từ 2026-12-10 thực đơn chỉ còn tên và giá, không còn ảnh AI từng món. Mỗi phần có **một ảnh thật nhỏ** (ô vuông, 64–88 px) cạnh tiêu đề, khai báo trong `menuPhotos` ở `src/MenuPage.tsx`, alt tiếng Anh/Việt ở `photoAlts` trong `src/content/menu.ts`. `position` chỉnh phần ảnh được giữ trong khung vuông.
- Ảnh lấy từ thư mục MONOCHA trên Google Drive (ảnh điện thoại, đã thu nhỏ còn cạnh dài 1200 px và xoá metadata/GPS): `menu-foto-milchtee.jpg` (Brown Sugar Milk Tea), `menu-foto-eistee.jpg` (Fruit Tea), `menu-foto-winter.jpg` (Biscoff Latte), `menu-foto-latte.jpg` (Taro Matcha Cream), `menu-foto-extras.jpg` (trân châu). Các phần còn lại dùng ảnh chụp thật đã có: `IMG_1720.jpg` (Matcha), `IMG_1832.jpg` (Sushi), `IMG_1820.jpg` (Poke-Bowls), `IMG_1674.jpg` (Kaffee), `IMG_1639.jpg` (Bánh Mì).
- **Bingsu & Joghurt chưa có ảnh thật** nên không hiện ảnh. Có ảnh thì thêm một dòng `bingsu: {...}` vào `menuPhotos`.
- Ảnh buổi chụp Fujifilm (DSCF…, thư mục "Chụp" trên Drive) lớn hơn 10 MB nên chưa lấy được qua connector; muốn dùng thì xuất bản JPEG nhỏ hơn rồi thay file.
- Bộ 3 ảnh (khung 4:5, **1280 × 1600 px**, phần dưới bị thanh tối che) và ảnh cạnh chữ (4:3, **1600 × 1200 px**): theo mục `photos` và `feature` của từng danh mục trong `src/CategoryEditorial.tsx`.
- `monocha-schloss-arkaden.jpg` là ảnh thật mặt tiền quán: **nên giữ ảnh thật**.
- Khối "So findest du uns" ở footer trang chủ (`src/HomeVisit.tsx`), hai ô tỉ lệ 12:7: ảnh quầy `public/redesign/ueber-monocha/about-counter-hero.webp` (từ 2026-12-12, trước đó là `monocha-schloss-arkaden.jpg`) và `visit-map.jpg` (bản đồ tĩnh OpenStreetMap, 1200 × 700 px, ghim ở giữa, giữ dòng ghi công OSM ở góc phải dưới).
- Trang tiếng Đức thiết kế mới (Bubble Tea, Matcha, Sushi, Bánh Mì, Kaffee, Über uns, Blog, Speisekarte) lấy ảnh từ `public/redesign/<trang>/` theo `public/redesign/manifest.json`.
