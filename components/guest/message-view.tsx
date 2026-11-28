import { StoreButtons } from '@/components/store-buttons'
import { joinTexts } from '@/lib/i18n/join'
import type { Locale } from '@/lib/i18n/config'
import { secondaryButtonClass } from './styles'

interface MessageViewProps {
  locale: Locale
  title: string
  body: string
  /** Shows the store buttons (explanation views). */
  hint?: string
  /** A retry button, for errors that may pass. */
  retry?: { label: string; onRetry: () => void }
  /** A link that opens the page outside a frame. */
  openLink?: { label: string; href: string }
  /** Error text from the server, announced to assistive technology. */
  detail?: string
}

/** A page with one explanation and (optionally) the store buttons. Never shows trip data. */
export function MessageView({ locale, title, body, hint, retry, openLink, detail }: MessageViewProps) {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        <p className="text-base leading-relaxed text-muted-foreground">{body}</p>
        {detail && (
          <p role="alert" className="text-sm text-muted-foreground">
            {detail}
          </p>
        )}
        {retry && (
          <button type="button" onClick={retry.onRetry} className={secondaryButtonClass}>
            {retry.label}
          </button>
        )}
        {openLink && (
          <a href={openLink.href} target="_blank" rel="noopener noreferrer" className={secondaryButtonClass}>
            {openLink.label}
          </a>
        )}
        {hint && (
          <div className="flex w-full flex-col gap-3">
            <p className="text-base font-medium text-foreground">{hint}</p>
            <StoreButtons placement="guest" texts={joinTexts[locale].join} />
          </div>
        )}
      </div>
    </main>
  )
}
