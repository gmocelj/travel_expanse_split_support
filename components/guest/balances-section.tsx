import { formatMoney } from '@/lib/guest/format'
import { fillTemplate, type GuestTexts } from '@/lib/i18n/guest'
import type { BalanceView } from '@/lib/guest/view-model'
import { cardClass } from './styles'

interface BalancesSectionProps {
  balances: BalanceView[]
  /** Listed expenses left out of the balances (unresolved payer or participant). */
  uncountedExpenses: number
  /** Listed expenses left out until their exchange rate is updated. */
  ratePendingExpenses: number
  symbol: string
  currencyCode: string
  htmlLang: string
  texts: GuestTexts['balances']
}

const SETTLED_LIMIT = 0.01

export function BalancesSection({
  balances,
  uncountedExpenses,
  ratePendingExpenses,
  symbol,
  currencyCode,
  htmlLang,
  texts,
}: BalancesSectionProps) {
  return (
    <section aria-labelledby="guest-balances" className={cardClass}>
      <h2 id="guest-balances" className="mb-3 text-lg font-semibold">
        {texts.title}
      </h2>
      {balances.length === 0 ? (
        <p className="text-muted-foreground">{texts.empty}</p>
      ) : (
        <ul className="divide-y divide-border">
          {balances.map((balance) => (
            <li key={balance.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2">
              <span className="break-words font-medium">{balance.name}</span>
              <span className="text-muted-foreground">{describe(balance, symbol, currencyCode, htmlLang, texts)}</span>
            </li>
          ))}
        </ul>
      )}
      {uncountedExpenses > 0 && <p className="mt-3 text-sm text-muted-foreground">{texts.uncounted}</p>}
      {ratePendingExpenses > 0 && <p className="mt-3 text-sm text-muted-foreground">{texts.ratePending}</p>}
    </section>
  )
}

function describe(
  balance: BalanceView,
  symbol: string,
  currencyCode: string,
  htmlLang: string,
  texts: GuestTexts['balances'],
): string {
  const { amount } = balance
  // A person in an expense left out until its rate is updated is not settled up yet.
  if (Math.abs(amount) <= SETTLED_LIMIT) return balance.ratePending ? texts.ratePendingPerson : texts.settled
  const template = amount > 0 ? texts.owed : texts.owes
  return fillTemplate(template, { amount: formatMoney(Math.abs(amount), symbol, currencyCode, htmlLang) })
}
