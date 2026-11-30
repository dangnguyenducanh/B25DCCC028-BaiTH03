# ShopMini – Bài thực hành 03 (TH01)

Cửa hàng mini viết bằng **React + TypeScript (Vite)**, quản lý state bằng **Context API** kết hợp **Redux Toolkit**. Dữ liệu sản phẩm lấy từ [fakestoreapi.com](https://fakestoreapi.com/products).

- Mã sinh viên: **B25DCCC028**
- Bản chạy thử: https://b25dccc028-baith03.vercel.app
- Mã nguồn: https://github.com/dangnguyenducanh/B25DCCC028-BaiTH03

## Cách chạy

Yêu cầu Node.js 20 trở lên.

```bash
npm install
npm run dev
```

Mở `http://localhost:5173`. Các lệnh khác:

| Lệnh | Việc làm |
| --- | --- |
| `npm run build` | Kiểm tra kiểu TypeScript và build ra thư mục `dist/` |
| `npm run preview` | Chạy thử bản build |
| `npm run lint` | Chạy oxlint |

**Đăng nhập thử:** nhập tên bất kỳ, mật khẩu `123456`.

## Chức năng

| Trang | Đường dẫn | Nội dung |
| --- | --- | --- |
| Trang chủ | `/` | Lưới sản phẩm 1 cột (điện thoại), 2 cột (tablet), 4 cột (desktop); spinner khi đang tải; lọc theo gian hàng |
| Chi tiết sản phẩm | `/products/:id` | Ảnh, giá, mô tả, nút thêm vào giỏ, các món cùng gian hàng |
| Giỏ hàng | `/cart` | Tăng/giảm số lượng, xóa từng món, xóa cả giỏ, tổng số lượng và tổng tiền |
| Đăng nhập | `/login` | Đăng nhập giả lập, sai mật khẩu báo lỗi |
| Thanh toán | `/checkout` | Route được bảo vệ; nút “Đặt hàng” làm trống giỏ và báo đặt hàng thành công |
| 404 | `*` | Trang không tồn tại |

- **Header** hiển thị số lượng sản phẩm trong giỏ, tên người dùng khi đã đăng nhập và nút đăng xuất, nút đổi giao diện sáng/tối.
- **ProtectedRoute**: chưa đăng nhập mà vào `/checkout` sẽ bị chuyển sang `/login`; đăng nhập xong quay lại đúng trang đã định vào.
- Toàn bộ dự án viết bằng TypeScript, không dùng `any`.

## Cấu trúc thư mục

```
src/
├── app/
│   ├── store.ts            configureStore, RootState, AppDispatch
│   └── hooks.ts            useAppDispatch, useAppSelector
├── features/
│   ├── products/
│   │   ├── productsSlice.ts   createAsyncThunk gọi API, trạng thái idle/loading/succeeded/failed
│   │   └── aisles.ts          tên tiếng Việt và màu của từng gian hàng
│   └── cart/cartSlice.ts      addToCart, removeFromCart, updateQuantity, clearCart, selector tổng
├── contexts/
│   ├── ThemeContext.tsx    theme, toggleTheme, useTheme()
│   └── AuthContext.tsx     user, login(), logout(), useAuth()
├── components/             Header, ProductCard, ProtectedRoute, Spinner, Footer
├── layouts/MainLayout.tsx
├── pages/                  HomePage, ProductDetailPage, CartPage, LoginPage, CheckoutPage, NotFoundPage
├── types/index.ts          Product, CartItem, User
├── utils/format.ts         định dạng tiền
├── App.tsx                 khai báo Routes
└── main.tsx                bọc Provider, ThemeProvider, AuthProvider, BrowserRouter
```

## Vì sao dùng useState, Context và Redux

Mỗi loại state được đặt ở nơi nhỏ nhất mà vẫn đủ cho những component cần đến nó.

### useState: state cục bộ của một component

Dùng cho dữ liệu chỉ một component cần và mất đi khi rời trang cũng không sao:

- `LoginPage`: nội dung ô tên đăng nhập, mật khẩu và thông báo lỗi.
- `CheckoutPage`: kết quả đơn vừa đặt (số món, tổng tiền) để hiện thông báo thành công sau khi giỏ đã bị xóa.

Đưa những thứ này lên store chung chỉ thêm code và làm các component khác render lại không cần thiết.

### Context API: state dùng chung nhưng ít thay đổi

Dùng cho giá trị mà rất nhiều component ở nhiều tầng cần đọc, nhưng hiếm khi đổi và chỉ có vài cách cập nhật:

- `ThemeContext`: giao diện sáng/tối và hàm `toggleTheme`. Header đổi theme, cả trang đọc theme.
- `AuthContext`: người dùng đang đăng nhập, `login`, `logout`. Header, `ProtectedRoute`, `LoginPage`, `CheckoutPage` đều cần.

Context tránh phải truyền props qua nhiều tầng, không cần thêm thư viện. Nó không hợp với dữ liệu đổi liên tục vì mỗi lần giá trị đổi, mọi component dùng context đó đều render lại; theme và đăng nhập thì gần như không đổi nên rất phù hợp. Theme và người dùng được lưu vào `localStorage` để tải lại trang không bị mất.

### Redux Toolkit: dữ liệu của ứng dụng, đổi thường xuyên, có tải bất đồng bộ

- `productsSlice`: danh sách sản phẩm tải từ API bằng `createAsyncThunk`, có đủ ba trạng thái `loading`, `succeeded`, `failed` (cộng `idle` lúc chưa tải). Trang chủ và trang chi tiết dùng chung một lần tải; `condition` của thunk chặn gọi API lặp lại.
- `cartSlice`: giỏ hàng bị nhiều nơi đọc và sửa (thẻ sản phẩm, trang chi tiết, giỏ hàng, thanh toán, số đếm trên header). Mọi thay đổi đi qua reducer nên dễ đoán, dễ theo dõi bằng Redux DevTools. Selector `selectCartCount` và `selectCartTotal` tính tổng số lượng và tổng tiền; tiền được cộng theo đơn vị cent để không sai số dấu phẩy động.

`useAppSelector` chỉ làm component render lại khi phần state nó chọn thay đổi, ví dụ header chỉ render lại khi số lượng trong giỏ đổi. Với dữ liệu đổi nhiều như giỏ hàng, đây là lý do chọn Redux thay vì Context.

Ngoài ra, bộ lọc gian hàng ở trang chủ nằm trên URL (`/?aisle=men`) để có thể chia sẻ link và giữ nguyên khi tải lại trang.

## Triển khai

Dự án được deploy lên Vercel. File `vercel.json` chuyển mọi đường dẫn về `index.html` để các route như `/cart` hay `/products/1` mở trực tiếp được.
