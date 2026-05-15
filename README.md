# Nordisk Kapitalpilot

En svensk fintech-baslinje byggd med Next.js 14 App Router, TypeScript strict,
Tailwind CSS och Supabase.

## Principer

- App Router används alltid; Pages Router finns inte i projektet.
- Server Components är standard. Client Components ska bara läggas till när det
  verkligen behövs.
- API-nycklar använder aldrig `NEXT_PUBLIC_`-prefix.
- All input valideras med Zod innan den sparas.
- Supabase-anrop sker på serversidan, exempelvis i server actions eller route
  handlers.
- Siffror visas med tabulära siffror via global CSS och Tailwind-klassen
  `tabular-nums` där siffror skrivs ut explicit.
- Mörkt tema är default och Tailwind kör `darkMode: "class"`.
- Kodkommentarer skrivs på svenska.

## Kom igång

```bash
npm install
npm run dev
```

Skapa en `.env.local` från `.env.example` och fyll i Supabase-värden:

```bash
SUPABASE_URL="https://din-instans.supabase.co"
SUPABASE_ANON_KEY="din-anon-nyckel"
```

Formuläret sparar till tabellen `waitlist_leads` med kolumnerna
`company_name`, `email` och `monthly_revenue_sek`. Använd RLS-policy för att
tillåta säkra inserts från server-side anon-rollen.
