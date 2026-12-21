# LUMIÈRE BEAUTY STUDIO — Premium demo sayt

Premium kosmetologiya studiyasi uchun **frontend-only** interaktiv demo mahsulot:
asosiy sayt, bosqichma-bosqich online yozilish va kichik admin panel.

> **Muhim:** bu loyihada Supabase, backend, LocalStorage yoki SessionStorage **ishlatilmaydi**.
> Barcha ma’lumotlar `src/data/mockData.ts` da statik tarzda, yozilishlar esa React state’ida saqlanadi.
> Sahifa yangilanganda (`F5`) dastlabki demo holatiga qaytadi.

---

## Ishga tushirish

```bash
npm install
npm run dev
```

Keyin brauzerda: **http://localhost:5173**

Production build va tekshirish:

```bash
npm run build      # TypeScript tekshiruvi + production build
npm run preview    # build natijasini ko‘rish (http://localhost:4173)
```

---

## Demo admin panel

- Manzil: **http://localhost:5173/admin/login**
- Email: `admin@lumiere.uz`
- Parol: `admin123`

Login sahifasidagi **«Avtomatik kiritish»** tugmasi ma’lumotlarni o‘zi to‘ldiradi.

Admin panel imkoniyatlari:

- **Dashboard** — bugungi/jami/tasdiqlangan/kutilayotgan yozilishlar, so‘nggi yozilishlar, haftalik dinamika.
- **Yozilishlar** — qidiruv (ism/telefon), 6 xil filter, ko‘rish, tasdiqlash, bekor qilish, o‘chirish.
- **Ish jadvali** — ish kunlari, ish vaqti, tanaffus, muayyan vaqtni band qilish, butun kunni yopish.
- **Demo ma’lumotlarni tiklash** — barcha o‘zgarishlarni boshlang‘ich holatga qaytaradi.

---

## Nima ishlaydi (haqiqatan interaktiv)

| Funksiya | Tavsif |
| --- | --- |
| Online yozilish | 4 bosqich: xizmat → sana/vaqt → ma’lumotlar → tasdiqlash |
| Calendar | O‘tgan kunlar va ishlamaydigan kunlar tanlanmaydi; bo‘sh/band kunlar ajratilgan |
| Vaqt slotlari | Xizmat davomiyligi, ish vaqti, tanaffus, band vaqtlar va boshqa yozilishlar hisobga olinadi |
| Bir vaqtga ikki yozilish | Slot yaratishda ham, tasdiqlashda ham qayta tekshiriladi |
| Muvaffaqiyat modal | Booking ID, xizmat, sana, vaqt, ism, telefon va holat ko‘rsatiladi |
| Shaxsiy ma’lumotlar | Telefon maskasi `+998 (90) 123-45-67`, Zod validatsiyasi |
| Admin | Login, yozilishlarni boshqarish, jadvalni o‘zgartirish |
| Boshqa | Galereya lightbox, xizmat filteri, FAQ akkordeon, toast bildirishlar, mobil menyu, skeleton loader, confirmation dialog |

## Nima demo

- Barcha xizmatlar, narxlar, mutaxassis, sharhlar va band yozilishlar **demo ma’lumotlar**.
- Sharhlar interfeysda **«Demo sharh»** deb belgilangan, haqiqiy mijoz fikri emas.
- Yozilishlar faqat joriy sahifa-session (React state) ichida saqlanadi; **refresh qilsa tiklanadi**.
- Admin autentifikatsiyasi shartli tekshiruv — haqiqiy auth yo‘q.
- Rasmlar Unsplash’dan olinadi (internet bo‘lmaganda gradient fon ko‘rinadi).

---

## Moslashtirish

Brend nomi, tagline, telefon, Instagram, Telegram, manzil, ish vaqti, xizmatlar,
narxlar, mutaxassis va demo yozilishlar — hammasi bitta faylda:

```text
src/data/mockData.ts
```

Ranglar va tipografiya: `tailwind.config.js` hamda `src/index.css`.

---

## Loyiha tuzilmasi

```text
src/
  components/
    admin/      Admin layout, protected route
    booking/    Calendar, TimeSlots, Wizard, SuccessModal
    home/       Hero, Services, About, Gallery, Testimonials, Contact
    layout/     Header, Footer, Layout
    ui/         Button, Modal, Toast, Badge, Skeleton, Reveal va boshqalar
  context/      AppContext — butun demo holati (state)
  data/         mockData.ts — barcha demo ma’lumotlar
  lib/          booking.ts (vaqt/slot mantiq), utils.ts
  pages/        Asosiy sahifalar + admin sahifalari
  types/        TypeScript tiplari
```

Texnologiyalar: React 18, Vite 6, TypeScript, Tailwind CSS 3, React Router 6,
React Hook Form, Zod, Lucide React. Kod bo‘laklarga bo‘lingan (`React.lazy`),
rasmlar lazy yuklanadi.

---

## Supabase haqida

Bu talab bo‘yicha **faqat frontend demo**: Supabase ulanmaydi, `.env` talab qilinmaydi.
Agar keyinchalik real backend qo‘shish kerak bo‘lsa, `AppContext` dagi metodlar
(`addBooking`, `updateBookingStatus`, `deleteBooking`, `updateWorkingDay`, `addBlockedSlot`)
uchun Supabase chaqiruvlarini yozish kifoya — UI o‘zgarishi shart emas.
