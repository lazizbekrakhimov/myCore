# myCore - Universal Hayot Boshqaruv Tizimi

Hayotingizdagi vazifalar, loyihalar, odatlar, tadbirlar va eslatmalarni **bitta platformada boshqarish** imkonini beruvchi backend API.

---

## Loyiha haqida

**myCore** – bu hayotingizdagi barcha muhim ishlarni bir joyda boshqarishga mo‘ljallangan universal tizim. U vazifalar, loyihalar, odatlar, tadbirlar va eslatmalarni osongina yaratish, kuzatish va boshqarish imkonini beradi.

* **Core Item** — tizimning asosiy elementi. Har bir vazifa, loyiha, odat yoki reminder shu “core item”ga bog‘lanadi, shunda ma’lumotlar tartibli va izchil bo‘ladi.

* **Rollar**:
  * **OWNER** — tizimni to‘liq boshqarish, foydalanuvchilar va sozlamalarni nazorat qilish huquqi
  * **ADMIN** — ma’lumotlarni boshqarish va foydalanuvchilarni kuzatish huquqi
  * **STUDENT** — o‘rganish va vazifalarni bajarish huquqi
  * **EMPLOYEE** — ish bilan bog‘liq vazifalarni ko‘rish va boshqarish huquqi
  * **PERSONAL** — shaxsiy vazifalar, odatlar va reminderlarni boshqarish huquqi

* **Hayot sohalari (Life Areas)** — foydalanuvchining hayotini turli yo‘nalishlarga bo‘lishga yordam beradi: **WORK, STUDY, PERSONAL, HEALTH, FINANCE**

---

## Texnologiyalar

* **NestJS** — Backend framework
* **PostgreSQL** — Ma'lumotlar bazasi
* **TypeORM** — ORM va migrationlar
* **JWT** — Autentifikatsiya (Access + Refresh)
* **class-validator** — DTO validatsiyasi
* **bcrypt** — Parolni xavfsiz saqlash
* **Multer / Express** — Fayl upload va storage

---

## Imkoniyatlar

* **JWT autentifikatsiya** (Access va Refresh tokenlar)
* Avtomatik **OWNER** foydalanuvchi yaratish tizim ishga tushganda
* **Rol** asosida **kirish** va **ma’lumotlarni himoya qilish**
* **Hayot sohalari** bilan moslashuv
* **Fayl boshqaruvi** — foydalanuvchi fayllarni upload qilish, coreItem bilan bog‘lash, ko‘rish va o‘chirish imkoniyati
* **Analitika va statistika** modullari (completion rate, streak, frequency)
* **Habit progress** uchun DB‑darajadagi yordamchi mexanizmlar

---

## Ishga tushirish

1. **Dependencies o‘rnatish**

```bash
npm install
```

2. **.env faylini sozlash**

```bash
cp .env.example .env
# .env ichida PORT, DB_URL,OWNER_NAME, OWNER_EMAIL, OWNER_PASSWORD, ACCESS_KEY, ACCESS_TIME, REFRESH_KEY, REFRESH_TIME ni to'ldiring
```

3. **Development rejimida ishga tushirish**

```bash
npm run start:dev
```

---

## Muallif

© Lazizbek Rahimov 2026