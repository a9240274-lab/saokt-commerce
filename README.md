# SAOKT Commerce

Uchta mustaqil Next.js ilovasidan iborat npm workspaces monorepo.

## Tuzilma

- `apps/saokt` — yog‘och mebellar do‘koni
- `apps/saokt2` — LAN skincare do‘koni
- `apps/saokt3` — premium ryukzaklar do‘koni
- `packages/ui` — umumiy interfeys komponentlari
- `packages/commerce` — savdoga oid umumiy funksiyalar
- `packages/types` — umumiy TypeScript turlari
- `packages/tooling` — ESLint va TypeScript sozlamalari

## Ishga tushirish

Node.js 20.9 yoki yangiroq versiya va npm kerak. Loyiha ildizida:

```bash
npm ci
```

Har bir ilovani alohida ishga tushirish:

```bash
npm run dev:saokt   # http://localhost:3001
npm run dev:saokt2  # http://localhost:3002
npm run dev:saokt3  # http://localhost:3003
```

Buyruqlarni alohida terminallarda bajarish mumkin. Ilova ichidan ham `npm run dev` ishlaydi.

## Tekshiruv va build

```bash
npm run lint
npm run typecheck
npm run build
```

Alohida production build va ishga tushirish:

```bash
npm run build --workspace @saokt/saokt
npm run start --workspace @saokt/saokt
```

Qolgan ilovalar uchun workspace nomini `@saokt/saokt2` yoki `@saokt/saokt3` ga almashtiring.

## Joylashtirish

Har bir `apps/saokt`, `apps/saokt2`, `apps/saokt3` papkasini alohida deployment loyihasining root directory qiymati sifatida tanlang. Har biriga alohida domen va muhit sozlamalarini biriktiring. Workspace paketlari uchun o‘rnatish monorepo ildizidagi lockfile bilan bajariladi.

Hozircha sahifalar faqat ishga tushishni tasdiqlovchi sodda namunalardir. Brend dizayni, katalog, savatcha va checkout keyingi bosqichlarda ishlab chiqiladi.
