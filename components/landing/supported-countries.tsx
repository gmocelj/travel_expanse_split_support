import type { Dictionary, QrCountryKey } from "@/lib/i18n/types"

// Country and detail text come from the dictionary.
const countries: { flag: string; code: QrCountryKey }[] = [
  { flag: "🇭🇷", code: "HR" },
  { flag: "🇲🇪", code: "ME" },
  { flag: "🇷🇸", code: "RS" },
  { flag: "🇧🇦", code: "BA" },
  { flag: "🇸🇮", code: "SI" },
]

export function SupportedCountries({ t }: { t: Dictionary["countries"] }) {
  return (
    <section id="supported-countries" className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-3xl mx-auto">
          {countries.map((country) => (
            <div
              key={country.code}
              className="flex items-start gap-3 rounded-2xl bg-background border border-border px-5 py-3"
            >
              <span className="text-2xl" aria-hidden="true">{country.flag}</span>
              <div className="min-w-0">
                <p className="font-medium text-foreground text-sm">
                  {t.names[country.code]}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t.details[country.code]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          {t.footnote}
        </p>
      </div>
    </section>
  )
}
