import { createWaitlistLead } from "./actions";

type HomePageProps = {
  searchParams?: {
    status?: string;
  };
};

const metrics = [
  { label: "Genomsnittlig prognosprecision", value: "99,95 %" },
  { label: "Kassaflödesbeslut per månad", value: "12 400" },
  { label: "Tid till första risköversikt", value: "3 min" }
];

const statusMessages: Record<string, { tone: string; text: string }> = {
  saved: {
    tone: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
    text: "Tack! Din intresseanmälan är sparad."
  },
  "validation-error": {
    tone: "border-amber-300/40 bg-amber-300/10 text-amber-100",
    text: "Kontrollera uppgifterna och försök igen."
  },
  "save-error": {
    tone: "border-red-300/40 bg-red-300/10 text-red-100",
    text: "Det gick inte att spara just nu. Försök igen om en stund."
  }
};

export default function Home({ searchParams }: HomePageProps) {
  const status = searchParams?.status ? statusMessages[searchParams.status] : null;

  return (
    <main className="min-h-screen px-6 py-8 text-stone-100 sm:px-10 lg:px-16">
      <section className="mx-auto flex max-w-7xl flex-col gap-12 lg:min-h-[calc(100vh-4rem)] lg:flex-row lg:items-center">
        <div className="flex-1">
          <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-300 shadow-glow">
            Byggd för svenska fintech-team med strikt datadisciplin
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Kapitalbeslut med realtidskoll på risk, likviditet och tillväxt.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
            Nordisk Kapitalpilot hjälper ekonomi- och kreditteam att samla
            kassaflödesdata, validera affärssignaler och prioritera nästa beslut
            utan att exponera nycklar i klienten.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <p className="text-3xl font-semibold text-copper tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-ink/80 p-6 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="rounded-2xl border border-copper/30 bg-copper/10 p-4 text-sm text-copper">
            Server Component som standard. Formuläret skickas till en server
            action där Zod validerar all input innan Supabase-anropet.
          </div>

          {status ? (
            <div className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${status.tone}`}>
              {status.text}
            </div>
          ) : null}

          <form action={createWaitlistLead} className="mt-8 space-y-5">
            <div>
              <label htmlFor="companyName" className="text-sm font-medium text-stone-200">
                Företagsnamn
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                required
                minLength={2}
                maxLength={80}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-copper/40 transition placeholder:text-stone-500 focus:border-copper/60 focus:ring-4"
                placeholder="Exempel AB"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium text-stone-200">
                Arbetsmejl
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-copper/40 transition placeholder:text-stone-500 focus:border-copper/60 focus:ring-4"
                placeholder="namn@foretag.se"
              />
            </div>

            <div>
              <label
                htmlFor="monthlyRevenueSek"
                className="text-sm font-medium text-stone-200"
              >
                Månadsomsättning i SEK
              </label>
              <input
                id="monthlyRevenueSek"
                name="monthlyRevenueSek"
                type="number"
                inputMode="numeric"
                min={0}
                max={100000000}
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none ring-copper/40 transition placeholder:text-stone-500 focus:border-copper/60 focus:ring-4 tabular-nums"
                placeholder="500000"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-copper px-5 py-3 font-semibold text-ink transition hover:bg-[#e4ad70] focus:outline-none focus:ring-4 focus:ring-copper/40"
            >
              Gå med i pilotprogrammet
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
