import type {
  BlockedSlot,
  Booking,
  BusinessSettings,
  GalleryItem,
  Service,
  Specialist,
  Testimonial,
  WorkingDay,
} from '@/types';

/**
 * BARCHA DEMO MA'LUMOTLAR SHU FAYLDA.
 * Brend nomi, telefon, ijtimoiy tarmoqlar va narxlarni shu yerdan o'zgartiring.
 * Bu frontend-only demo: hech qanday server yoki storage ishlatilmaydi.
 */

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Bugunga nisbatan kun kalitini oladi (demo har doim dolzarb ko'rinishi uchun). */
const dayKey = (offset: number) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`;
};

export const business: BusinessSettings = {
  businessName: 'LUMIÈRE BEAUTY STUDIO',
  tagline: 'Your beauty. Your confidence.',
  city: 'Toshkent',
  phone: '+998901234567',
  phoneDisplay: '+998 90 123-45-67',
  email: 'hello@lumiere.beauty',
  instagram: '@lumiere.beauty',
  instagramUrl: 'https://instagram.com',
  telegram: '@lumiere_beauty',
  telegramUrl: 'https://t.me',
  address: 'Toshkent sh., Mirzo Ulug‘bek tumani, Amir Temur ko‘chasi 128',
  workingHours: 'Dushanba – Shanba: 09:00 – 18:00',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tashkent+Amir+Temur+street',
};

export const services: Service[] = [
  {
    id: 'facial-cleansing',
    title: 'Facial Cleansing',
    shortDescription: 'Terini chuqur tozalash va yangilash',
    description:
      'Terining tabiiy muvozanatini tiklaydigan yumshoq chuqur tozalash protsedurasi. O‘lik hujayralar, sebum va ifloslanishlar olib tashlanadi, teringiz darhol yangi va sog‘lom ko‘rinadi.',
    category: 'Tozalash',
    price: 350000,
    durationMinutes: 60,
    imageUrl: img('photo-1570172619644-dfd03ed5d881'),
    benefits: ['Chuqur tozalash', 'Teshikchalarni toraytirish', 'Namlik balansi'],
    isActive: true,
  },
  {
    id: 'hydrafacial',
    title: 'Hydrafacial',
    shortDescription: 'Namlik va porloq teri uchun',
    description:
      'Tozalash, eksfoliatsiya, vakuumli tozalash va namlovchi zardob bir vaqtda ishlaydigan zamonaviy protsedura. Quruq va charchagan teri uchun ideal.',
    category: 'Namlik',
    price: 450000,
    durationMinutes: 60,
    imageUrl: img('photo-1596755389378-c31d21fd1273'),
    benefits: ['Kuchli namlanish', 'Teri tuzilmasini yaxshilash', 'Darhol porloq natija'],
    isActive: true,
  },
  {
    id: 'chemical-peeling',
    title: 'Chemical Peeling',
    shortDescription: 'Teri rangini tekislash va yangilash',
    description:
      'Teri ustki qavatini yumshoq yangilaydigan professional peeling. Dog‘lar, mayin ajinlar va notekis rangni kamaytiradi, silliq va tekis teri taqdim etadi.',
    category: 'Yangilash',
    price: 300000,
    durationMinutes: 45,
    imageUrl: img('photo-1608248543803-ba4f8c70ae0b'),
    benefits: ['Rang tekisligi', 'Ajinlarning kamayishi', 'Teri yangilanishi'],
    isActive: true,
  },
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    shortDescription: 'Teri yoshligini tiklash',
    description:
      'Kollagen ishlab chiqarishni rag‘batlantiradigan kompleks yoshartirish protsedurasi. Teri elastikligi oshadi, kontur tortiladi va sog‘lom ko‘rinish qaytadi.',
    category: 'Yoshartirish',
    price: 550000,
    durationMinutes: 75,
    imageUrl: img('photo-1616683693504-3ea7e9ad6fec', 1200),
    benefits: ['Kollagen sintezi', 'Elastiklik', 'Tortilgan kontur'],
    isActive: true,
  },
  {
    id: 'anti-aging-care',
    title: 'Anti-Aging Care',
    shortDescription: 'Ajinlarga qarshi professional parvarish',
    description:
      'Yoshga bog‘liq o‘zgarishlarning oldini olish va ularni yumshoq kamaytirish uchun individual dastur. Oziqlantiruvchi maskalar va zamonaviy texnologiyalar kombinatsiyasi.',
    category: 'Yoshartirish',
    price: 400000,
    durationMinutes: 60,
    imageUrl: img('photo-1556228720-195a672e8a03'),
    benefits: ['Ajinlarni yumshoq kamaytirish', 'Oziqlantirish', 'Teri tonusini tiklash'],
    isActive: true,
  },
  {
    id: 'acne-treatment',
    title: 'Acne Treatment',
    shortDescription: 'Akne va dog‘larga qarshi kurash',
    description:
      'Muammoli teri uchun kompleks yondashuv: tozalash, yallig‘lanishni tinchlantirish va dog‘larning oldini olish. Teringiz uchun shaxsiy reja tuziladi.',
    category: 'Muammoli teri',
    price: 350000,
    durationMinutes: 60,
    imageUrl: img('photo-1512290923902-8a9f81dc236c'),
    benefits: ['Yallig‘lanishni kamaytirish', 'Dog‘larning oldini olish', 'Individual reja'],
    isActive: true,
  },
];

export const specialist: Specialist = {
  name: 'Dilyoraxon Karimova',
  role: 'Yetakchi kosmetolog · Dermatologiya bo‘yicha mutaxassis',
  experience: '10+ yil',
  imageUrl: img('photo-1573496359142-b8d87734a5a2', 900),
  detailImageUrl: img('photo-1598440947619-2c35fc9aa908', 600),
  bio: [
    'Men har bir mijozning terisini alohida o‘rganaman va unga mos individual parvarish dasturini tuzaman. Go‘zallik — bu shaxsiy yondashuv va izchillik natijasidir.',
    'Zamonaviy kosmetologiya usullari, sertifikatlangan preparatlar va yumshoq muomala bilan teringizga professional g‘amxo‘rlik qilaman.',
  ],
  facts: [
    { value: '10+', label: 'Yillik tajriba' },
    { value: '5 000+', label: 'Mijoz' },
    { value: '4.9', label: 'O‘rtacha baho' },
  ],
  skills: [
    'Individual yondashuv',
    'Professional xizmat',
    'Zamonaviy texnologiyalar',
    'Sertifikatlangan preparatlar',
  ],
};

export const gallery: GalleryItem[] = [
  { id: 'g1', imageUrl: img('photo-1540555700478-4be289fbecef'), title: 'Relaksatsiya', category: 'SPA', span: 'row-span-2' },
  { id: 'g2', imageUrl: img('photo-1494790108377-be9c29b29330'), title: 'Sog‘lom teri', category: 'Portrait', span: '' },
  { id: 'g3', imageUrl: img('photo-1598440947619-2c35fc9aa908'), title: 'Skincare', category: 'Mahsulotlar', span: '' },
  { id: 'g4', imageUrl: img('photo-1515377905703-c4788e51af15'), title: 'Massaj', category: 'Protsedura', span: '' },
  { id: 'g5', imageUrl: img('photo-1531123897727-8f129e1688ce'), title: 'Tabiiy go‘zallik', category: 'Portrait', span: '' },
  { id: 'g6', imageUrl: img('photo-1600334129128-685c5582fd35'), title: 'Studio interyeri', category: 'Muhit', span: '' },
];

/**
 * DEMO SHARHLAR — haqiqiy mijoz fikri emas.
 * Interfeysda har bir karta "Demo sharh" deb belgilangan.
 */
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Demo mijoz 1',
    service: 'Hydrafacial',
    text: 'Protsedura juda yoqimli o‘tdi, teringiz darhol yangi ko‘rinadi. Mutaxassis nihoyatda e’tiborli.',
    rating: 5,
    initials: 'DM',
  },
  {
    id: 't2',
    name: 'Demo mijoz 2',
    service: 'Facial Cleansing',
    text: 'Individual yondashuv va professional maslahatlar uchun rahmat. Albatta yana qaytaman.',
    rating: 5,
    initials: 'DM',
  },
  {
    id: 't3',
    name: 'Demo mijoz 3',
    service: 'Anti-Aging Care',
    text: 'Muhit tinch va chiroyli, xizmat yuqori darajada. O‘zimni juda yaxshi his qildim.',
    rating: 5,
    initials: 'DM',
  },
];

export const workingDays: WorkingDay[] = [
  { weekday: 0, isWorking: false, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 1, isWorking: true, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 2, isWorking: true, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 3, isWorking: true, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 4, isWorking: true, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 5, isWorking: true, openingTime: '09:00', closingTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { weekday: 6, isWorking: true, openingTime: '10:00', closingTime: '16:00', breakStart: '13:00', breakEnd: '14:00' },
];

/** Demo band qilingan vaqtlar — boshlang'ich holat. */
export const initialBookings: Booking[] = [
  { id: 'LM-104281', customerName: 'Malika Azizova', customerPhone: '+998 91 234-56-78', serviceId: 'hydrafacial', bookingDate: dayKey(0), startTime: '10:00', endTime: '11:00', status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'LM-104282', customerName: 'Nodira Tursunova', customerPhone: '+998 93 567-89-01', serviceId: 'facial-cleansing', bookingDate: dayKey(0), startTime: '15:00', endTime: '16:00', status: 'pending', createdAt: new Date().toISOString() },
  { id: 'LM-104283', customerName: 'Sabina Ergasheva', customerPhone: '+998 94 111-22-33', serviceId: 'skin-rejuvenation', bookingDate: dayKey(1), startTime: '11:30', endTime: '12:45', status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'LM-104284', customerName: 'Dildora Rahimova', customerPhone: '+998 99 444-55-66', serviceId: 'chemical-peeling', bookingDate: dayKey(1), startTime: '15:00', endTime: '15:45', status: 'pending', createdAt: new Date().toISOString() },
  { id: 'LM-104285', customerName: 'Aziza Kamilova', customerPhone: '+998 88 777-88-99', serviceId: 'acne-treatment', bookingDate: dayKey(2), startTime: '10:30', endTime: '11:30', status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'LM-104286', customerName: 'Shaxnoza Yusupova', customerPhone: '+998 90 222-33-44', serviceId: 'anti-aging-care', bookingDate: dayKey(3), startTime: '14:00', endTime: '15:00', status: 'confirmed', createdAt: new Date().toISOString() },
  { id: 'LM-104287', customerName: 'Gulnora Abdullaeva', customerPhone: '+998 95 666-77-88', serviceId: 'hydrafacial', bookingDate: dayKey(4), startTime: '09:30', endTime: '10:30', status: 'cancelled', createdAt: new Date().toISOString() },
];

export const initialBlockedSlots: BlockedSlot[] = [
  { id: 'bs-1', bookingDate: dayKey(2), startTime: '12:00', endTime: '13:00', reason: 'Texnik xizmat ko‘rsatish' },
];

export const adminCredentials = {
  email: 'admin@lumiere.uz',
  password: 'admin123',
};
