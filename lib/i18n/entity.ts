// One definition of Trevvy per language. It is the hero lead on the landing
// page, the answer to "What is Trevvy?", the SoftwareApplication description,
// the press short description and the summary in /llms.txt: AI assistants and
// search engines tie mentions to one entity when the wording never changes.
// Keep it factual (no superlatives) and in sync with the store descriptions.
// Only relative .ts imports: tests load this file with Node type stripping.
import type { Locale } from './config.ts'

export const entityDefinition: Record<Locale, string> = {
  en:
    'Trevvy is an iOS and Android app for splitting group expenses on trips, in shared flats and at events. Friends can join from a link in their browser, without the app or an account. In Serbia a debt is paid back by scanning an IPS QR code in a bank app.',
  sr:
    'Trevvy je aplikacija za iOS i Android za podelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se priključuju preko linka u pregledaču, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
  hr:
    'Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko poveznice u pregledniku, bez aplikacije i bez korisničkog računa. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
  bs:
    'Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko linka u pregledniku, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
  ru:
    'Trevvy — приложение для iOS и Android, чтобы делить расходы в компании: в поездке, в общей квартире или на мероприятии. Друзья присоединяются по ссылке в браузере, без приложения и без аккаунта. В Сербии долг возвращают, отсканировав IPS QR-код в приложении банка.',
  de:
    'Trevvy ist eine App für iOS und Android, mit der Gruppen Ausgaben teilen: auf Reisen, in der WG oder bei Events. Freunde machen über einen Link im Browser mit, ohne App und ohne Konto. In Serbien wird eine Schuld per IPS-QR-Code in der Banking-App zurückgezahlt.',
  es:
    'Trevvy es una app para iOS y Android para dividir gastos en grupo: en viajes, pisos compartidos o eventos. Los amigos se unen con un enlace desde el navegador, sin app y sin cuenta. En Serbia, una deuda se paga escaneando un código QR IPS en la app del banco.',
}
