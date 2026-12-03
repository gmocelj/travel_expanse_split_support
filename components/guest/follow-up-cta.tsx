import { GUEST_NEW_TRIP_PATH } from '@/lib/guest/follow-up'
import type { GuestTexts } from '@/lib/i18n/guest'
import { cardClass, primaryButtonClass } from './styles'

/** Shown after the guest's first expense or payment: invites them to organise their own trip. */
export function GuestFollowUpCta({ texts }: { texts: GuestTexts['followUp'] }) {
  return (
    <section aria-labelledby="guest-follow-up" className={`${cardClass} flex flex-col gap-4 border-primary/40`}>
      <div className="flex flex-col gap-1">
        <h2 id="guest-follow-up" className="text-lg font-semibold">
          {texts.title}
        </h2>
        <p className="text-muted-foreground">{texts.body}</p>
      </div>
      <a href={GUEST_NEW_TRIP_PATH} className={`${primaryButtonClass} self-start`}>
        {texts.createTrip}
      </a>
    </section>
  )
}
