# 📋 TỔNG HỢP DỰ ÁN QUẢN LÝ SẢN PHẨM

**Project:** ProjectVDB - Product Management System  
**Công nghệ:** Angular 19 (Standalone) + Firebase + Node.js Express  
**Ngày tạo:** December 2024  
**Trạng thái:** ✅ Đạt 7.7/10 yêu cầu (Sắp cải thiện lên 9/10)

---

## 📁 KIẾN TRÚC PROJECT

```
ProjectVDB/
├── src/
│   ├── main.ts              (Bootstrap app)
│   ├── app.ts               (Root component - shell)
│   ├── app.config.ts        (Firebase config + providers)
│   ├── app.routes.ts        (Routing + Guard)
│   ├── app.html             (Shell template: header + sidebar + outlet)
│   ├── styles.css           (Global styles + CSS variables)
│   │
│   ├── app/
│   │   ├── services/
│   │   │   ├── auth1.ts     (Firebase Auth service + Signal)
│   │   │   ├── item.ts      (REST API service)
│   │   │   └── item-refresh.service.ts (Event emitter)
│   │   │
│   │   ├── guards/
│   │   │   └── auth1-guard.ts   (Route protection)
│   │   │
│   │   ├── models/
│   │   │   ├── item.ts      (Item interface)
│   │   │   └── review.ts    (Review interface)
│   │   │
│   │   ├── helpers/
│   │   │   └── mustMatch-validator.ts (Custom validator)
│   │   │
│   │   ├── header/          (Navbar - hiển thị user/logout)
│   │   ├── sidebar/         (Navigation menu)
│   │   ├── footer/          (Footer)
│   │   │
│   │   ├── login/           (Đăng nhập email + Google)
│   │   ├── register/        (Tạo tài khoản + Firestore profile)
│   │   ├── home/            (CRUD Firestore + filter nâng cao)
│   │   ├── item-node/       (CRUD REST API + filter)
│   │   ├── insert-item/     (Thêm item via REST API)
│   │   ├── dashboard/       (Chart.js)
│   │   ├── profile/         (Xem/sửa profile)
│   │   ├── product-detail/  (Chi tiết sản phẩm)
│   │   └── product-reviews/ (Bình luận sản phẩm)
│   │
│   └── environments/
│       └── environment.ts   (Firebase credentials)
│
├── Server/
│   ├── index.js            (Node.js Express server)
│   ├── package.json
│   └── data/
│       └── items.json      (Persistent data file)
│
└── package.json (Angular dependencies)
```

---

## � CÁCH TRÌNH BÀY ĐĂNG NHẬP & ĐĂNG KÝ CHO GIẢNG VIÊN

### **📌 CHIẾN LƯỢC TRÌNH BÀY**

Khi giảng viên hỏi về Authentication, trình bày theo thứ tự:
1. **Giới thiệu tổng quan** (30 giây)
2. **Demo Register** (1-2 phút)
3. **Demo Login** (1 phút)
4. **Giải thích Code** (2-3 phút)
5. **Trả lời câu hỏi sâu** (nếu có)

---

### **1️⃣ GIỚI THIỆU TỔNG QUAN (30 giây)**

**Nói:**
> "Em xin trình bày phần Authentication. Hệ thống có 3 chức năng chính:
> - **Register**: Tạo tài khoản mới với Firebase Auth, sau đó lưu profile chi tiết vào Firestore collection `users`
> - **Login**: Hỗ trợ 2 cách - Email/Password và Google OAuth
> - **Guard**: Bảo vệ các route quan trọng, redirect về login nếu chưa xác thực
> 
> Em dùng **Reactive Forms** để validate dữ liệu đầu vào, và **Firebase Authentication** để quản lý user credentials."

**Trong khi nói, chỉ vào màn hình:**
- Trang Register (form dài với nhiều fields)
- Trang Login (form đơn giản + button Google)
- Header (hiển thị user name sau khi login)

---

### **2️⃣ DEMO REGISTER (1-2 phút)**

#### **Bước 1: Mở trang Register**
```
URL: http://localhost:4200/register
```

**Nói:**
> "Đây là trang đăng ký. Form có validation đầy đủ cho 15+ fields."

#### **Bước 2: Điền form (chậm, giải thích từng field quan trọng)**

| Field | Giá trị demo | Giải thích khi điền |
|-------|--------------|---------------------|
| **Display Name** | `Nguyen Van A` | "Required, min 2 ký tự" |
| **Email** | `nguyenvana@gmail.com` | "Validate format email" |
| **Phone** (optional) | `0901234567` | "Pattern regex: chỉ số, dấu +, -" |
| **Password** | `123456` | "Required, min 6 ký tự" |
| **Confirm Password** | `123456` | "Custom validator mustMatch - check khớp password" |
| **Accept Terms** | ☑️ Check | "requiredTrue - bắt buộc đồng ý" |

**Optional fields để show nhiều tính năng:**
- First Name, Last Name, Username
- Date of Birth, Gender
- Address (City, State, Country)
- Avatar URL

**Nói trong khi điền:**
> "Em để ý, khi em điền sai email format, form hiển thị lỗi real-time (màu đỏ). Khi em điền password không khớp confirm, cũng báo lỗi ngay."

#### **Bước 3: Test Validation (quan trọng)**

**Demo lỗi:**
1. Để trống Display Name → Click vào field khác → **Lỗi "Required"** hiện màu đỏ
2. Nhập email `abc` (không có @) → **Lỗi "Invalid email"**
3. Password `123` (< 6 ký tự) → **Lỗi "Min 6 characters"**
4. Confirm Password `456` (khác password) → **Lỗi "Passwords do not match"**

**Nói:**
> "Như cô thấy, validation hoạt động real-time ngay khi user nhập sai hoặc click ra ngoài field. Em dùng Reactive Forms với `Validators.required`, `Validators.email`, `Validators.minLength`, `Validators.pattern` cho phone, và custom validator `mustMatch` để check 2 password khớp nhau."

#### **Bước 4: Điền đúng và Submit**

**Nói:**
> "Bây giờ em điền đầy đủ và đúng format, button 'Create Account' sẽ enable."

**(Click) Create Account**

**Trong khi loading (spinner):**
> "Hệ thống đang thực hiện 3 bước:
> 1. Gọi Firebase Auth `createUserWithEmailAndPassword` - tạo tài khoản xác thực
> 2. Update `displayName` vào Firebase Auth profile
> 3. Lưu thông tin chi tiết (phone, address, ...) vào Firestore collection `users/{uid}`"

#### **Bước 5: Kiểm chứng (quan trọng)**

**Mở Firebase Console:**
1. **Authentication Tab**: Chỉ user mới vừa tạo (email, uid, created time)
2. **Firestore Tab**: Collection `users` → Document `{uid}` → Xem dữ liệu profile

**Nói:**
> "Như cô thấy, user đã được tạo trên Firebase Authentication. Thông tin chi tiết được lưu trong Firestore collection `users` với document ID là `uid` của user. Em lưu cả timestamp `createdAt` để tracking."

#### **Bước 6: Redirect to Login**

> "Sau khi register thành công, hệ thống tự động redirect về trang Login để user đăng nhập."

---

### **3️⃣ DEMO LOGIN (1 phút)**

#### **Bước 1: Trang Login**
```
URL: http://localhost:4200/login
```

**Nói:**
> "Đây là trang đăng nhập với 2 option: Email/Password và Google."

#### **Bước 2: Login Email/Password**

**Điền:**
- Email: `nguyenvana@gmail.com` (vừa tạo)
- Password: `123456`

**Test validation nhanh:**
- Email sai format → Lỗi
- Password trống → Lỗi

**(Click) Login**

**Trong khi loading:**
> "Hệ thống gọi Firebase Auth `signInWithEmailAndPassword`. Nếu credentials đúng, Firebase trả về user object, em lưu vào Signal `currentUser` để UI tự động update."

#### **Bước 3: Quan sát thay đổi**

**Sau khi login thành công:**

1. **Header thay đổi:**
   - Trước: Button "Login"
   - Sau: "Xin Chào, Nguyen Van A" + Dropdown (Profile/Logout)

**Nói:**
> "Như cô thấy, header tự động hiển thị tên user sau khi login. Em dùng `*ngIf="authService.currentUser() as user"` để binding reactive state. Khi user thay đổi, Angular tự động re-render."

2. **Redirect về Home:**
   - URL: `http://localhost:4200/home`

**Nói:**
> "Sau login, hệ thống redirect về trang Home. Nếu trước đó user cố truy cập route bảo vệ (vd: /dashboard) mà chưa login, Guard sẽ lưu `returnUrl`, sau login sẽ quay lại đúng trang đó."

#### **Bước 4: Demo Login Google (nếu config)**

**(Click) "Login with Google"**

**Popup Google OAuth:**
1. Chọn tài khoản Google
2. Cho phép quyền
3. Redirect về app + auto login

**Nói:**
> "Google OAuth hoạt động tương tự, nhưng không cần nhập password. Firebase xử lý toàn bộ flow OAuth, em chỉ gọi `signInWithPopup(GoogleAuthProvider)`."

#### **Bước 5: Demo Logout**

**Click dropdown → Logout**

**Quan sát:**
1. Header thay đổi: "Xin Chào, ..." → "Login" button
2. Redirect về `/register`
3. Thử truy cập `/home` → Redirect về `/login` (Guard block)

**Nói:**
> "Logout gọi Firebase `signOut()`, xóa user khỏi Signal state, redirect về register. Khi em cố truy cập route bảo vệ, Guard kiểm tra `authState` null → redirect login."

---

### **4️⃣ GIẢI THÍCH CODE (2-3 phút)**

**Mở VS Code, chỉ 3 file quan trọng:**

#### **File 1: register.ts - Form & Validation**

**Chỉ vào:**
```typescript
frmRegister = this.fb.group({
  displayName: ['', [Validators.required, Validators.minLength(2)]],
  email: ['', [Validators.required, Validators.email]],
  phone: ['', [Validators.pattern(/^[0-9+\-\s]{8,20}$/)]],
  password: ['', [Validators.required, Validators.minLength(6)]],
  ConfirmPassword: ['', [Validators.required]],
  acceptTerms: [false, [Validators.requiredTrue]]
}, { validators: mustMatch('password', 'ConfirmPassword') }); // ⭐ Custom validator
```

**Nói:**
> "Em dùng FormBuilder để tạo Reactive Form. Mỗi field có array Validators: `required`, `email`, `minLength`, `pattern`. Đặc biệt, em tạo custom validator `mustMatch` để check 2 password khớp nhau."

**Chỉ vào hàm createUser():**
```typescript
async createUser() {
  if (this.frmRegister.invalid) {
    this.errorMessage = 'Please fix validation errors.';
    return; // ⭐ Dừng nếu form invalid
  }

  try {
    // 1. Create Firebase Auth
    const result = await this.auth1.CreateAccount(this.email, this.password);
    
    // 2. Update display name
    await updateProfile(result.user, { displayName: this.displayName });
    
    // 3. Save to Firestore
    const userDoc = doc(this.firestore, 'users', result.user.uid);
    await setDoc(userDoc, {
      uid: result.user.uid,
      email: this.email,
      displayName: this.displayName,
      phone: this.phone || null,
      createdAt: Timestamp.now() // ⭐ Server timestamp
    }, { merge: true });

    this.router.navigate(['/login']);
  } catch (err: any) {
    this.errorMessage = err?.message || 'Registration failed.';
  }
}
```

**Nói:**
> "Logic register có 3 bước: Tạo Firebase Auth, update profile, lưu Firestore. Em dùng `try-catch` để handle lỗi (vd: email đã tồn tại). Firestore dùng `Timestamp.now()` để đảm bảo timestamp đồng bộ server."

---

#### **File 2: auth1.ts - Auth Service**

**Chỉ vào Signal:**
```typescript
private userSignal = signal<User | null>(null);
public currentUser = this.userSignal.asReadonly();
public isAuthenticated = computed(() => !!this.currentUser());

constructor() {
  afterNextRender(() => { // ⭐ Tránh SSR error
    authState(this.fauth).subscribe((user) => {
      this.userSignal.set(user);
    });
  });
}
```

**Nói:**
> "Em dùng Angular Signal để quản lý user state. Signal tự động trigger change detection khi user thay đổi, UI update ngay. Em subscribe `authState` (Observable từ Firebase) trong `afterNextRender` để tránh lỗi SSR."

**Chỉ vào hàm login:**
```typescript
async login(email: string, password: string, returnUrl?: string) {
  const result = await signInWithEmailAndPassword(this.fauth, email, password);
  if (returnUrl) {
    this.router.navigateByUrl(returnUrl); // ⭐ Quay lại URL cũ
  } else {
    this.router.navigate(['/home']);
  }
  return result;
}
```

**Nói:**
> "Hàm login gọi Firebase Auth, nếu thành công, check `returnUrl` để redirect đúng trang user muốn truy cập trước đó. Vd: user chưa login, cố vào /dashboard → Guard block + lưu returnUrl → login xong → quay lại /dashboard."

---

#### **File 3: auth1-guard.ts - Route Protection**

**Chỉ toàn bộ logic:**
```typescript
export const auth1Guard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return authState(auth).pipe(
    take(1), // ⭐ QUAN TRỌNG: Observable tự complete sau 1 emit
    map(user => {
      if (!!user) {
        return true; // ✅ Cho phép vào
      } else {
        return router.createUrlTree(['/login'], { 
          queryParams: { returnUrl: state.url } // ⭐ Lưu URL để quay lại
        });
      }
    })
  );
};
```

**Nói:**
> "Guard là function chạy trước khi navigate vào route. Em kiểm tra `authState` (Observable Firebase Auth). **Quan trọng**: dùng `take(1)` để Observable tự complete sau emit 1 giá trị, nếu không có, Guard sẽ treo mãi không cho vào. Nếu user null → redirect login + lưu returnUrl vào query params."

**Demo Guard:**
- Logout
- Thử truy cập `/home` → URL thay đổi thành `/login?returnUrl=%2Fhome`
- Login → Tự redirect về `/home`

**Nói:**
> "Như cô thấy, khi chưa login, URL chuyển sang `/login?returnUrl=%2Fhome`. Sau khi login, hệ thống đọc query param và redirect về `/home`."

---

### **5️⃣ TRẢ LỜI CÂU HỎI SÂU**

#### **Q: Tại sao dùng Signal thay vì Observable?**
**Trả lời:**
> "Observable phù hợp cho async streams (HTTP, authState). Signal phù hợp cho state management đơn giản. Signal tự động trigger change detection, không cần subscribe/unsubscribe. Em dùng Observable cho Firebase authState (async stream), sau đó set vào Signal để UI binding dễ dàng hơn."

#### **Q: Custom validator mustMatch hoạt động thế nào?**
**Trả lời:**
> "Em tạo function nhận 2 field name (`password`, `ConfirmPassword`), return `ValidatorFn`. Function kiểm tra `formGroup.get(password).value === formGroup.get(ConfirmPassword).value`. Nếu không khớp, set error `{ mustMatch: true }` vào `ConfirmPassword` control. UI check `formGroup.hasError('mustMatch')` để hiển thị lỗi."

**Mở file mustMatch-validator.ts:**
```typescript
export function mustMatch(controlName: string, matchingControlName: string) {
  return (formGroup: AbstractControl) => {
    const control = formGroup.get(controlName);
    const matchingControl = formGroup.get(matchingControlName);

    if (control?.value !== matchingControl.value) {
      matchingControl.setErrors({ mustMatch: true });
      return { mustMatch: true };
    } else {
      matchingControl.setErrors(null);
      return null;
    }
  };
}
```

#### **Q: Firestore lưu gì? Tại sao không lưu vào Firebase Auth?**
**Trả lời:**
> "Firebase Auth chỉ lưu credentials (email, password hash, displayName, photoURL). Nếu em cần lưu thêm thông tin (phone, address, date of birth, preferences), phải dùng Firestore. Em tạo collection `users`, mỗi document ID = `uid` của user. Khi cần profile, em query `doc(firestore, 'users', uid)`."

#### **Q: Xử lý lỗi khi email đã tồn tại?**
**Trả lời:**
> "Firebase Auth throw error với code `auth/email-already-in-use`. Em catch trong try-catch, hiển thị `errorMessage` trong UI. User sẽ thấy thông báo lỗi màu đỏ."

```typescript
catch (err: any) {
  if (err.code === 'auth/email-already-in-use') {
    this.errorMessage = 'Email đã được sử dụng.';
  } else {
    this.errorMessage = err?.message || 'Registration failed.';
  }
}
```

#### **Q: Google OAuth flow?**
**Trả lời:**
> "Em dùng Firebase `signInWithPopup(GoogleAuthProvider)`. Firebase mở popup Google OAuth, user chọn tài khoản, cho phép quyền, Firebase trả về user object (có email, displayName, photoURL từ Google). Em không cần tạo password, Firebase xử lý hết."

---

### **6️⃣ DEMO FLOW HOÀN CHỈNH (2 phút)**

**Kịch bản end-to-end:**

1. **Mở trang chủ khi chưa login:**
   - URL: `localhost:4200` → Redirect `/home`
   - Guard block → Redirect `/login?returnUrl=%2Fhome`

2. **Click "Need an account? Sign up!"**
   - Navigate `/register`

3. **Register tài khoản mới:**
   - Điền form đầy đủ
   - Submit → Loading → Success
   - Redirect `/login`

4. **Login:**
   - Điền email/password vừa tạo
   - Submit → Loading
   - Header update: "Xin Chào, [name]"
   - Redirect `/home` (returnUrl từ query param)

5. **Navigate các trang:**
   - `/home` (CRUD Firestore) ✅
   - `/items` (CRUD REST API) ✅
   - `/dashboard` (Charts) ✅
   - `/profile` (View/Edit profile) ✅

6. **Logout:**
   - Click dropdown → Logout
   - Header update: "Login" button
   - Redirect `/register`
   - Thử vào `/home` → Guard block → Redirect `/login`

**Nói tổng kết:**
> "Như vậy em đã demo toàn bộ flow Authentication: Register → Login → Guard check → Navigate app → Logout. Hệ thống đảm bảo chỉ user đã xác thực mới truy cập được các route quan trọng."

---

### **7️⃣ CHECKLIST TRƯỚC KHI TRÌNH BÀY**

- [ ] **Firebase Console mở sẵn** (Authentication + Firestore tabs)
- [ ] **Browser Developer Tools** (Console + Network tab)
- [ ] **VS Code mở 3 file:** register.ts, auth1.ts, auth1-guard.ts
- [ ] **Chuẩn bị 1 email test** (để demo register)
- [ ] **Test trước:** Register → Login → Logout → Guard block
- [ ] **Bookmark các URL:**
  - `/register`
  - `/login`
  - `/home`
  - `/dashboard` (để demo Guard)
- [ ] **Ghi nhớ 3 bước register:** 1) Firebase Auth, 2) Update profile, 3) Firestore
- [ ] **Ghi nhớ tại sao dùng take(1):** Tránh Observable treo mãi
- [ ] **Chuẩn bị giải thích mustMatch:** Check 2 field khớp nhau

---

### **8️⃣ NHỮNG LỖI THƯỜNG GẶP KHI TRÌNH BÀY**

❌ **Lỗi 1: Quên test validation trước khi submit**
✅ **Fix:** Luôn demo lỗi (email sai, password ngắn, không khớp) trước khi submit thành công

❌ **Lỗi 2: Không mở Firebase Console để chứng minh**
✅ **Fix:** Luôn mở Firebase Console sẵn để show user trong Authentication + Firestore

❌ **Lỗi 3: Không giải thích tại sao dùng take(1)**
✅ **Fix:** Nhấn mạnh "Nếu không có take(1), Observable không complete, Guard treo mãi"

❌ **Lỗi 4: Quên demo returnUrl**
✅ **Fix:** Logout → Thử vào /dashboard → Check URL `/login?returnUrl=%2Fdashboard` → Login → Quay lại /dashboard

❌ **Lỗi 5: Nói quá nhanh**
✅ **Fix:** Nói chậm, giải thích từng bước, chỉ vào màn hình

---

### **9️⃣ SCRIPT MẪU HOÀN CHỈNH**

**"Thưa cô, em xin trình bày phần Authentication của dự án."**

*[Mở trang Register]*

**"Đây là trang đăng ký với form validation đầy đủ. Em dùng Reactive Forms với các Validators như `required`, `email`, `minLength`, và custom validator `mustMatch` để check password khớp."**

*[Điền form, demo lỗi validation]*

**"Như cô thấy, khi em nhập sai, form hiển thị lỗi real-time. Ví dụ email không đúng format, password quá ngắn, confirm không khớp."**

*[Điền đúng và submit]*

**"Bây giờ em submit. Hệ thống thực hiện 3 bước: 1) Tạo tài khoản Firebase Auth, 2) Update displayName, 3) Lưu profile chi tiết vào Firestore collection `users`."**

*[Chờ loading, mở Firebase Console]*

**"Cô xem, user đã được tạo trên Firebase Authentication. Thông tin chi tiết ở Firestore collection `users` với document ID là `uid`."**

*[Redirect login, điền và submit]*

**"Sau khi login thành công, header tự động hiển thị tên user. Em dùng Signal để quản lý user state, khi state thay đổi, Angular tự động re-render."**

*[Click logout]*

**"Khi logout, em thử truy cập trang bảo vệ như /home, Guard sẽ kiểm tra `authState`. Nếu user null, redirect về login và lưu returnUrl vào query param."**

*[Thử vào /home, check URL /login?returnUrl=%2Fhome]*

**"Như cô thấy, URL có `returnUrl=%2Fhome`. Sau khi login lại, hệ thống sẽ redirect về /home thay vì trang mặc định."**

*[Mở VS Code, chỉ code Guard]*

**"Em xin giải thích code Guard. Function này chạy trước khi navigate. Em kiểm tra `authState`, dùng `take(1)` để Observable tự complete. **Nếu không có take(1), Observable không bao giờ complete, Guard sẽ treo mãi không cho vào route**. Nếu user null, trả về UrlTree redirect login."**

**"Em hoàn thành phần trình bày Authentication. Cô có câu hỏi nào không ạ?"**

---

## �🎯 NHỮNG CHỨC NĂNG CHÍNH

### 1️⃣ **AUTHENTICATION** (Yêu cầu 4, 5, 9)
- ✅ Tạo tài khoản (Register) → Firestore `users/{uid}`
- ✅ Đăng nhập Email/Password → Firebase Auth
- ✅ Đăng nhập Google OAuth
- ✅ Logout + Redirect
- ✅ Header hiển thị User / Logout button
- ✅ Guard bảo vệ route (chưa login → /login)

### 2️⃣ **CRUD FIRESTORE** (Yêu cầu 3)
- ✅ **CREATE**: Modal thêm sản phẩm (tên → auto fields)
- ✅ **READ**: Danh sách items reactive (`collectionData`)
- ✅ **UPDATE**: Modal sửa 20+ fields (auto-tính profit)
- ✅ **DELETE**: Confirm dialog → deleteDoc
- ✅ Validation: tên không rỗng
- ✅ Toast: success/error message

### 3️⃣ **CRUD REST API** (Yêu cầu 7)
- ✅ **GET** `/api/items` → ItemNode list
- ✅ **POST** `/api/insert` → thêm item (validate backend)
- ✅ **PUT** `/api/items/{id}` → sửa item
- ✅ **DELETE** `/api/items/{id}` → xóa item
- ✅ Validation: id/name required, price/quantity ≥ 0, rating 0-5
- ✅ Persistent data: `Server/data/items.json`

### 4️⃣ **FILTER & SEARCH** (Yêu cầu 2, 6)
**Home (Firestore):**
- Search: tên, SKU, brand, description
- Filter: category, brand, status, price range, rating min
- Phân trang: 5/10/20/50 items/page
- Sync query params → URL bookmark

**ItemNode (REST):**
- Search: id, name
- Filter: status, category, price range
- Phân trang: client-side slice

### 5️⃣ **TRẠNG THÁI MÀU SẮC** (Yêu cầu 2)
- Badge `bg-danger` (đỏ) = Hết hàng
- Badge `bg-success` (xanh) = Còn hàng
- Badge `bg-secondary` (xám) = Ngừng bán
- Badge `bg-warning` = Nổi bật (⭐)
- Badge `bg-info` = Tags
- **Không dùng text mô tả**

### 6️⃣ **VALIDATION FORM** (Yêu cầu 4)
**Register form:**
- Email: required, valid format
- Password: required, minLength(6)
- Confirm: mustMatch password
- Phone: pattern regex
- Display Name: required, minLength(2)
- Terms: requiredTrue

**Login form:**
- Email: required, email
- Password: required

**Insert item form:**
- ID: required, minLength(4)
- Name: required
- Price: min(0)
- Quantity: min(0)
- Rating: 0-5

### 7️⃣ **DATABASE**
**Firestore (Cloud):**
- Collection: `items` (CRUD home)
- Collection: `users/{uid}` (profile register)

**REST API (Node.js):**
- In-memory → `Server/data/items.json` (persistent)

---

## 🔄 LUỒNG DỮ LIỆU VÀ TƯƠNG TÁC GIỮA CÁC FILE

### **SCENARIO 1: REGISTER + LOGIN + VIEW HOME**

```
1. User vào trang /register
   ↓
2. Register.component.ts
   ├─ FormBuilder: displayName, email, password, ConfirmPassword, ...
   ├─ Validators: required, email, minLength(6), mustMatch
   └─ (click) createUser()
      ├─ Auth1.CreateAccount(email, password) [Firebase Auth]
      │  └─ createUserWithEmailAndPassword
      │
      ├─ updateProfile(user, {displayName})
      │
      └─ Firestore.setDoc(users/{uid}, {...profile})
         └─ Lưu vào collection users
   ↓
3. Router.navigate(['/login'])

4. User vào /login
   ├─ Login.component.ts
   ├─ FormGroup: email, password
   ├─ Validators: required, email
   └─ (click) submitLogin()
      ├─ Auth1.login(email, password, returnUrl)
      │  └─ signInWithEmailAndPassword
      │
      └─ authState() → emit user object
         └─ Auth1.userSignal.set(user)
   ↓
5. Header hiển thị user
   ├─ *ngIf="authService.currentUser() as user"
   └─ Xin Chào, {{ user.displayName || user.email }}

6. User navigate đến /home
   ├─ Guard kiểm tra: authState.pipe(take(1), map(...))
   ├─ Nếu user null → redirect /login
   └─ Nếu user exist → cho vào home
   ↓
7. HomeComponent
   ├─ constructor: collectionData(items) → Observable
   ├─ subscribe → this.allItems = data
   ├─ applyFilters() → filteredItems
   ├─ updatePagination() → paginatedItems
   └─ Bind to template
      ├─ *ngFor="let item of paginatedItems"
      ├─ *ngIf="filterCategory" → loop categories
      └─ [class]="item.status === 'out-of-stock' ? 'badge bg-danger' : ..."
```

### **SCENARIO 2: THÊM SẢN PHẨM (FIRESTORE)**

```
1. Home.component
   ├─ (click)="showPopup = true"
   └─ Modal popup
      ├─ Input: newItemName
      └─ (click)="addItem(newItemName)"
      ↓
2. addItem(itemName)
   ├─ Validate: if (!itemName?.trim()) → alert
   ├─ Create newItem object (20+ fields, default values)
   │  └─ createdAt: Timestamp.now()
   ├─ collection(firestore, 'items')
   ├─ addDoc(collection, newItem)
   └─ successMessage = "Thêm thành công!"
      ↓
3. Firestore trigger → collectionData update
   ├─ Observable emit new array
   ├─ Subscribe callback:
   │  ├─ this.allItems = data
   │  ├─ applyFilters()
   │  └─ cdr.detectChanges()
   └─ UI tự render thêm row mới
```

### **SCENARIO 3: SỬA SẢN PHẨM (FIRESTORE)**

```
1. Home.component
   ├─ Button: (click)="startEdit(item)"
   ├─ this.editMode = true
   └─ this.editingItem = {...item} (deep copy)
      ↓
2. Modal form 20+ fields
   ├─ [(ngModel)]="editingItem.name", ...
   └─ (click)="saveEdit()"
      ↓
3. saveEdit()
   ├─ Validate: if (!editingItem.name?.trim()) → error
   ├─ Auto-tính: profit = price - cost
   ├─ doc(firestore, 'items', editingItem.docid)
   ├─ updateDoc(docRef, updateData)
   │  └─ updatedAt: Timestamp.now()
   └─ successMessage = "Cập nhật thành công!"
      ↓
4. Firestore trigger → collectionData update
   └─ UI tự update row
```

### **SCENARIO 4: XÓA SẢN PHẨM (FIRESTORE)**

```
1. Home.component
   ├─ Button: (click)="deleteItem(item.docid)"
   └─ Confirm dialog
      ↓
2. deleteItem(docid)
   ├─ if (!confirm(...)) return
   ├─ doc(firestore, 'items', docid)
   ├─ deleteDoc(docRef)
   └─ successMessage = "Xóa thành công!"
      ↓
3. Firestore trigger → collectionData update
   └─ UI tự xóa row
```

### **SCENARIO 5: FILTER & SEARCH (HOME)**

```
1. User nhập search / chọn dropdown filter
   ├─ (input)="onSearchInput()" → debounce 300ms
   ├─ (change)="applyFiltersAndSync()"
   └─ Gọi applyFilters()
      ↓
2. applyFilters()
   ├─ let filtered = [...allItems]
   ├─ if (searchQuery) → filter name/sku/brand/description
   ├─ if (filterCategory) → filter by category
   ├─ if (filterMinPrice) → filter >= minPrice
   ├─ ... (5 loại filter khác)
   ├─ this.filteredItems = filtered
   ├─ this.currentPage = 1
   └─ updatePagination()
      ↓
3. updatePagination()
   ├─ start = (currentPage - 1) * pageSize
   ├─ end = start + pageSize
   └─ this.paginatedItems = filteredItems.slice(start, end)
      ↓
4. syncQueryParams()
   ├─ const params = {
   │    q: searchQuery,
   │    cat: filterCategory,
   │    minP: filterMinPrice,
   │    ...
   │  }
   └─ router.navigate([], {queryParams: params})
      └─ URL thay đổi: /home?q=iphone&cat=smartphones
      ↓
5. Template render
   ├─ *ngFor="let item of paginatedItems"
   ├─ Pagination buttons: *ngFor="let p of pageNumbers"
   └─ [disabled]="currentPage === 1" (prev button)
```

### **SCENARIO 6: CRUD REST API (ITEM-NODE)**

```
1. User vào /items
   ├─ ItemNode.ngOnInit()
   ├─ load()
   │  ├─ ItemService.getItems()
   │  │  └─ http.get('http://localhost:8000/api/items')
   │  ├─ subscribe({next: (items) => {...}})
   │  └─ Server GET /api/items
   │     ├─ readItems() → fs.readFileSync('data/items.json')
   │     └─ res.json(items)
   ├─ this.items = items
   ├─ applyFilter()
   └─ Render table
      ↓
2. User (click) "Thêm Item" → navigate /insert
   ├─ InsertItem.component.ts
   ├─ FormGroup: id, name, price, quantity, status
   ├─ Validators: id required, minLength(4); name required; price min(0)
   └─ (click)="SubmitInsert()"
      ├─ ItemService.insertItem(item)
      │  └─ http.post('http://localhost:8000/api/insert', item)
      │
      └─ Server POST /api/insert
         ├─ Validation: id, name required; price ≥ 0; rating 0-5
         ├─ Check duplicate ID
         ├─ items.push(newItem)
         ├─ saveItems(items) → fs.writeFileSync('data/items.json', ...)
         └─ res.status(201).json(newItem)
      ↓
      ├─ subscribe({next: (data) => {...}})
      ├─ this.successMessage = 'Item inserted successfully.'
      ├─ refreshService.triggerRefresh()
      │  └─ Emit event → ItemNode reload
      └─ this.router.navigate(['/items'])
         ↓
3. ItemNode.load() gọi lại
   ├─ ItemService.getItems()
   └─ refresh danh sách

4. User (click) "Sửa" item
   ├─ startEdit(item)
   ├─ editFrm.patchValue({...item})
   ├─ Modal edit form
   └─ (click) "Save"
      ├─ ItemService.updateItem(id, {...})
      │  └─ http.put('http://localhost:8000/api/items/{id}', {...})
      │
      └─ Server PUT /api/items/:id
         ├─ Validation: name required, price ≥ 0
         ├─ Find item by id
         ├─ Update fields
         ├─ items[idx] = updatedItem
         ├─ saveItems(items) → fs.writeFileSync
         └─ res.json(updatedItem)

5. User (click) "Xóa" item
   ├─ if (!confirm(...)) return
   ├─ ItemService.deleteItem(id)
   │  └─ http.delete('http://localhost:8000/api/items/{id}')
   │
   └─ Server DELETE /api/items/:id
      ├─ Find item by id
      ├─ items.splice(idx, 1)
      ├─ saveItems(items)
      └─ res.json({success: true, removed: {...}})
      ↓
   ├─ subscribe({next: () => {...}})
   └─ this.load() → refresh danh sách
```

---

## 💻 CÁC FILE QUAN TRỌNG VÀ CODE SNIPPET

### **FILE 1: app.config.ts** (Firebase setup)
```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from "@angular/fire/app";
import { getAuth, provideAuth } from "@angular/fire/auth";
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getDatabase, provideDatabase } from '@angular/fire/database';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { provideHttpClient, withFetch } from '@angular/common/http';


export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),

    // Firebase setup
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideDatabase(() => getDatabase()),
    provideStorage(() => getStorage()),

    // HTTP client
    provideHttpClient(withFetch()),
  ]
};
```

### **FILE 2: services/auth1.ts** (Authentication)
```typescript
@Injectable({ providedIn: 'root' })
export class Auth1 {
  fauth = inject(Auth);
  router = inject(Router);

  // ⭐ Signal quản lý user state
  private userSignal = signal<User | null>(null);
  public currentUser = this.userSignal.asReadonly();
  public isAuthenticated = computed(() => !!this.currentUser());

  constructor() {
    afterNextRender(() => {
      authState(this.fauth).subscribe((user) => {
        this.userSignal.set(user);
      });
    });
  }

  async CreateAccount(email: string, password: string) {
    return await createUserWithEmailAndPassword(this.fauth, email, password);
  }

  async login(email: string, password: string, returnUrl?: string) {
    const result = await signInWithEmailAndPassword(this.fauth, email, password);
    if (returnUrl) {
      this.router.navigateByUrl(returnUrl);
    } else {
      this.router.navigate(['/home']);
    }
    return result;
  }

  async loginWithGoogle(returnUrl?: string) {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(this.fauth, provider);
    if (returnUrl) {
      this.router.navigateByUrl(returnUrl);
    } else {
      this.router.navigate(['/home']);
    }
  }

  async logout() {
    await signOut(this.fauth);
    this.router.navigate(['/register']);
  }
}
```

### **FILE 3: auth1-guard.ts** (Route Protection)
```typescript
export const auth1Guard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  return authState(auth).pipe(
    take(1), // ⭐ QUAN TRỌNG: tránh Observable treo
    map(user => {
      if (!!user) {
        return true;
      } else {
        return router.createUrlTree(['/login'], { 
          queryParams: { returnUrl: state.url } // ⭐ Lưu URL để quay lại
        });
      }
    })
  );
};
```

### **FILE 4: app.routes.ts** (Routing)
```typescript
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, canActivate: [auth1Guard] },
  { path: 'login', component: Login },
  { path: 'items', component: ItemNode, canActivate: [auth1Guard] },
  { path: 'insert', component: InsertItem, canActivate: [auth1Guard] },
  { path: 'register', component: Register },
  { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [auth1Guard] },
  { path: 'profile', loadComponent: () => import('./profile/profile').then(m => m.ProfileComponent), canActivate: [auth1Guard] },
  { path: 'product/:id', loadComponent: () => import('./product-detail/product-detail').then(m => m.ProductDetailComponent), canActivate: [auth1Guard] },
  { path: '**', redirectTo: '/login' }
];
```

### **FILE 5: register/register.ts** (Form Validation)
```typescript
@Component({...})
export class Register {
  fb = inject(FormBuilder);
  auth1 = inject(Auth1);
  firestore = inject(Firestore);
  router = inject(Router);

  frmRegister = this.fb.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[0-9+\-\s]{8,20}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    ConfirmPassword: ['', [Validators.required]],
    acceptTerms: [false, [Validators.requiredTrue]],
    // ... 10+ more fields
  }, { validators: mustMatch('password', 'ConfirmPassword') }); // ⭐ Custom validator

  async createUser() {
    if (this.frmRegister.invalid) {
      this.errorMessage = 'Please fix validation errors.';
      return;
    }

    try {
      // 1. Create Firebase Auth
      const result = await this.auth1.CreateAccount(this.email, this.password);
      
      // 2. Update display name
      await updateProfile(result.user, { displayName: this.displayName });
      
      // 3. Save profile to Firestore
      const userDoc = doc(this.firestore, 'users', result.user.uid);
      await setDoc(userDoc, {
        uid: result.user.uid,
        email: this.email,
        displayName: this.displayName,
        phone: this.phone || null,
        createdAt: Timestamp.now()
      }, { merge: true });

      this.router.navigate(['/login']);
    } catch (err: any) {
      this.errorMessage = err?.message || 'Registration failed.';
    }
  }
}
```

### **FILE 6: home/home.ts** (CRUD Firestore + Filter)
```typescript
@Component({...})
export class HomeComponent {
  firestore = inject(Firestore);
  cdr = inject(ChangeDetectorRef);
  router = inject(Router);
  route = inject(ActivatedRoute);

  allItems: any[] = [];
  filteredItems: any[] = [];
  paginatedItems: any[] = [];

  // Filter properties
  searchQuery = '';
  filterCategory = '';
  filterBrand = '';
  filterStatus = '';
  filterMinPrice: number | null = null;
  filterMaxPrice: number | null = null;
  filterMinRating: number | null = null;

  // Pagination
  currentPage = 1;
  pageSize = 10;
  pageSizes = [5, 10, 20, 50];

  // Edit mode
  editMode = false;
  editingItem: any = null;

  // UI
  showPopup = false;
  newItemName = '';
  isSubmitting = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  get categories(): string[] {
    return [...new Set(this.allItems.map(i => i.category).filter(c => c))];
  }

  get brands(): string[] {
    return [...new Set(this.allItems.map(i => i.brand).filter(b => b))];
  }

  get totalPages(): number {
    return Math.ceil(this.filteredItems.length / this.pageSize);
  }

  get pageNumbers(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  constructor() {
    const aCollection = collection(this.firestore, 'items');
    this.items = collectionData(aCollection, { idField: 'docid' });

    this.items.subscribe(data => {
      this.allItems = data || [];
      this.applyFilters();
      this.cdr.detectChanges();
    });
  }

  applyFilters(): void {
    let filtered = [...this.allItems];

    // Search text
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.sku?.toLowerCase().includes(q) ||
        item.brand?.toLowerCase().includes(q)
      );
    }

    // Filter by category
    if (this.filterCategory) {
      filtered = filtered.filter(item => item.category === this.filterCategory);
    }

    // Filter by brand
    if (this.filterBrand) {
      filtered = filtered.filter(item => item.brand === this.filterBrand);
    }

    // Filter by status
    if (this.filterStatus) {
      filtered = filtered.filter(item => item.status === this.filterStatus);
    }

    // Filter by price range
    if (this.filterMinPrice !== null && this.filterMinPrice >= 0) {
      filtered = filtered.filter(item => (item.price || 0) >= this.filterMinPrice!);
    }
    if (this.filterMaxPrice !== null && this.filterMaxPrice >= 0) {
      filtered = filtered.filter(item => (item.price || 0) <= this.filterMaxPrice!);
    }

    // Filter by rating
    if (this.filterMinRating !== null && this.filterMinRating > 0) {
      filtered = filtered.filter(item => (item.rating || 0) >= this.filterMinRating!);
    }

    this.filteredItems = filtered;
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedItems = this.filteredItems.slice(start, end);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  changePageSize(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagination();
  }

  // CRUD Operations
  async addItem(itemName: string) {
    if (!itemName || itemName.trim() === '') {
      alert('Vui lòng nhập tên sản phẩm!');
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const newItem = {
        name: itemName,
        description: '',
        price: 0,
        quantity: 0,
        status: 'in-stock',
        category: '',
        brand: '',
        sku: '',
        imageUrl: '',
        originalPrice: 0,
        discount: 0,
        supplier: '',
        cost: 0,
        profit: 0,
        minStock: 0,
        maxStock: 0,
        warehouse: '',
        viewCount: 0,
        soldCount: 0,
        rating: 0,
        reviewCount: 0,
        tags: [],
        featured: false,
        available: true,
        createdAt: Timestamp.now()
      };

      const aCollection = collection(this.firestore, 'items');
      await addDoc(aCollection, newItem);

      this.successMessage = 'Thêm sản phẩm thành công!';
      this.showPopup = false;
      this.newItemName = '';

      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      this.errorMessage = 'Lỗi khi thêm sản phẩm!';
    } finally {
      this.isSubmitting = false;
    }
  }

  async deleteItem(docid: string) {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const aCollection = collection(this.firestore, 'items');
      const docRef = doc(aCollection, docid);
      await deleteDoc(docRef);

      this.successMessage = 'Xóa sản phẩm thành công!';

      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      this.errorMessage = 'Lỗi khi xóa sản phẩm!';
    } finally {
      this.isSubmitting = false;
    }
  }

  startEdit(item: any) {
    this.editMode = true;
    this.editingItem = JSON.parse(JSON.stringify(item)); // Deep copy
    if (!this.editingItem.tags) {
      this.editingItem.tags = [];
    }
    this.errorMessage = null;
  }

  async saveEdit() {
    if (!this.editingItem.name?.trim()) {
      this.errorMessage = 'Tên sản phẩm không được để trống!';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const aCollection = collection(this.firestore, 'items');
      const docRef = doc(aCollection, this.editingItem.docid);

      // Auto-calculate profit
      const price = Number(this.editingItem.price) || 0;
      const cost = Number(this.editingItem.cost) || 0;
      const profit = price - cost;

      const updateData = {
        name: this.editingItem.name.trim(),
        description: this.editingItem.description || '',
        price: price,
        quantity: Number(this.editingItem.quantity) || 0,
        status: this.editingItem.status || 'in-stock',
        category: this.editingItem.category || '',
        brand: this.editingItem.brand || '',
        sku: this.editingItem.sku || '',
        imageUrl: this.editingItem.imageUrl || '',
        originalPrice: Number(this.editingItem.originalPrice) || 0,
        discount: Number(this.editingItem.discount) || 0,
        supplier: this.editingItem.supplier || '',
        cost: cost,
        profit: profit,
        minStock: Number(this.editingItem.minStock) || 0,
        maxStock: Number(this.editingItem.maxStock) || 0,
        warehouse: this.editingItem.warehouse || '',
        viewCount: Number(this.editingItem.viewCount) || 0,
        soldCount: Number(this.editingItem.soldCount) || 0,
        rating: Number(this.editingItem.rating) || 0,
        reviewCount: Number(this.editingItem.reviewCount) || 0,
        tags: Array.isArray(this.editingItem.tags) ? this.editingItem.tags : [],
        featured: Boolean(this.editingItem.featured),
        available: this.editingItem.available !== false,
        updatedAt: Timestamp.now()
      };

      await updateDoc(docRef, updateData);

      this.successMessage = 'Cập nhật sản phẩm thành công!';
      this.cancelEdit();

      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      this.errorMessage = 'Lỗi cập nhật: ' + (error as any).message;
    } finally {
      this.isSubmitting = false;
    }
  }

  cancelEdit() {
    this.editMode = false;
    this.editingItem = null;
    this.errorMessage = null;
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.filterCategory = '';
    this.filterBrand = '';
    this.filterStatus = '';
    this.filterMinPrice = null;
    this.filterMaxPrice = null;
    this.filterMinRating = null;
    this.applyFilters();
  }

  onSearchInput(): void {
    if (this.searchDebounce) {
      clearTimeout(this.searchDebounce);
    }
    this.searchDebounce = setTimeout(() => {
      this.applyFilters();
    }, 300);
  }
}
```

### **FILE 7: Server/index.js** (Node.js Backend)
```javascript
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data', 'items.json');

// Helper functions
function readItems() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
    return [];
  } catch (err) {
    console.error('Error reading items.json:', err);
    return [];
  }
}

function saveItems(items) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf-8');
    console.log('✅ Data saved to items.json');
    return true;
  } catch (err) {
    console.error('❌ Error saving items.json:', err);
    return false;
  }
}

// GET all items
app.get('/api/items', (req, res) => {
  const items = readItems();
  res.json(items);
});

// POST insert item
app.post('/api/insert', (req, res) => {
  const body = req.body;
  let items = readItems();

  // Validation
  if (!body || !body.id || !body.name) {
    return res.status(400).json({ error: 'id and name are required' });
  }

  if (body.price && (isNaN(body.price) || body.price < 0)) {
    return res.status(400).json({ error: 'price must be a positive number' });
  }

  if (body.quantity && (isNaN(body.quantity) || body.quantity < 0)) {
    return res.status(400).json({ error: 'quantity must be a positive number' });
  }

  if (body.rating && (isNaN(body.rating) || body.rating < 0 || body.rating > 5)) {
    return res.status(400).json({ error: 'rating must be between 0 and 5' });
  }

  if (items.find(i => i.id === body.id)) {
    return res.status(400).json({ error: 'Item with this ID already exists' });
  }

  const newItem = {
    id: body.id,
    name: body.name,
    description: body.description || '',
    price: Number(body.price) || 0,
    quantity: Number(body.quantity) || 0,
    status: body.status || 'in-stock',
    category: body.category || '',
    brand: body.brand || '',
    sku: body.sku || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  items.push(newItem);
  saveItems(items);
  res.status(201).json(newItem);
});

// PUT update item
app.put('/api/items/:id', (req, res) => {
  const id = req.params.id;
  const body = req.body;
  let items = readItems();

  if (!body || !body.name) {
    return res.status(400).json({ error: 'name is required' });
  }

  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });

  const updatedItem = {
    ...items[idx],
    name: body.name,
    description: body.description || items[idx].description,
    price: body.price !== undefined ? Number(body.price) : items[idx].price,
    quantity: body.quantity !== undefined ? Number(body.quantity) : items[idx].quantity,
    status: body.status || items[idx].status,
    updatedAt: new Date().toISOString()
  };

  items[idx] = updatedItem;
  saveItems(items);
  res.json(updatedItem);
});

// DELETE item
app.delete('/api/items/:id', (req, res) => {
  const id = req.params.id;
  let items = readItems();

  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });

  const removed = items.splice(idx, 1);
  saveItems(items);
  res.json({ success: true, removed: removed[0] });
});

app.listen(8000, () => {
  console.log('🚀 Server started on http://localhost:8000');
});
```

---

## ❓ CÁC CÂU HỎI GIẢNG VIÊN CÓ THỂ HỎI + CÁCH TRẢ LỜI

### **Q1: Project bạn có những chức năng gì?**
**Trả lời:**
> Project em là ứng dụng quản lý sản phẩm kho. Có 7 chức năng chính:
> 1. **Authentication**: Tạo tài khoản, đăng nhập email/Google, logout (Firebase)
> 2. **CRUD Firestore**: Thêm/sửa/xóa/xem sản phẩm trên collection items
> 3. **CRUD REST API**: Thêm/sửa/xóa/xem sản phẩm qua Node.js backend
> 4. **Filter & Search**: Lọc theo 7 tiêu chí (name, category, brand, status, price, rating) + phân trang
> 5. **Validation**: Form validation (email, password, required fields)
> 6. **Trạng thái màu**: Hiển thị hết hàng/còn hàng bằng badge màu (không text)
> 7. **Responsive UI**: Bootstrap responsive layout

---

### **Q2: Các file trong project tương tác với nhau như thế nào?**
**Trả lời:**
> Hệ thống hoạt động theo 3 tầng:
> 
> **Tầng 1 - Services** (Logic xử lý):
> - `auth1.ts`: Quản lý Firebase Auth + Signal (user state)
> - `item.ts`: Call REST API GET/POST/PUT/DELETE
> 
> **Tầng 2 - Components** (UI):
> - `login.ts`: Form đăng nhập + gọi auth1.login()
> - `register.ts`: Form tạo tài khoản + gọi auth1.CreateAccount() + lưu Firestore
> - `home.ts`: Hiển thị items từ Firestore, CRUD, filter, phân trang
> - `item-node.ts`: Hiển thị items từ REST API, CRUD, filter
> 
> **Tầng 3 - Database**:
> - Firestore: Collections `items`, `users`
> - Node.js Server: In-memory → JSON file (`data/items.json`)
> 
> **Luồng:**
> 1. User login → auth1.login() → Firebase Auth → authState emit
> 2. Header inject auth1 → *ngIf authService.currentUser() → hiển thị user
> 3. Guard kiểm tra authState → nếu null → redirect /login
> 4. Home component subscribe collectionData → items$ → ngFor paginatedItems
> 5. User filter → applyFilters() → filteredItems → updatePagination() → UI update

---

### **Q3: Giải thích validation trong project?**
**Trả lời:**
> Có 2 lớp validation:
> 
> **Frontend (Reactive Forms)**:
> - Email: `Validators.required`, `Validators.email`
> - Password: `Validators.required`, `Validators.minLength(6)`
> - Custom: `mustMatch` validator (password === confirm password)
> - Price/Quantity: `Validators.min(0)`
> - Rating: 0-5 custom logic
> 
> **Backend (Node.js)**:
> - POST /insert: id, name required; price ≥ 0; rating 0-5; check duplicate ID
> - PUT /items/:id: name required; price ≥ 0
> - DELETE: check item exists
> 
> **UI Feedback**:
> - Form control `.invalid` && `.touched` → red border
> - Error message display: `<small class="text-danger">`
> - Toast notification: `successMessage` / `errorMessage`

---

### **Q4: Filter & Search hoạt động sao?**
**Trả lời:**
> **Client-side logic:**
> 1. User nhập text hoặc chọn filter dropdown
> 2. Gọi `applyFilters()`:
>    - Bắt đầu từ `allItems` (toàn bộ)
>    - Loop qua 7 điều kiện (search text, category, brand, status, price min/max, rating)
>    - Dùng `filter()` để lọc → `filteredItems`
> 3. Gọi `updatePagination()`:
>    - Slice mảng theo `currentPage` × `pageSize` → `paginatedItems`
> 4. Gọi `syncQueryParams()`:
>    - Đưa filter vào URL query params (vd: `/home?q=iphone&cat=smartphones`)
>    - User có thể bookmark hoặc share link đã filter
> 5. Render `paginatedItems` vào table

---

### **Q5: Phân trang hoạt động thế nào?**
**Trả lời:**
> **Client-side pagination:**
> ```
> totalPages = Math.ceil(filteredItems.length / pageSize)
> currentPage = 1 (user click page button → update)
> paginatedItems = filteredItems.slice(start, end)
> ```
> Ví dụ: 25 items, pageSize=10
> - Page 1: items[0:10]
> - Page 2: items[10:20]
> - Page 3: items[20:25]
> 
> UI có:
> - Dropdown chọn page size (5/10/20/50)
> - Nút Previous/Next
> - Nút page number (1, 2, 3, ...)

---

### **Q6: Tại sao dùng Signal thay vì Observable?**
**Trả lời:**
> **Signal** (mới ở Angular):
> - Đơn giản hơn Observable (không cần subscribe)
> - Tự động trigger change detection (quicker UI update)
> - Dùng `.asReadonly()` để prevent mutation
> - Phù hợp cho state management đơn giản
> 
> **Observable** (RxJS):
> - Dùng cho async streams (HTTP, Firebase authState, collectionData)
> - Linh hoạt hơn (map, filter, switchMap, ...)
> 
> Em dùng **Signal cho currentUser state** (đơn giản), **Observable cho HTTP/Firestore** (async streams)

---

### **Q7: Guard hoạt động thế nào?**
**Trả lời:**
> **Guard logic:**
> 1. User navigate tới protected route (vd: /home)
> 2. Guard intercept: kiểm tra `authState(auth)`
> 3. Nếu user null → redirect `/login` + lưu `returnUrl` vào query param
> 4. Nếu user exist → cho vào component
> 
> **QUAN TRỌNG**: Dùng `take(1)` để Observable tự complete sau 1 giá trị
> - Nếu không có `take(1)`, Guard sẽ treo mãi không cho vào
> 
> **Return URL**:
> - User cố gắng vào /home (chưa login) → redirect /login?returnUrl=%2Fhome
> - User login thành công → redirect lại /home (thay vì default /home)

---

### **Q8: Firestore vs REST API, sao em dùng cả 2?**
**Trả lời:**
> **Yêu cầu đề bài**:
> - Yêu cầu 3: CRUD Firebase
> - Yêu cầu 7: CRUD Node.js REST API
> 
> **Firestore** (Home component):
> - Real-time: `collectionData()` tự động subscribe thay đổi
> - NoSQL: Flexible schema
> - Lưu vô thời hạn
> 
> **REST API** (ItemNode component):
> - Kinh điển: GET/POST/PUT/DELETE
> - Backend control: Validation ở server
> - In-memory → JSON file (persistent)
> 
> **Thực tế**:
> - Em dùng Firestore cho production (real-time, cloud-hosted)
> - Dùng REST API để demo backend skills (Node.js, CRUD, validation)

---

### **Q9: Persistent data là gì?**
**Trả lời:**
> **Trước**: In-memory (dữ liệu mất khi restart server)
> **Sau**: File JSON (`Server/data/items.json`)
> 
> **Cách hoạt động**:
> 1. Server startup: `readItems()` → fs.readFileSync
> 2. User POST/PUT/DELETE: `saveItems()` → fs.writeFileSync (ghi file)
> 3. Khi restart: dữ liệu vẫn trong file, không mất
> 
> **Lợi ích**:
> - Simple: Không cần database ngoài (MongoDB, PostgreSQL)
> - Demo dễ: Chỉ cần Node.js
> - Production: Thay `fs.writeFileSync` → MongoDB insert/update

---

### **Q10: Làm sao hiển thị trạng thái mà không dùng text?**
**Trả lời:**
> Dùng **Bootstrap badge** + **[class] binding**:
> ```html
> <span [class]="item.status === 'out-of-stock' ? 'badge bg-danger' : 'badge bg-success'">
>   {{ item.status === 'out-of-stock' ? 'Hết hàng' : 'Còn hàng' }}
> </span>
> ```
> 
> **Màu sắc**:
> - `bg-danger` (đỏ) = Hết hàng
> - `bg-success` (xanh) = Còn hàng
> - `bg-secondary` (xám) = Ngừng bán
> - `bg-warning` (vàng) = Nổi bật
> 
> **Không dùng text mô tả**, user nhìn màu → biết status ngay

---

### **Q11: Tại sao dùng Standalone Component?**
**Trả lời:**
> **Standalone** (Angular 14+):
> - Không cần NgModule
> - Mỗi component tự import dependencies
> - Giảm boilerplate
> - Routing simple hơn
> 
> **Ví dụ**:
> ```typescript
> @Component({
>   standalone: true,
>   imports: [CommonModule, ReactiveFormsModule, RouterLink],
>   template: '...'
> })
> export class MyComponent { }
> ```

---

### **Q12: Custom validator mustMatch?**
**Trả lờI:**
> **Dùng để**: Check 2 field (password, confirm password) có giá trị giống nhau không
> 
> **Cách hoạt động**:
> ```typescript
> export function mustMatch(controlName: string, matchingControlName: string) {
>   return (formGroup: AbstractControl) => {
>     const control = formGroup.get(controlName);
>     const matchingControl = formGroup.get(matchingControlName);
> 
>     if (control?.value !== matchingControl.value) {
>       matchingControl.setErrors({ mustMatch: true });
>       return { mustMatch: true };
>     } else {
>       matchingControl.setErrors(null);
>       return null;
>     }
>   };
> }
> 
> // Dùng trong FormGroup
> frmRegister = this.fb.group({
>   password: ['', [Validators.required]],
>   ConfirmPassword: ['', [Validators.required]]
> }, { validators: mustMatch('password', 'ConfirmPassword') });
> ```
> 
> **UI Feedback**:
> ```html
> <small *ngIf="frmRegister.hasError('mustMatch')" class="text-danger">
>   Passwords do not match.
> </small>
> ```

---

### **Q13: Lazy loading routes?**
**Trả lời:**
> **Lazy loading**: Không load component khi app start, chỉ load khi user navigate
> 
> **Ví dụ**:
> ```typescript
> {
>   path: 'dashboard',
>   loadComponent: () => import('./dashboard/dashboard')
>     .then(m => m.DashboardComponent),
>   canActivate: [auth1Guard]
> }
> ```
> 
> **Lợi ích**:
> - Bundle size nhỏ hơn
> - App load nhanh hơn
> - Chỉ download code khi cần

---

### **Q14: Debounce search?**
**Trả lời:**
> **Vấn đề**: User nhập từng ký tự, mỗi ký tự trigger filter → lag
> 
> **Giải pháp**: Debounce 300ms
> ```typescript
> private searchDebounce: any;
> 
> onSearchInput(): void {
>   if (this.searchDebounce) {
>     clearTimeout(this.searchDebounce);
>   }
>   this.searchDebounce = setTimeout(() => {
>     this.applyFilters();
>   }, 300);
> }
> ```
> 
> **Kết quả**:
> - User nhập "iphone" (6 ký tự)
> - Chỉ filter 1 lần (sau 300ms người dùng dừng nhập)
> - Không filter 6 lần

---

### **Q15: Timestamp Firestore?**
**Trả lời:**
> **Firestore Timestamp** (bảo đảm đồng bộ server):
> ```typescript
> import { Timestamp } from '@angular/fire/firestore';
> 
> createdAt: Timestamp.now()  // Server timestamp
> updatedAt: Timestamp.now()
> 
> // Hiển thị:
> {{ item.createdAt.toDate() | date:'short' }}
> ```
> 
> **Lợi ích**:
> - Server-side timestamp (tránh client clock bias)
> - Tự động sync
> - Consistent across users

---

## 🚀 CÁCH DEMO PROJECT

### **Step 1: Chuẩn bị môi trường**
```bash
# Terminal 1: Start Node.js server
cd Server
npm install
node index.js
# Output: 🚀 Server started on http://localhost:8000

# Terminal 2: Start Angular app
cd ProjectVDB
npm install
ng serve
# Output: ⚡ Build successful
# localhost:4200
```

### **Step 2: Register + Login**
1. Mở `localhost:4200` → redirect `/register`
2. Điền form (displayName, email, password, confirm)
3. (click) Create Account
4. Kiểm tra Firestore `users` collection
5. Navigate `/login`
6. Điền email/password → (click) Login
7. Kiểm tra header: "Xin Chào, [displayName]" + Logout button
8. (click) Logout → redirect `/register`

### **Step 3: CRUD Firestore (Home)**
1. Navigate `/home` (Guard kiểm tra login)
2. (click) "Thêm Item" → Modal → nhập tên → Thêm
3. Kiểm tra Firestore `items` collection → item mới
4. Filter theo category/brand/status/price/rating
5. (click) "Sửa" → Modal 20+ fields → Save
6. Kiểm tra Firestore → item updated + timestamp
7. (click) "Xóa" → Confirm → Check Firestore
8. Test Pagination: chọn page size, chuyển page

### **Step 4: CRUD REST API (ItemNode)**
1. Navigate `/items` (call GET `/api/items`)
2. Kiểm tra danh sách items từ `data/items.json`
3. Navigate `/insert` → Form → Thêm item
4. Server console: "POST /api/insert" → kiểm tra `data/items.json`
5. Refresh `/items` → item mới hiển thị
6. Edit, Delete test tương tự

### **Step 5: Filter & Search**
1. Home: Nhập search text "iphone" → items filter real-time
2. Chọn dropdown category → filter lại
3. Nhập price min=500, max=1000 → filter
4. Kiểm tra URL: `/home?q=iphone&cat=smartphones&minP=500`
5. ItemNode: Filter status, category, price range
6. Test pagination: 5 items/page → next/prev

---

## 📝 QUICK CHECKLIST TRƯỚC KHI DEMO

- [ ] Chạy server: `node index.js` (port 8000)
- [ ] Chạy Angular: `ng serve` (port 4200)
- [ ] Firestore project setup (auth + collections)
- [ ] Test register: Tạo tài khoản → check Firestore users
- [ ] Test login: Email/password + Google (nếu config)
- [ ] Test CRUD Firestore: Thêm/sửa/xóa items
- [ ] Test CRUD REST: Thêm/sửa/xóa via ItemNode
- [ ] Test filter: Search, dropdown filters, price range
- [ ] Test pagination: Page size, navigate pages
- [ ] Test guard: Chưa login → redirect /login
- [ ] Test header: Hiển thị user, logout
- [ ] Test validation: Form errors, required fields
- [ ] Chuẩn bị giải thích 15 câu hỏi trên

---

## 🎓 GHI NHỚ QUAN TRỌNG

1. **Giảng viên sẽ hỏi về kiến trúc** → Trả lời chiến lược trước (architecture overview)
2. **Nếu hỏi cụ thể code** → Chỉ file + giải thích logic từng dòng
3. **Nếu hỏi "Tại sao?"** → Giải thích benefit (performance, maintainability, ...)
4. **Guard + take(1)** → Rất quan trọng, giảng viên chắc hỏi
5. **Custom validator** → Biết giải thích hàm mustMatch
6. **Firestore vs REST** → Biết lý do dùng cả 2 (yêu cầu đề bài)
7. **Filter logic** → Có thể draw flowchart để giải thích
8. **Persistent data** → File JSON vs Database (nếu hỏi)

---

**🎉 Chúc bạn demo tốt! Copy file này vào điện thoại để đọc trước khi gặp giảng viên nhé!**
