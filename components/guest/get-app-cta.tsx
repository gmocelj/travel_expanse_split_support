import { StoreButtons } from '@/components/store-buttons'
import { joinTexts } from '@/lib/i18n/join'
import type { Locale } from '@/lib/i18n/config'
import type { GuestTexts } from '@/lib/i18n/guest'
import { cardClass } from './styles'

interface GetAppCtaProps {
  locale: Locale
  texts: GuestTexts['cta']
}

export function GetAppCta({ locale, texts }: GetAppCtaProps) {
  return (
    <section aria-labelledby="guest-cta" className={`${cardClass} flex flex-col gap-4`}>
      <div className="flex flex-col gap-1">
        <h2 id="guest-cta" className="text-lg font-semibold">
          {texts.title}
        </h2>
        <p className="text-muted-foreground">{texts.body}</p>
      </div>
      <StoreButtons placement="guest" texts={joinTexts[locale].join} />
    </section>
  )
}
