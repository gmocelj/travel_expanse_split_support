# Website copy review (T30, T31)

Branch `growth/differentiators`. Nothing here is published until the owner
approves the texts and 1.0.12 is released (T30), and the comparison pages stay
`noindex` until the owner sets `COMPARISON_PAGES_APPROVED` in `lib/compare.ts` (T31).

How to review: open a language, read every row, and mark changes in the
"Owner decisions" list at the end (or comment on the PR). Texts come straight
from the source files, so what is below is what the site shows:

| Page | Source |
|---|---|
| Landing hero, pillar strip, guest link FAQ, bank QR feature | `lib/i18n/dictionaries/<lang>.ts` (`hero`, `pillars`, `faq.items[id=guestLink]`, `features.items.qrPay`, `schema.featureList`) |
| `/friends-without-app/` | `lib/i18n/pages/friends.ts` |
| `/pay-with-qr/` | `lib/i18n/pages/pay-with-qr.ts` (+ format names in `lib/payment-qr-standards.ts`) |
| `/scan-receipts/` | `lib/i18n/pages/scan-receipts.ts` |
| `/press/` | `lib/i18n/pages/press.ts` |
| Shared labels (breadcrumb, section titles) | `lib/i18n/pages/chrome.ts` |
| Guest page follow-up card | `lib/i18n/guest.ts` (`followUp`) |
| Comparison pages (English only) | `lib/compare.ts` (rows) and `components/landing/compare-page.tsx` (fixed labels) |

URLs: English at `/<page>/`, other languages at `/<lang>/<page>/` (same rule as
the landing page). Store buttons carry the campaigns `web-friends`, `web-qr`,
`web-receipts`, `web-press`, `web-compare`.

## Claim rules applied (GTM §1, §3.2; checked by `tests/differentiator-copy.test.mjs`)

- No "first / only / best / unique" (and their sr/hr/bs/de/es/ru forms) in any new text.
- Payment QR: only the Serbian IPS QR is called tested. EPC, SPAYD, ZBP and the
  Swiss QR-bill are named only in the `/pay-with-qr/` table, marked "being
  tested". The existing landing feature that already named EPC now says
  "(being tested)" after it.
- Fiscal receipts: no uniqueness claim; always "Premium or Trip Pass"; no
  item-by-item split promised.
- Guest link: "valid for a limited time" — no day count (the free length is
  the server setting `guest_link_free_days`); Premium "up to 90 days" and Trip
  Pass "as long as the pass" are the app's own rules (05a design, T16, T23).
- Privacy: only "no ads" and "user data is not sold" (privacy policy). The
  payment account "stays on your phone" (T07/T21 D4; verified in the app:
  `PaymentAccountStore` keeps it in on-device preferences only, never synced
  or uploaded), and the privacy policy says so since 2026-12-03. No EU-hosting
  claim.

## T30 texts

### Landing page: hero (changed), pillar strip (new)

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Podela troškova bez računanja. |
| `hero.titleHighlight` | Prijatelji ne moraju ništa da instaliraju. |
| `hero.subtitle` | Pošalji link, društvo upisuje troškove u pregledaču, a dug izmirujete skeniranjem IPS QR koda. |
| `pillars.title` | Šta Trevvy radi za tvoje društvo |
| `pillars.items.friends.title` | Prijateljima ne treba aplikacija |
| `pillars.items.friends.description` | Otvore link u pregledaču, vide stanje, upišu trošak ili označe uplatu. |
| `pillars.items.qr.title` | Dug izmiren jednim skeniranjem |
| `pillars.items.qr.description` | Pokažeš QR kod za plaćanje duga, a prijatelj ga skenira u aplikaciji svoje banke. Provereno sa IPS QR kodom u Srbiji; ostali formati su u fazi testiranja. |
| `pillars.items.receipts.title` | Od računa do troška za par sekundi |
| `pillars.items.receipts.description` | Skeniraj fiskalni QR kod sa računa i iznos, datum i valuta se sami popune. Premium ili Trip Pass. |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Podjela troškova bez računanja. |
| `hero.titleHighlight` | Prijateljima ne treba aplikacija. |
| `hero.subtitle` | Pošalji poveznicu: prijatelji u pregledniku vide stanje i upisuju troškove, bez instalacije i bez korisničkog računa. Trevvy izračuna tko kome koliko duguje. |
| `pillars.title` | Što Trevvy radi za tvoje društvo |
| `pillars.items.friends.title` | Prijateljima ne treba aplikacija |
| `pillars.items.friends.description` | Otvore poveznicu u pregledniku, vide stanje, upišu trošak ili označe uplatu. |
| `pillars.items.qr.title` | Dug podmiren jednim skeniranjem |
| `pillars.items.qr.description` | Pokažeš QR kod za plaćanje duga, a prijatelj ga skenira u aplikaciji svoje banke. Provjereno sa srpskim IPS QR kodom; ostali formati su u fazi testiranja. |
| `pillars.items.receipts.title` | Od računa do troška u par sekundi |
| `pillars.items.receipts.description` | Skeniraj fiskalni QR kod s računa i iznos, datum i valuta upišu se sami. Premium ili Trip Pass. |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Podjela troškova uz link. |
| `hero.titleHighlight` | Prijatelji ne moraju instalirati aplikaciju. |
| `hero.subtitle` | Pošalji link: prijatelji u pregledniku vide stanje i upisuju troškove, bez instalacije i bez naloga. Trevvy izračuna ko kome koliko duguje. |
| `pillars.title` | Šta Trevvy radi za tvoje društvo |
| `pillars.items.friends.title` | Prijateljima ne treba aplikacija |
| `pillars.items.friends.description` | Otvore link u pregledniku, vide stanje, upišu trošak ili označe uplatu. |
| `pillars.items.qr.title` | Dug izmiren jednim skeniranjem |
| `pillars.items.qr.description` | Pokažeš QR kod za plaćanje duga, a prijatelj ga skenira u aplikaciji svoje banke. Provjereno sa srpskim IPS QR kodom; ostali formati su u fazi testiranja. |
| `pillars.items.receipts.title` | Od računa do troška za par sekundi |
| `pillars.items.receipts.description` | Skeniraj fiskalni QR kod s računa i iznos, datum i valuta se sami popune. Premium ili Trip Pass. |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Split group expenses. |
| `hero.titleHighlight` | Friends join from a link, no app needed. |
| `hero.subtitle` | Send one link: friends see the balances and add expenses in their browser, with no app or account. Trevvy works out who owes whom, and in Serbia a debt is paid back with one IPS QR scan. |
| `pillars.title` | What Trevvy does for your group |
| `pillars.items.friends.title` | Friends don't need the app |
| `pillars.items.friends.description` | They open a link in the browser to see the balances, add an expense or mark a payment. |
| `pillars.items.qr.title` | Pay back with one scan |
| `pillars.items.qr.description` | Show a payment QR code for a debt and your friend scans it in their bank app. Tested with the Serbian IPS QR; other formats are being tested. |
| `pillars.items.receipts.title` | Receipt to expense in seconds |
| `pillars.items.receipts.description` | Scan the fiscal QR code on a receipt and the amount, date and currency are filled in. Premium or Trip Pass. |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Gruppenkosten teilen. |
| `hero.titleHighlight` | Freunde brauchen keine App. |
| `hero.subtitle` | Ein Link genügt: Freunde sehen den Stand und tragen Ausgaben im Browser ein, ohne App und ohne Konto. Trevvy rechnet aus, wer wem was schuldet. |
| `pillars.title` | Was Trevvy für eure Gruppe tut |
| `pillars.items.friends.title` | Freunde brauchen keine App |
| `pillars.items.friends.description` | Sie öffnen einen Link im Browser, sehen den Stand, tragen eine Ausgabe ein oder markieren eine Zahlung. |
| `pillars.items.qr.title` | Zurückzahlen mit einem Scan |
| `pillars.items.qr.description` | Zeig einen Zahlungs-QR-Code für eine Schuld, dein Freund scannt ihn in der Banking-App. Mit dem serbischen IPS-QR getestet; weitere Formate werden getestet. |
| `pillars.items.receipts.title` | Vom Beleg zur Ausgabe in Sekunden |
| `pillars.items.receipts.description` | Scanne den Fiskal-QR-Code auf dem Beleg, Betrag, Datum und Währung werden eingetragen. Premium oder Trip Pass. |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Divide gastos en grupo. |
| `hero.titleHighlight` | Tus amigos no necesitan la app. |
| `hero.subtitle` | Envía un enlace: tus amigos ven el saldo y añaden gastos desde el navegador, sin app ni cuenta. Trevvy calcula quién debe a quién. |
| `pillars.title` | Lo que Trevvy hace por tu grupo |
| `pillars.items.friends.title` | Tus amigos no necesitan la app |
| `pillars.items.friends.description` | Abren un enlace en el navegador para ver el saldo, añadir un gasto o marcar un pago. |
| `pillars.items.qr.title` | Devuelve el dinero con un escaneo |
| `pillars.items.qr.description` | Muestra un código QR de pago para una deuda y tu amigo lo escanea en la app de su banco. Probado con el QR IPS de Serbia; otros formatos están en pruebas. |
| `pillars.items.receipts.title` | Del ticket al gasto en segundos |
| `pillars.items.receipts.description` | Escanea el código QR fiscal del ticket y se rellenan el importe, la fecha y la moneda. Premium o Trip Pass. |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `hero.titleStart` | Делите расходы в компании. |
| `hero.titleHighlight` | Друзьям не нужно приложение. |
| `hero.subtitle` | Отправьте ссылку: друзья видят баланс и добавляют расходы в браузере, без приложения и аккаунта. Trevvy посчитает, кто кому должен. |
| `pillars.title` | Чем Trevvy поможет компании |
| `pillars.items.friends.title` | Друзьям не нужно приложение |
| `pillars.items.friends.description` | Они открывают ссылку в браузере, видят баланс, добавляют расход или отмечают платёж. |
| `pillars.items.qr.title` | Вернуть долг одним сканированием |
| `pillars.items.qr.description` | Покажите QR-код для оплаты долга, и друг отсканирует его в приложении банка. Проверено с сербским IPS QR; другие форматы проходят проверку. |
| `pillars.items.receipts.title` | От чека до расхода за секунды |
| `pillars.items.receipts.description` | Отсканируйте фискальный QR-код чека, и сумма, дата и валюта заполнятся сами. Premium или Trip Pass. |

</details>

### Landing page: guest link FAQ (new) and bank QR feature (changed: EPC marked "being tested")

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Da li prijateljima treba aplikacija? |
| `faq.answer` | Ne. Osim poziva u aplikaciju, možeš da pošalješ link za goste. U pregledaču, bez naloga, vide stanje i troškove, dodaju trošak i označe uplatu kao plaćenu. Besplatan link za goste važi ograničeno vreme; sa Premiumom biraš duže trajanje, a gosti nikad ne plaćaju. |
| `qrPay` | Pokaži QR kod za plaćanje duga i prijatelj ga plati iz aplikacije svoje banke: IPS QR u Srbiji (RSD), EPC QR u evrozoni (EUR, u fazi testiranja). |
| `featureList.0` | Izmirenje duga QR kodom banke: IPS u Srbiji, EPC u evrozoni (u fazi testiranja) |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Treba li prijateljima aplikacija? |
| `faq.answer` | Ne. Osim poziva u aplikaciju, možeš poslati poveznicu za goste. U pregledniku, bez korisničkog računa, vide stanje i troškove, dodaju trošak i označe uplatu kao plaćenu. Besplatna poveznica za goste vrijedi ograničeno vrijeme; s Premiumom biraš dulje trajanje, a gosti nikad ne plaćaju. |
| `qrPay` | Pokaži QR kod za plaćanje duga i prijatelj ga plati iz aplikacije svoje banke: EPC QR u eurozoni (EUR, u fazi testiranja), IPS QR u Srbiji (RSD). |
| `featureList.0` | Podmirivanje QR kodom banke: EPC u eurozoni (u fazi testiranja), IPS u Srbiji |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Da li prijateljima treba aplikacija? |
| `faq.answer` | Ne. Osim poziva u aplikaciju, možeš poslati link za goste. U pregledniku, bez naloga, vide stanje i troškove, dodaju trošak i označe uplatu kao plaćenu. Besplatan link za goste važi ograničeno vrijeme; s Premiumom biraš duže trajanje, a gosti nikad ne plaćaju. |
| `qrPay` | Pokaži QR kod za plaćanje duga i prijatelj ga plati iz aplikacije svoje banke: IPS QR u Srbiji (RSD), EPC QR u eurozoni (EUR, u fazi testiranja). |
| `featureList.0` | Izmirenje duga QR kodom banke: IPS u Srbiji, EPC u eurozoni (u fazi testiranja) |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Do my friends need the app? |
| `faq.answer` | No. Besides inviting friends into the app, you can send a guest link. In their browser, without an account, they see the balances and expenses, add an expense and mark a payment as paid. A free guest link is valid for a limited time; with Premium you choose a longer one, and guests never pay. |
| `qrPay` | Show a payment QR code for a debt and your friend pays it from their bank app: IPS QR in Serbia (RSD), EPC QR in the euro area (EUR, being tested). |
| `featureList.0` | Bank QR settle-up: IPS in Serbia, EPC in the euro area (being tested) |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Brauchen meine Freunde die App? |
| `faq.answer` | Nein. Neben der Einladung in die App kannst du einen Gast-Link schicken. Im Browser sehen Freunde ohne Konto den Stand und die Ausgaben, tragen eine Ausgabe ein und markieren eine Zahlung als bezahlt. Ein kostenloser Gast-Link gilt für eine begrenzte Zeit; mit Premium wählst du eine längere Dauer, und Gäste zahlen nie. |
| `qrPay` | Zeig einen Zahlungs-QR-Code für eine Schuld, und deine Freunde zahlen ihn in ihrer Banking-App: EPC-QR (GiroCode) im Euroraum (EUR, wird getestet), IPS-QR in Serbien (RSD). |
| `featureList.0` | Mit Bank-QR begleichen: EPC im Euroraum (wird getestet), IPS in Serbien |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | ¿Mis amigos necesitan la app? |
| `faq.answer` | No. Además de invitarlos a la app, puedes enviar un enlace para invitados. Desde el navegador, sin cuenta, ven el saldo y los gastos, añaden un gasto y marcan un pago como pagado. Un enlace gratuito para invitados dura un tiempo limitado; con Premium eliges una duración mayor, y los invitados nunca pagan. |
| `qrPay` | Muestra un código QR de pago para una deuda y tu amigo lo paga desde la app de su banco: QR EPC en la zona euro (EUR, en pruebas), QR IPS en Serbia (RSD). |
| `featureList.0` | Saldar deudas con QR bancario: EPC en la zona euro (en pruebas), IPS en Serbia |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `faq.id` | guestLink |
| `faq.question` | Друзьям нужно приложение? |
| `faq.answer` | Нет. Кроме приглашения в приложение, можно отправить гостевую ссылку. В браузере, без аккаунта, друзья видят баланс и расходы, добавляют расход и отмечают платёж как оплаченный. Бесплатная гостевая ссылка действует ограниченное время; с Premium можно выбрать срок дольше, а гости никогда не платят. |
| `qrPay` | Покажите QR-код для оплаты долга, и друг оплатит его в приложении своего банка: IPS QR в Сербии (RSD), EPC QR в еврозоне (EUR, проходит проверку). |
| `featureList.0` | Расчёт по банковскому QR: IPS в Сербии, EPC в еврозоне (проходит проверку) |

</details>

### Shared labels of the new pages

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `home` | Početna |
| `breadcrumbLabel` | Putanja |
| `howItWorks` | Kako radi |
| `limitsTitle` | Dobro je da znaš pre nego što počneš |
| `faqTitle` | Pitanja |
| `morePages` | Još o aplikaciji Trevvy |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `home` | Početna |
| `breadcrumbLabel` | Putanja |
| `howItWorks` | Kako radi |
| `limitsTitle` | Dobro je znati prije nego što počneš |
| `faqTitle` | Pitanja |
| `morePages` | Još o aplikaciji Trevvy |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `home` | Početna |
| `breadcrumbLabel` | Putanja |
| `howItWorks` | Kako radi |
| `limitsTitle` | Dobro je znati prije nego što počneš |
| `faqTitle` | Pitanja |
| `morePages` | Još o aplikaciji Trevvy |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `home` | Home |
| `breadcrumbLabel` | Breadcrumb |
| `howItWorks` | How it works |
| `limitsTitle` | Good to know before you start |
| `faqTitle` | Questions |
| `morePages` | More about Trevvy |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `home` | Startseite |
| `breadcrumbLabel` | Navigationspfad |
| `howItWorks` | So funktioniert's |
| `limitsTitle` | Gut zu wissen, bevor du loslegst |
| `faqTitle` | Fragen |
| `morePages` | Mehr über Trevvy |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `home` | Inicio |
| `breadcrumbLabel` | Ruta de navegación |
| `howItWorks` | Cómo funciona |
| `limitsTitle` | Lo que conviene saber antes de empezar |
| `faqTitle` | Preguntas |
| `morePages` | Más sobre Trevvy |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `home` | Главная |
| `breadcrumbLabel` | Навигационная цепочка |
| `howItWorks` | Как это работает |
| `limitsTitle` | Что важно знать заранее |
| `faqTitle` | Вопросы |
| `morePages` | Ещё о Trevvy |

</details>

### /friends-without-app/

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `meta.title` | Podela troškova: prijateljima ne treba aplikacija \| Trevvy |
| `meta.description` | Pošalji link za goste: društvo u pregledaču vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez naloga. |
| `nav` | Prijatelji bez aplikacije |
| `eyebrow` | Link za goste |
| `title` | Prijateljima ne treba aplikacija |
| `intro` | Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ link. U pregledaču vide ko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez pravljenja naloga. |
| `steps.0.title` | Podeli putovanje |
| `steps.0.description` | U aplikaciji podeli putovanje i napravi link za goste. Za deljenje ti treba besplatan Trevvy nalog. |
| `steps.1.title` | Pošalji link |
| `steps.1.description` | Nalepi ga u Viber, WhatsApp ili bilo koji čet. Ko ima link, otvara putovanje u pregledaču. |
| `steps.2.title` | Svi vide isto |
| `steps.2.description` | Troškovi i uplate upisani preko linka stižu u aplikaciju, a stanje se osvežava za sve. |
| `see.title` | Šta tvoji prijatelji vide |
| `see.items.0` | Naziv putovanja, valutu i imena učesnika |
| `see.items.1` | Stanje i predložene uplate |
| `see.items.2` | Spisak troškova i ko je platio |
| `see.items.3` | Formu za novi trošak, podeljen na jednake delove u valuti putovanja |
| `see.items.4` | Dugme da predloženu uplatu označe kao plaćenu |
| `mediaAlt` | Trevvy aplikacija – učesnici putovanja |
| `limits.0` | Besplatan link za goste važi ograničeno vreme. Sa Premiumom biraš duže trajanje (do 90 dana), a sa Trip Passom link važi dok traje pass. |
| `limits.1` | Link možeš da isključiš ili zameniš novim kad god hoćeš, u aplikaciji. |
| `limits.2` | Ko ima link, vidi imena učesnika i troškove putovanja, zato ga šalji samo svom društvu. |
| `limits.3` | Gosti dodaju troškove podeljene na jednake delove u valuti putovanja. Ne mogu da menjaju ni brišu troškove; ti možeš, u aplikaciji. |
| `limits.4` | Organizatoru trebaju aplikacija i nalog za deljenje putovanja. |
| `faq.0.question` | Da li prijatelji moraju nešto da instaliraju? |
| `faq.0.answer` | Ne. Link otvaraju u bilo kom pregledaču na telefonu ili računaru. Bez aplikacije, bez naloga, bez registracije. |
| `faq.1.question` | Koliko dugo link važi? |
| `faq.1.answer` | Besplatan link važi ograničeno vreme, a tačan datum vidiš u aplikaciji kad ga napraviš. Sa Premiumom biraš do 90 dana, a sa Trip Passom link važi dok traje pass. Možeš da ga isključiš i ranije. |
| `faq.2.question` | Da li gosti nešto plaćaju? |
| `faq.2.answer` | Ne. Gosti nikad ne plaćaju. Deljenje je besplatno za do 2 putovanja istovremeno; za više ti treba Premium ili Trip Pass za to putovanje. |
| `faq.3.question` | Šta gosti ne mogu? |
| `faq.3.answer` | Ne mogu da menjaju ni brišu troškove, menjaju putovanje, dodaju učesnike, niti da biraju drugu valutu ili drugačiju podelu. To ostaje u aplikaciji. |
| `cta.title` | Probaj na sledećem putovanju |
| `cta.body` | Preuzmi Trevvy, napravi putovanje i pošalji društvu link. |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `meta.title` | Podjela troškova: prijateljima ne treba aplikacija \| Trevvy |
| `meta.description` | Pošalji poveznicu za goste: društvo u pregledniku vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez korisničkog računa. |
| `nav` | Prijatelji bez aplikacije |
| `eyebrow` | Poveznica za goste |
| `title` | Prijateljima ne treba aplikacija |
| `intro` | Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ poveznicu. U pregledniku vide tko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez otvaranja korisničkog računa. |
| `steps.0.title` | Podijeli putovanje |
| `steps.0.description` | U aplikaciji podijeli putovanje i izradi poveznicu za goste. Za dijeljenje ti treba besplatan Trevvy korisnički račun. |
| `steps.1.title` | Pošalji poveznicu |
| `steps.1.description` | Zalijepi je u WhatsApp, Viber ili bilo koji chat. Tko ima poveznicu, otvara putovanje u pregledniku. |
| `steps.2.title` | Svi vide isto |
| `steps.2.description` | Troškovi i uplate upisani preko poveznice stižu u aplikaciju, a stanje se osvježava za sve. |
| `see.title` | Što tvoji prijatelji vide |
| `see.items.0` | Naziv putovanja, valutu i imena sudionika |
| `see.items.1` | Stanje i predložene uplate |
| `see.items.2` | Popis troškova i tko je platio |
| `see.items.3` | Obrazac za novi trošak, podijeljen na jednake dijelove u valuti putovanja |
| `see.items.4` | Gumb kojim predloženu uplatu označe kao plaćenu |
| `mediaAlt` | Aplikacija Trevvy – sudionici putovanja |
| `limits.0` | Besplatna poveznica za goste vrijedi ograničeno vrijeme. S Premiumom biraš dulje trajanje (do 90 dana), a s Trip Passom poveznica vrijedi dok traje pass. |
| `limits.1` | Poveznicu možeš isključiti ili zamijeniti novom kad god želiš, u aplikaciji. |
| `limits.2` | Tko ima poveznicu, vidi imena sudionika i troškove putovanja, zato je šalji samo svom društvu. |
| `limits.3` | Gosti dodaju troškove podijeljene na jednake dijelove u valuti putovanja. Ne mogu mijenjati ni brisati troškove; ti možeš, u aplikaciji. |
| `limits.4` | Organizatoru trebaju aplikacija i korisnički račun za dijeljenje putovanja. |
| `faq.0.question` | Moraju li prijatelji nešto instalirati? |
| `faq.0.answer` | Ne. Poveznicu otvaraju u bilo kojem pregledniku na mobitelu ili računalu. Bez aplikacije, bez korisničkog računa, bez registracije. |
| `faq.1.question` | Koliko dugo poveznica vrijedi? |
| `faq.1.answer` | Besplatna poveznica vrijedi ograničeno vrijeme, a točan datum vidiš u aplikaciji kad je izradiš. S Premiumom biraš do 90 dana, a s Trip Passom poveznica vrijedi dok traje pass. Možeš je isključiti i ranije. |
| `faq.2.question` | Plaćaju li gosti nešto? |
| `faq.2.answer` | Ne. Gosti nikad ne plaćaju. Dijeljenje je besplatno za do 2 putovanja istodobno; za više ti treba Premium ili Trip Pass za to putovanje. |
| `faq.3.question` | Što gosti ne mogu? |
| `faq.3.answer` | Ne mogu mijenjati ni brisati troškove, mijenjati putovanje, dodavati sudionike, niti birati drugu valutu ili drukčiju podjelu. To ostaje u aplikaciji. |
| `cta.title` | Isprobaj na sljedećem putovanju |
| `cta.body` | Preuzmi Trevvy, izradi putovanje i pošalji društvu poveznicu. |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `meta.title` | Podjela troškova uz link, bez aplikacije \| Trevvy |
| `meta.description` | Pošalji link za goste: društvo u pregledniku vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez naloga. |
| `nav` | Prijatelji bez aplikacije |
| `eyebrow` | Link za goste |
| `title` | Prijateljima ne treba aplikacija |
| `intro` | Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ link. U pregledniku vide ko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez pravljenja naloga. |
| `steps.0.title` | Podijeli putovanje |
| `steps.0.description` | U aplikaciji podijeli putovanje i napravi link za goste. Za dijeljenje ti treba besplatan Trevvy nalog. |
| `steps.1.title` | Pošalji link |
| `steps.1.description` | Zalijepi ga u Viber, WhatsApp ili bilo koji chat. Ko ima link, otvara putovanje u pregledniku. |
| `steps.2.title` | Svi vide isto |
| `steps.2.description` | Troškovi i uplate upisani preko linka stižu u aplikaciju, a stanje se osvježava za sve. |
| `see.title` | Šta tvoji prijatelji vide |
| `see.items.0` | Naziv putovanja, valutu i imena učesnika |
| `see.items.1` | Stanje i predložene uplate |
| `see.items.2` | Spisak troškova i ko je platio |
| `see.items.3` | Formular za novi trošak, podijeljen na jednake dijelove u valuti putovanja |
| `see.items.4` | Dugme da predloženu uplatu označe kao plaćenu |
| `mediaAlt` | Trevvy aplikacija – učesnici putovanja |
| `limits.0` | Besplatan link za goste važi ograničeno vrijeme. S Premiumom biraš duže trajanje (do 90 dana), a s Trip Passom link važi dok traje pass. |
| `limits.1` | Link možeš isključiti ili zamijeniti novim kad god želiš, u aplikaciji. |
| `limits.2` | Ko ima link, vidi imena učesnika i troškove putovanja, zato ga šalji samo svom društvu. |
| `limits.3` | Gosti dodaju troškove podijeljene na jednake dijelove u valuti putovanja. Ne mogu mijenjati ni brisati troškove; ti možeš, u aplikaciji. |
| `limits.4` | Organizatoru trebaju aplikacija i nalog za dijeljenje putovanja. |
| `faq.0.question` | Moraju li prijatelji nešto instalirati? |
| `faq.0.answer` | Ne. Link otvaraju u bilo kojem pregledniku na telefonu ili računaru. Bez aplikacije, bez naloga, bez registracije. |
| `faq.1.question` | Koliko dugo link važi? |
| `faq.1.answer` | Besplatan link važi ograničeno vrijeme, a tačan datum vidiš u aplikaciji kad ga napraviš. S Premiumom biraš do 90 dana, a s Trip Passom link važi dok traje pass. Možeš ga isključiti i ranije. |
| `faq.2.question` | Plaćaju li gosti nešto? |
| `faq.2.answer` | Ne. Gosti nikad ne plaćaju. Dijeljenje je besplatno za do 2 putovanja istovremeno; za više ti treba Premium ili Trip Pass za to putovanje. |
| `faq.3.question` | Šta gosti ne mogu? |
| `faq.3.answer` | Ne mogu mijenjati ni brisati troškove, mijenjati putovanje, dodavati učesnike, niti birati drugu valutu ili drugačiju podjelu. To ostaje u aplikaciji. |
| `cta.title` | Probaj na sljedećem putovanju |
| `cta.body` | Preuzmi Trevvy, napravi putovanje i pošalji društvu link. |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `meta.title` | Split costs: your friends don't need the app \| Trevvy |
| `meta.description` | Send a guest link: friends see the balances, add expenses and mark payments in their browser, with no app and no account. |
| `nav` | Friends without the app |
| `eyebrow` | Guest link |
| `title` | Your friends don't need the app |
| `intro` | You keep the trip in Trevvy, your friends get a link. In their browser they see who owes whom, add an expense and mark a payment, without installing anything or creating an account. |
| `steps.0.title` | Share the trip |
| `steps.0.description` | In the app, share the trip and create a guest link. Sharing needs a free Trevvy account. |
| `steps.1.title` | Send the link |
| `steps.1.description` | Paste it into WhatsApp, Viber or any chat. Anyone with the link opens the trip in a browser. |
| `steps.2.title` | Everyone sees the same |
| `steps.2.description` | Expenses and payments added from the link reach the app, and the balances update for everyone. |
| `see.title` | What your friends see |
| `see.items.0` | The trip's name, its currency and the participants' names |
| `see.items.1` | The balances and the suggested payments |
| `see.items.2` | The list of expenses and who paid |
| `see.items.3` | A form to add an expense, split equally in the trip currency |
| `see.items.4` | A button to mark a suggested payment as paid |
| `mediaAlt` | Trevvy app – participants of a trip |
| `limits.0` | A free guest link is valid for a limited time. With Premium you choose a longer one (up to 90 days); with a Trip Pass the link lasts as long as the pass. |
| `limits.1` | You can turn the link off or replace it with a new one at any time in the app. |
| `limits.2` | Anyone with the link sees the participants' names and the trip's expenses, so send it to your group and no one else. |
| `limits.3` | Guests add expenses split equally in the trip currency. They cannot edit or delete expenses; you can, in the app. |
| `limits.4` | The organiser needs the app and an account to share the trip. |
| `faq.0.question` | Do my friends need to install anything? |
| `faq.0.answer` | No. They open the link in any browser on a phone or computer. No app, no account, no sign-up. |
| `faq.1.question` | How long does the guest link work? |
| `faq.1.answer` | A free link works for a limited time; the app shows the exact date when you create it. With Premium you choose up to 90 days, with a Trip Pass the link lasts as long as the pass. You can turn it off earlier. |
| `faq.2.question` | Do guests pay anything? |
| `faq.2.answer` | No. Guests never pay. Sharing is free for up to 2 trips at a time; for more you need Premium or a Trip Pass for that trip. |
| `faq.3.question` | What can't guests do? |
| `faq.3.answer` | They cannot edit or delete expenses, change the trip, add participants, or pick another currency or split. That stays in the app. |
| `cta.title` | Try it on your next trip |
| `cta.body` | Get Trevvy, create a trip and send your friends the link. |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `meta.title` | Kosten teilen: Freunde brauchen keine App \| Trevvy |
| `meta.description` | Schick einen Gast-Link: Freunde sehen den Stand im Browser, tragen Ausgaben ein und markieren Zahlungen, ohne App und ohne Konto. |
| `nav` | Freunde ohne App |
| `eyebrow` | Gast-Link |
| `title` | Deine Freunde brauchen keine App |
| `intro` | Du führst die Reise in Trevvy, deine Freunde bekommen einen Link. Im Browser sehen sie, wer wem was schuldet, tragen eine Ausgabe ein und markieren eine Zahlung, ohne Installation und ohne Konto. |
| `steps.0.title` | Reise teilen |
| `steps.0.description` | Teile die Reise in der App und erstelle einen Gast-Link. Zum Teilen brauchst du ein kostenloses Trevvy-Konto. |
| `steps.1.title` | Link schicken |
| `steps.1.description` | Füg ihn in WhatsApp, Signal oder einen anderen Chat ein. Wer den Link hat, öffnet die Reise im Browser. |
| `steps.2.title` | Alle sehen dasselbe |
| `steps.2.description` | Ausgaben und Zahlungen über den Link kommen in der App an, und der Stand wird für alle aktualisiert. |
| `see.title` | Was deine Freunde sehen |
| `see.items.0` | Name der Reise, Währung und die Namen der Teilnehmer |
| `see.items.1` | Den Stand und die vorgeschlagenen Zahlungen |
| `see.items.2` | Die Liste der Ausgaben und wer bezahlt hat |
| `see.items.3` | Ein Formular für eine neue Ausgabe, gleichmäßig aufgeteilt in der Reisewährung |
| `see.items.4` | Einen Button, um eine vorgeschlagene Zahlung als bezahlt zu markieren |
| `mediaAlt` | Trevvy App – Teilnehmer einer Reise |
| `limits.0` | Ein kostenloser Gast-Link gilt für eine begrenzte Zeit. Mit Premium wählst du eine längere Dauer (bis zu 90 Tage), mit einem Trip Pass gilt der Link, solange der Pass läuft. |
| `limits.1` | Du kannst den Link in der App jederzeit abschalten oder durch einen neuen ersetzen. |
| `limits.2` | Wer den Link hat, sieht die Namen der Teilnehmer und die Ausgaben der Reise. Schick ihn also nur an deine Gruppe. |
| `limits.3` | Gäste tragen Ausgaben gleichmäßig aufgeteilt in der Reisewährung ein. Sie können keine Ausgaben ändern oder löschen; das geht in der App. |
| `limits.4` | Wer organisiert, braucht die App und ein Konto, um die Reise zu teilen. |
| `faq.0.question` | Müssen meine Freunde etwas installieren? |
| `faq.0.answer` | Nein. Sie öffnen den Link in jedem Browser auf Handy oder Computer. Keine App, kein Konto, keine Registrierung. |
| `faq.1.question` | Wie lange gilt der Gast-Link? |
| `faq.1.answer` | Ein kostenloser Link gilt für eine begrenzte Zeit; das genaue Datum siehst du in der App, wenn du ihn erstellst. Mit Premium wählst du bis zu 90 Tage, mit einem Trip Pass gilt er, solange der Pass läuft. Du kannst ihn auch früher abschalten. |
| `faq.2.question` | Zahlen Gäste etwas? |
| `faq.2.answer` | Nein. Gäste zahlen nie. Teilen ist für bis zu 2 Reisen gleichzeitig kostenlos; für mehr brauchst du Premium oder einen Trip Pass für diese Reise. |
| `faq.3.question` | Was können Gäste nicht? |
| `faq.3.answer` | Sie können keine Ausgaben ändern oder löschen, die Reise nicht bearbeiten, keine Teilnehmer hinzufügen und keine andere Währung oder Aufteilung wählen. Das bleibt in der App. |
| `cta.title` | Probier es auf der nächsten Reise |
| `cta.body` | Lade Trevvy, leg eine Reise an und schick deinen Freunden den Link. |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `meta.title` | Gastos en grupo: tus amigos no necesitan la app \| Trevvy |
| `meta.description` | Envía un enlace para invitados: tus amigos ven el saldo, añaden gastos y marcan pagos desde el navegador, sin app y sin cuenta. |
| `nav` | Amigos sin la app |
| `eyebrow` | Enlace para invitados |
| `title` | Tus amigos no necesitan la app |
| `intro` | Tú llevas el viaje en Trevvy y tus amigos reciben un enlace. En el navegador ven quién debe a quién, añaden un gasto y marcan un pago, sin instalar nada y sin crear una cuenta. |
| `steps.0.title` | Comparte el viaje |
| `steps.0.description` | En la app, comparte el viaje y crea un enlace para invitados. Para compartir necesitas una cuenta gratuita de Trevvy. |
| `steps.1.title` | Envía el enlace |
| `steps.1.description` | Pégalo en WhatsApp, Telegram o cualquier chat. Quien tenga el enlace abre el viaje en el navegador. |
| `steps.2.title` | Todos ven lo mismo |
| `steps.2.description` | Los gastos y pagos añadidos desde el enlace llegan a la app y el saldo se actualiza para todos. |
| `see.title` | Lo que ven tus amigos |
| `see.items.0` | El nombre del viaje, la moneda y los nombres de los participantes |
| `see.items.1` | El saldo y los pagos sugeridos |
| `see.items.2` | La lista de gastos y quién pagó |
| `see.items.3` | Un formulario para añadir un gasto, dividido a partes iguales en la moneda del viaje |
| `see.items.4` | Un botón para marcar un pago sugerido como pagado |
| `mediaAlt` | App Trevvy: participantes de un viaje |
| `limits.0` | Un enlace gratuito para invitados es válido durante un tiempo limitado. Con Premium eliges una duración mayor (hasta 90 días) y con un Trip Pass dura lo mismo que el pase. |
| `limits.1` | Puedes desactivar el enlace o cambiarlo por uno nuevo cuando quieras, desde la app. |
| `limits.2` | Quien tenga el enlace ve los nombres de los participantes y los gastos del viaje, así que envíalo a tu grupo y a nadie más. |
| `limits.3` | Los invitados añaden gastos divididos a partes iguales en la moneda del viaje. No pueden editar ni borrar gastos; tú sí, en la app. |
| `limits.4` | Quien organiza necesita la app y una cuenta para compartir el viaje. |
| `faq.0.question` | ¿Mis amigos tienen que instalar algo? |
| `faq.0.answer` | No. Abren el enlace en cualquier navegador del móvil o del ordenador. Sin app, sin cuenta y sin registro. |
| `faq.1.question` | ¿Cuánto dura el enlace? |
| `faq.1.answer` | Un enlace gratuito dura un tiempo limitado; la fecha exacta la ves en la app al crearlo. Con Premium eliges hasta 90 días y con un Trip Pass dura lo mismo que el pase. Puedes desactivarlo antes. |
| `faq.2.question` | ¿Los invitados pagan algo? |
| `faq.2.answer` | No. Los invitados nunca pagan. Compartir es gratis para hasta 2 viajes a la vez; para más necesitas Premium o un Trip Pass para ese viaje. |
| `faq.3.question` | ¿Qué no pueden hacer los invitados? |
| `faq.3.answer` | No pueden editar ni borrar gastos, cambiar el viaje, añadir participantes ni elegir otra moneda u otra forma de dividir. Eso se hace en la app. |
| `cta.title` | Pruébalo en tu próximo viaje |
| `cta.body` | Descarga Trevvy, crea un viaje y envía el enlace a tus amigos. |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `meta.title` | Расходы в компании: друзьям не нужно приложение \| Trevvy |
| `meta.description` | Отправьте гостевую ссылку: друзья в браузере видят баланс, добавляют расходы и отмечают платежи без приложения и аккаунта. |
| `nav` | Друзья без приложения |
| `eyebrow` | Гостевая ссылка |
| `title` | Друзьям не нужно приложение |
| `intro` | Вы ведёте поездку в Trevvy, а друзья получают ссылку. В браузере они видят, кто кому должен, добавляют расход и отмечают платёж, ничего не устанавливая и не создавая аккаунт. |
| `steps.0.title` | Поделитесь поездкой |
| `steps.0.description` | В приложении поделитесь поездкой и создайте гостевую ссылку. Для этого нужен бесплатный аккаунт Trevvy. |
| `steps.1.title` | Отправьте ссылку |
| `steps.1.description` | Вставьте её в Telegram, WhatsApp или любой чат. У кого есть ссылка, тот открывает поездку в браузере. |
| `steps.2.title` | Все видят одно и то же |
| `steps.2.description` | Расходы и платежи, добавленные по ссылке, приходят в приложение, а баланс обновляется у всех. |
| `see.title` | Что видят друзья |
| `see.items.0` | Название поездки, валюту и имена участников |
| `see.items.1` | Баланс и предложенные платежи |
| `see.items.2` | Список расходов и кто платил |
| `see.items.3` | Форму нового расхода, который делится поровну в валюте поездки |
| `see.items.4` | Кнопку, чтобы отметить предложенный платёж как оплаченный |
| `mediaAlt` | Приложение Trevvy — участники поездки |
| `limits.0` | Бесплатная гостевая ссылка действует ограниченное время. С Premium можно выбрать срок дольше (до 90 дней), а с Trip Pass ссылка действует, пока действует пропуск. |
| `limits.1` | Ссылку можно в любой момент отключить или заменить новой в приложении. |
| `limits.2` | У кого есть ссылка, тот видит имена участников и расходы поездки, поэтому отправляйте её своей компании и никому больше. |
| `limits.3` | Гости добавляют расходы, которые делятся поровну в валюте поездки. Изменять и удалять расходы они не могут; вы можете, в приложении. |
| `limits.4` | Организатору нужны приложение и аккаунт, чтобы поделиться поездкой. |
| `faq.0.question` | Друзьям нужно что-то устанавливать? |
| `faq.0.answer` | Нет. Они открывают ссылку в любом браузере на телефоне или компьютере. Без приложения, без аккаунта, без регистрации. |
| `faq.1.question` | Сколько действует ссылка? |
| `faq.1.answer` | Бесплатная ссылка действует ограниченное время; точную дату вы увидите в приложении, когда создадите её. С Premium можно выбрать до 90 дней, с Trip Pass ссылка действует, пока действует пропуск. Отключить её можно и раньше. |
| `faq.2.question` | Гости что-нибудь платят? |
| `faq.2.answer` | Нет. Гости никогда не платят. Совместные поездки бесплатны: до 2 поездок одновременно; для большего нужен Premium или Trip Pass для этой поездки. |
| `faq.3.question` | Чего гости не могут? |
| `faq.3.answer` | Изменять и удалять расходы, менять поездку, добавлять участников, выбирать другую валюту или другой способ деления. Это делается в приложении. |
| `cta.title` | Попробуйте в следующей поездке |
| `cta.body` | Установите Trevvy, создайте поездку и отправьте друзьям ссылку. |

</details>

### /pay-with-qr/

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `meta.title` | Izmiri dug skeniranjem IPS QR koda \| Trevvy |
| `meta.description` | Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog za plaćanje se sam popuni. Provereno sa IPS QR kodom. |
| `nav` | Plati QR kodom |
| `eyebrow` | Plati QR kodom |
| `title` | Dug izmiren jednim skeniranjem |
| `intro` | Kad se društvo razračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos su već upisani. |
| `steps.0.title` | Otvori dug |
| `steps.0.description` | Na ekranu izmirenja dodirni „Plati QR kodom“ pored duga koji neko duguje tebi. |
| `steps.1.title` | Izaberi račun |
| `steps.1.description` | Upiši račun jednom ili izaberi neki koji si sačuvao u Podešavanjima. Ostaje na tvom telefonu. |
| `steps.2.title` | Prijatelj skenira |
| `steps.2.description` | Prijatelj skenira kod u aplikaciji banke, proveri uplatu i pošalje je. Ti zatim označiš dug kao plaćen. |
| `standards.title` | Podržani formati |
| `standards.intro` | Format zavisi od valute izmirenja putovanja. |
| `standards.caption` | QR formati za plaćanje po valuti izmirenja |
| `standards.country` | Zemlja |
| `standards.currency` | Valuta |
| `standards.format` | Format |
| `standards.status` | Status |
| `standards.tested` | Provereno sa aplikacijom banke |
| `standards.testing` | U fazi testiranja |
| `standards.note` | Do sada smo IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih sa aplikacijama banaka. |
| `standards.regions.ips` | Srbija |
| `standards.regions.epc` | Evrozona |
| `standards.regions.spayd` | Češka |
| `standards.regions.zbp` | Poljska |
| `standards.regions.swiss` | Švajcarska, Lihtenštajn |
| `mediaAlt` | Trevvy aplikacija – izmirenje sa zabeleženim uplatama |
| `limits.0` | Dugme „Plati QR kodom“ se pojavljuje kad je valuta izmirenja putovanja RSD, EUR, CZK, PLN ili CHF. |
| `limits.1` | Broj tvog računa ostaje na tvom telefonu. |
| `limits.2` | Trevvy ne prenosi novac i ne zna da li je prijatelj platio. Dug kao plaćen označavaš ti. |
| `limits.3` | Do sada je IPS QR kod proveren sa aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može da plati običnim prenosom. |
| `faq.0.question` | Da li je „Plati QR kodom“ besplatno? |
| `faq.0.answer` | Da, za sve. Ne treba ti ni Premium ni Trip Pass. |
| `faq.1.question` | Koje aplikacije banaka čitaju kod? |
| `faq.1.answer` | IPS QR kod smo skenirali pravom aplikacijom banke. Ostale formate još testiramo sa aplikacijama banaka; status je u tabeli iznad. |
| `faq.2.question` | Gde se čuva broj mog računa? |
| `faq.2.answer` | Na tvom telefonu. U Podešavanjima možeš da ga obrišeš kad god hoćeš. |
| `faq.3.question` | Da li Trevvy zna kad je dug plaćen? |
| `faq.3.answer` | Ne. Trevvy nije povezan sa tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji. |
| `cta.title` | Brže izmirenje na sledećem putovanju |
| `cta.body` | Preuzmi Trevvy i pokaži QR kod kad se društvo razračunava. |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `meta.title` | Podmiri dug skeniranjem QR koda \| Trevvy |
| `meta.description` | Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog se sam ispuni. Provjereno sa srpskim IPS QR kodom. |
| `nav` | Plati QR kodom |
| `eyebrow` | Plati QR kodom |
| `title` | Dug podmiren jednim skeniranjem |
| `intro` | Kad se društvo obračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos već su upisani. |
| `steps.0.title` | Otvori dug |
| `steps.0.description` | Na zaslonu podmirenja dodirni „Plati QR kodom” uz dug koji netko duguje tebi. |
| `steps.1.title` | Odaberi račun |
| `steps.1.description` | Upiši račun jednom ili odaberi neki koji si spremio u Postavkama. Ostaje na tvom mobitelu. |
| `steps.2.title` | Prijatelj skenira |
| `steps.2.description` | Prijatelj skenira kod u aplikaciji banke, provjeri uplatu i pošalje je. Ti zatim označiš dug kao plaćen. |
| `standards.title` | Podržani formati |
| `standards.intro` | Format ovisi o valuti podmirenja putovanja. |
| `standards.caption` | QR formati za plaćanje po valuti podmirenja |
| `standards.country` | Zemlja |
| `standards.currency` | Valuta |
| `standards.format` | Format |
| `standards.status` | Status |
| `standards.tested` | Provjereno s aplikacijom banke |
| `standards.testing` | U fazi testiranja |
| `standards.note` | Dosad smo srpski IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih s aplikacijama banaka. |
| `standards.regions.ips` | Srbija |
| `standards.regions.epc` | Eurozona |
| `standards.regions.spayd` | Češka |
| `standards.regions.zbp` | Poljska |
| `standards.regions.swiss` | Švicarska, Lihtenštajn |
| `mediaAlt` | Aplikacija Trevvy – podmirenje sa zabilježenim uplatama |
| `limits.0` | Gumb „Plati QR kodom” pojavljuje se kad je valuta podmirenja putovanja RSD, EUR, CZK, PLN ili CHF. |
| `limits.1` | Broj tvog računa ostaje na tvom mobitelu. |
| `limits.2` | Trevvy ne prenosi novac i ne zna je li prijatelj platio. Dug kao plaćen označavaš ti. |
| `limits.3` | Dosad je srpski IPS QR kod provjeren s aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može platiti običnom uplatom. |
| `faq.0.question` | Je li „Plati QR kodom” besplatno? |
| `faq.0.answer` | Da, za sve. Ne treba ti ni Premium ni Trip Pass. |
| `faq.1.question` | Koje aplikacije banaka čitaju kod? |
| `faq.1.answer` | Srpski IPS QR kod skenirali smo pravom aplikacijom banke. Ostale formate još testiramo s aplikacijama banaka; status je u tablici iznad. |
| `faq.2.question` | Gdje se čuva broj mog računa? |
| `faq.2.answer` | Na tvom mobitelu. U Postavkama ga možeš obrisati kad god želiš. |
| `faq.3.question` | Zna li Trevvy kad je dug plaćen? |
| `faq.3.answer` | Ne. Trevvy nije povezan s tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji. |
| `cta.title` | Brže podmirenje na sljedećem putovanju |
| `cta.body` | Preuzmi Trevvy i pokaži QR kod kad se društvo obračunava. |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `meta.title` | Izmiri dug skeniranjem QR koda \| Trevvy |
| `meta.description` | Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog se sam popuni. Provjereno sa srpskim IPS QR kodom. |
| `nav` | Plati QR kodom |
| `eyebrow` | Plati QR kodom |
| `title` | Dug izmiren jednim skeniranjem |
| `intro` | Kad se društvo razračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos su već upisani. |
| `steps.0.title` | Otvori dug |
| `steps.0.description` | Na ekranu izmirenja dodirni „Plati QR kodom“ pored duga koji neko duguje tebi. |
| `steps.1.title` | Izaberi račun |
| `steps.1.description` | Upiši račun jednom ili izaberi neki koji si sačuvao u Postavkama. Ostaje na tvom telefonu. |
| `steps.2.title` | Prijatelj skenira |
| `steps.2.description` | Prijatelj skenira kod u aplikaciji banke, provjeri uplatu i pošalje je. Ti onda označiš dug kao plaćen. |
| `standards.title` | Podržani formati |
| `standards.intro` | Format zavisi od valute izmirenja putovanja. |
| `standards.caption` | QR formati za plaćanje po valuti izmirenja |
| `standards.country` | Zemlja |
| `standards.currency` | Valuta |
| `standards.format` | Format |
| `standards.status` | Status |
| `standards.tested` | Provjereno s aplikacijom banke |
| `standards.testing` | U fazi testiranja |
| `standards.note` | Do sada smo srpski IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih s aplikacijama banaka. |
| `standards.regions.ips` | Srbija |
| `standards.regions.epc` | Eurozona |
| `standards.regions.spayd` | Češka |
| `standards.regions.zbp` | Poljska |
| `standards.regions.swiss` | Švicarska, Lihtenštajn |
| `mediaAlt` | Trevvy aplikacija – izmirenje sa zabilježenim uplatama |
| `limits.0` | Dugme „Plati QR kodom“ se pojavljuje kad je valuta izmirenja putovanja RSD, EUR, CZK, PLN ili CHF. |
| `limits.1` | Broj tvog računa ostaje na tvom telefonu. |
| `limits.2` | Trevvy ne prenosi novac i ne zna da li je prijatelj platio. Dug kao plaćen označavaš ti. |
| `limits.3` | Do sada je srpski IPS QR kod provjeren s aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može platiti običnom uplatom. |
| `faq.0.question` | Da li je „Plati QR kodom“ besplatno? |
| `faq.0.answer` | Da, za sve. Ne treba ti ni Premium ni Trip Pass. |
| `faq.1.question` | Koje aplikacije banaka čitaju kod? |
| `faq.1.answer` | Srpski IPS QR kod skenirali smo pravom aplikacijom banke. Ostale formate još testiramo s aplikacijama banaka; status je u tabeli iznad. |
| `faq.2.question` | Gdje se čuva broj mog računa? |
| `faq.2.answer` | Na tvom telefonu. U Postavkama ga možeš obrisati kad god želiš. |
| `faq.3.question` | Da li Trevvy zna kad je dug plaćen? |
| `faq.3.answer` | Ne. Trevvy nije povezan s tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji. |
| `cta.title` | Brže izmirenje na sljedećem putovanju |
| `cta.body` | Preuzmi Trevvy i pokaži QR kod kad se društvo razračunava. |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `meta.title` | Pay back a debt with a bank QR code \| Trevvy |
| `meta.description` | Trevvy shows a bank payment QR code for a debt. Your friend scans it in their bank app and the payment is filled in. Tested with the Serbian IPS QR. |
| `nav` | Pay with QR |
| `eyebrow` | Pay with QR |
| `title` | Pay back with one scan |
| `intro` | When the group settles up, Trevvy shows a payment QR code for a debt. Your friend scans it in their bank app, and your account, your name and the amount are already filled in. |
| `steps.0.title` | Open the debt |
| `steps.0.description` | On the settle-up screen, tap “Pay with QR” next to a debt someone owes you. |
| `steps.1.title` | Choose your account |
| `steps.1.description` | Enter your account once, or pick one you saved in Settings. It stays on your phone. |
| `steps.2.title` | Your friend scans |
| `steps.2.description` | Your friend scans the code in their bank app, checks the payment and sends it. Then you mark the debt as paid. |
| `standards.title` | Supported formats |
| `standards.intro` | The format follows the settlement currency of the trip. |
| `standards.caption` | Payment QR formats by settlement currency |
| `standards.country` | Country |
| `standards.currency` | Currency |
| `standards.format` | Format |
| `standards.status` | Status |
| `standards.tested` | Tested with a bank app |
| `standards.testing` | Being tested |
| `standards.note` | So far we have scanned the Serbian IPS QR with a real bank app. The other formats follow their published specifications and are being tested with bank apps. |
| `standards.regions.ips` | Serbia |
| `standards.regions.epc` | Euro area |
| `standards.regions.spayd` | Czechia |
| `standards.regions.zbp` | Poland |
| `standards.regions.swiss` | Switzerland, Liechtenstein |
| `mediaAlt` | Trevvy app – settle-up screen with recorded payments |
| `limits.0` | “Pay with QR” appears when the trip's settlement currency is RSD, EUR, CZK, PLN or CHF. |
| `limits.1` | Your account number stays on your phone. |
| `limits.2` | Trevvy does not move money and does not know whether your friend paid. You mark the debt as paid. |
| `limits.3` | So far the Serbian IPS QR has been tested with a bank app. If a bank app doesn't read the code, your friend can still pay by a normal transfer. |
| `faq.0.question` | Is “Pay with QR” free? |
| `faq.0.answer` | Yes, for everyone. You don't need Premium or a Trip Pass. |
| `faq.1.question` | Which bank apps read the code? |
| `faq.1.answer` | We have scanned the Serbian IPS QR with a real bank app. The other formats are still being tested with bank apps; the table above shows the status. |
| `faq.2.question` | Where is my account number stored? |
| `faq.2.answer` | On your phone. You can delete it in Settings at any time. |
| `faq.3.question` | Does Trevvy know when the debt is paid? |
| `faq.3.answer` | No. Trevvy is not connected to your bank. When the money arrives, mark the debt as paid in the app. |
| `cta.title` | Settle up faster on your next trip |
| `cta.body` | Get Trevvy and show the QR code when the group settles up. |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `meta.title` | Schulden per Bank-QR-Code zurückzahlen \| Trevvy |
| `meta.description` | Trevvy zeigt einen Zahlungs-QR-Code für eine Schuld. Freunde scannen ihn in der Banking-App, die Überweisung ist ausgefüllt. Getestet mit IPS-QR (Serbien). |
| `nav` | Mit QR bezahlen |
| `eyebrow` | Mit QR bezahlen |
| `title` | Zurückzahlen mit einem Scan |
| `intro` | Wenn die Gruppe abrechnet, zeigt Trevvy einen Zahlungs-QR-Code für eine Schuld. Dein Freund scannt ihn in seiner Banking-App, und Konto, Name und Betrag sind schon eingetragen. |
| `steps.0.title` | Schuld öffnen |
| `steps.0.description` | Tippe in der Abrechnung bei einer Schuld, die dir jemand schuldet, auf „Mit QR bezahlen“. |
| `steps.1.title` | Konto wählen |
| `steps.1.description` | Gib dein Konto einmal ein oder wähle eines, das du in den Einstellungen gespeichert hast. Es bleibt auf deinem Handy. |
| `steps.2.title` | Scannen lassen |
| `steps.2.description` | Dein Freund scannt den Code in der Banking-App, prüft die Zahlung und schickt sie ab. Danach markierst du die Schuld als bezahlt. |
| `standards.title` | Unterstützte Formate |
| `standards.intro` | Das Format richtet sich nach der Abrechnungswährung der Reise. |
| `standards.caption` | Zahlungs-QR-Formate nach Abrechnungswährung |
| `standards.country` | Land |
| `standards.currency` | Währung |
| `standards.format` | Format |
| `standards.status` | Status |
| `standards.tested` | Mit Banking-App getestet |
| `standards.testing` | Wird getestet |
| `standards.note` | Bisher haben wir den serbischen IPS-QR mit einer echten Banking-App gescannt. Die anderen Formate folgen ihren veröffentlichten Spezifikationen und werden mit Banking-Apps getestet. |
| `standards.regions.ips` | Serbien |
| `standards.regions.epc` | Euroraum |
| `standards.regions.spayd` | Tschechien |
| `standards.regions.zbp` | Polen |
| `standards.regions.swiss` | Schweiz, Liechtenstein |
| `mediaAlt` | Trevvy App – Abrechnung mit erfassten Zahlungen |
| `limits.0` | „Mit QR bezahlen“ erscheint, wenn die Abrechnungswährung der Reise RSD, EUR, CZK, PLN oder CHF ist. |
| `limits.1` | Deine Kontonummer bleibt auf deinem Handy. |
| `limits.2` | Trevvy bewegt kein Geld und weiß nicht, ob dein Freund bezahlt hat. Du markierst die Schuld als bezahlt. |
| `limits.3` | Bisher ist der serbische IPS-QR mit einer Banking-App getestet. Liest eine Banking-App den Code nicht, kann dein Freund trotzdem normal überweisen. |
| `faq.0.question` | Ist „Mit QR bezahlen“ kostenlos? |
| `faq.0.answer` | Ja, für alle. Du brauchst weder Premium noch einen Trip Pass. |
| `faq.1.question` | Welche Banking-Apps lesen den Code? |
| `faq.1.answer` | Den serbischen IPS-QR haben wir mit einer echten Banking-App gescannt. Die anderen Formate testen wir noch mit Banking-Apps; den Stand zeigt die Tabelle oben. |
| `faq.2.question` | Wo wird meine Kontonummer gespeichert? |
| `faq.2.answer` | Auf deinem Handy. In den Einstellungen kannst du sie jederzeit löschen. |
| `faq.3.question` | Weiß Trevvy, wann die Schuld bezahlt ist? |
| `faq.3.answer` | Nein. Trevvy ist nicht mit deiner Bank verbunden. Wenn das Geld da ist, markiere die Schuld in der App als bezahlt. |
| `cta.title` | Auf der nächsten Reise schneller abrechnen |
| `cta.body` | Lade Trevvy und zeig den QR-Code, wenn die Gruppe abrechnet. |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `meta.title` | Paga una deuda con un código QR bancario \| Trevvy |
| `meta.description` | Trevvy muestra un código QR de pago para una deuda. Tu amigo lo escanea en la app de su banco y la transferencia se rellena. Probado con el QR IPS serbio. |
| `nav` | Pagar con QR |
| `eyebrow` | Pagar con QR |
| `title` | Devuelve el dinero con un escaneo |
| `intro` | Cuando el grupo ajusta cuentas, Trevvy muestra un código QR de pago para una deuda. Tu amigo lo escanea en la app de su banco y tu cuenta, tu nombre y el importe ya están puestos. |
| `steps.0.title` | Abre la deuda |
| `steps.0.description` | En la pantalla de ajuste de cuentas, toca «Pagar con QR» junto a una deuda que te deben. |
| `steps.1.title` | Elige tu cuenta |
| `steps.1.description` | Escribe tu cuenta una vez o elige una que guardaste en Ajustes. Se queda en tu móvil. |
| `steps.2.title` | Tu amigo escanea |
| `steps.2.description` | Tu amigo escanea el código en la app de su banco, revisa el pago y lo envía. Después marcas la deuda como pagada. |
| `standards.title` | Formatos compatibles |
| `standards.intro` | El formato depende de la moneda de liquidación del viaje. |
| `standards.caption` | Formatos de QR de pago por moneda de liquidación |
| `standards.country` | País |
| `standards.currency` | Moneda |
| `standards.format` | Formato |
| `standards.status` | Estado |
| `standards.tested` | Probado con una app bancaria |
| `standards.testing` | En pruebas |
| `standards.note` | Hasta ahora hemos escaneado el QR IPS de Serbia con una app bancaria real. Los demás formatos siguen sus especificaciones publicadas y los estamos probando con apps bancarias. |
| `standards.regions.ips` | Serbia |
| `standards.regions.epc` | Zona euro |
| `standards.regions.spayd` | Chequia |
| `standards.regions.zbp` | Polonia |
| `standards.regions.swiss` | Suiza, Liechtenstein |
| `mediaAlt` | App Trevvy: ajuste de cuentas con pagos registrados |
| `limits.0` | «Pagar con QR» aparece cuando la moneda de liquidación del viaje es RSD, EUR, CZK, PLN o CHF. |
| `limits.1` | El número de tu cuenta se queda en tu móvil. |
| `limits.2` | Trevvy no mueve dinero ni sabe si tu amigo pagó. Tú marcas la deuda como pagada. |
| `limits.3` | Hasta ahora el QR IPS de Serbia se ha probado con una app bancaria. Si la app del banco no lee el código, tu amigo puede pagar con una transferencia normal. |
| `faq.0.question` | ¿«Pagar con QR» es gratis? |
| `faq.0.answer` | Sí, para todos. No necesitas Premium ni un Trip Pass. |
| `faq.1.question` | ¿Qué apps bancarias leen el código? |
| `faq.1.answer` | Hemos escaneado el QR IPS de Serbia con una app bancaria real. Los demás formatos aún los estamos probando con apps bancarias; la tabla de arriba muestra el estado. |
| `faq.2.question` | ¿Dónde se guarda el número de mi cuenta? |
| `faq.2.answer` | En tu móvil. Puedes borrarlo en Ajustes cuando quieras. |
| `faq.3.question` | ¿Sabe Trevvy cuándo se pagó la deuda? |
| `faq.3.answer` | No. Trevvy no está conectado a tu banco. Cuando llegue el dinero, marca la deuda como pagada en la app. |
| `cta.title` | Ajusta cuentas más rápido en tu próximo viaje |
| `cta.body` | Descarga Trevvy y muestra el código QR cuando el grupo ajuste cuentas. |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `meta.title` | Верните долг по банковскому QR-коду \| Trevvy |
| `meta.description` | Trevvy показывает QR-код для оплаты долга. Друг сканирует его в приложении банка, и платёж уже заполнен. Проверено с сербским IPS QR. |
| `nav` | Оплатить по QR |
| `eyebrow` | Оплатить по QR |
| `title` | Вернуть долг одним сканированием |
| `intro` | Когда компания рассчитывается, Trevvy показывает QR-код для оплаты долга. Друг сканирует его в приложении своего банка, а ваш счёт, имя и сумма уже заполнены. |
| `steps.0.title` | Откройте долг |
| `steps.0.description` | На экране расчётов нажмите «Оплатить по QR» рядом с долгом, который должны вам. |
| `steps.1.title` | Выберите счёт |
| `steps.1.description` | Введите счёт один раз или выберите сохранённый в настройках. Он остаётся на вашем телефоне. |
| `steps.2.title` | Друг сканирует |
| `steps.2.description` | Друг сканирует код в банковском приложении, проверяет платёж и отправляет его. Потом вы отмечаете долг как оплаченный. |
| `standards.title` | Поддерживаемые форматы |
| `standards.intro` | Формат зависит от валюты расчётов поездки. |
| `standards.caption` | Форматы платёжных QR-кодов по валюте расчётов |
| `standards.country` | Страна |
| `standards.currency` | Валюта |
| `standards.format` | Формат |
| `standards.status` | Статус |
| `standards.tested` | Проверено в банковском приложении |
| `standards.testing` | Проходит проверку |
| `standards.note` | Пока мы отсканировали настоящим банковским приложением сербский IPS QR. Остальные форматы сделаны по опубликованным спецификациям и проходят проверку в банковских приложениях. |
| `standards.regions.ips` | Сербия |
| `standards.regions.epc` | Еврозона |
| `standards.regions.spayd` | Чехия |
| `standards.regions.zbp` | Польша |
| `standards.regions.swiss` | Швейцария, Лихтенштейн |
| `mediaAlt` | Приложение Trevvy — расчёты с записанными платежами |
| `limits.0` | «Оплатить по QR» появляется, если валюта расчётов поездки — RSD, EUR, CZK, PLN или CHF. |
| `limits.1` | Номер вашего счёта остаётся на вашем телефоне. |
| `limits.2` | Trevvy не переводит деньги и не знает, заплатил ли друг. Долг как оплаченный отмечаете вы. |
| `limits.3` | Пока с банковским приложением проверен сербский IPS QR. Если приложение банка не читает код, друг может заплатить обычным переводом. |
| `faq.0.question` | «Оплатить по QR» — это бесплатно? |
| `faq.0.answer` | Да, для всех. Не нужны ни Premium, ни Trip Pass. |
| `faq.1.question` | Какие банковские приложения читают код? |
| `faq.1.answer` | Сербский IPS QR мы отсканировали настоящим банковским приложением. Остальные форматы ещё проходят проверку в банковских приложениях; статус — в таблице выше. |
| `faq.2.question` | Где хранится номер моего счёта? |
| `faq.2.answer` | На вашем телефоне. Удалить его можно в настройках в любой момент. |
| `faq.3.question` | Trevvy знает, когда долг оплачен? |
| `faq.3.answer` | Нет. Trevvy не подключён к вашему банку. Когда деньги придут, отметьте долг как оплаченный в приложении. |
| `cta.title` | Рассчитывайтесь быстрее в следующей поездке |
| `cta.body` | Установите Trevvy и покажите QR-код, когда компания рассчитывается. |

</details>

### /scan-receipts/ (the country table reuses the existing landing country texts, unchanged)

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `meta.title` | Skeniranje fiskalnih računa za podelu troškova \| Trevvy |
| `meta.description` | Skeniraj fiskalni QR kod sa računa iz Srbije, Hrvatske, Crne Gore, Republike Srpske i Slovenije ili koristi OCR. Premium ili Trip Pass. |
| `nav` | Skeniranje računa |
| `eyebrow` | Skeniranje računa |
| `title` | Od računa do troška za par sekundi |
| `intro` | Skeniraj fiskalni QR kod sa računa i Trevvy popuni trošak: iznos, datum i valutu, zavisno od zemlje. Za ostale račune OCR čita odštampani tekst. Skeniranje je deo Premium paketa i Trip Passa. |
| `steps.0.title` | Otvori skener |
| `steps.0.description` | U putovanju otvori skener računa. |
| `steps.1.title` | Skeniraj kod |
| `steps.1.description` | Uperi kameru u fiskalni QR kod ili fotografiši odštampani račun za OCR. |
| `steps.2.title` | Proveri i sačuvaj |
| `steps.2.description` | Proveri iznos, valutu i datum, izaberi ko deli trošak i sačuvaj ga. |
| `countries.title` | Podržane zemlje |
| `countries.intro` | Šta se čita iz fiskalnog QR koda, zavisi od zemlje. |
| `countries.caption` | Fiskalni QR računi po zemljama |
| `countries.country` | Zemlja |
| `countries.details` | Šta se popunjava |
| `mediaAlt` | Trevvy aplikacija – forma za novi trošak |
| `limits.0` | Skeniranje je Premium funkcija; Trip Pass ga otključava za jedno putovanje. |
| `limits.1` | U Sloveniji QR kod nema iznos, pa ga upisuješ ručno. |
| `limits.2` | Naziv prodavnice ili firme se dodaje kad si na mreži. |
| `limits.3` | OCR radi sa odštampanim računima iz bilo koje zemlje, ali rezultat zavisi od fotografije, jezika i rasporeda teksta. |
| `limits.4` | Pre čuvanja uvek proveri iznos, valutu i datum. |
| `limits.5` | Račun postaje jedan trošak; podela po stavkama nije dostupna. |
| `faq.0.question` | Da li je skeniranje računa besplatno? |
| `faq.0.answer` | Ne. Deo je Premium paketa, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podela troškova su besplatni. |
| `faq.1.question` | Da li skeniranje radi bez interneta? |
| `faq.1.answer` | U Hrvatskoj i Crnoj Gori da. U Srbiji i Republici Srpskoj iznos, datum i valuta se čitaju bez interneta, a naziv prodavnice se dodaje kad si na mreži. U Sloveniji se bez interneta čita datum. |
| `faq.2.question` | Šta sa računima iz drugih zemalja? |
| `faq.2.answer` | Koristi OCR na odštampanom računu i proveri rezultat: zavisi od kvaliteta fotografije, jezika i rasporeda teksta. |
| `faq.3.question` | Mogu li da podelim račun po stavkama? |
| `faq.3.answer` | Ne. Račun se dodaje kao jedan trošak, koji možeš da podeliš na jednake delove, procentualno, tačnim iznosima ili po udelima. |
| `cta.title` | Skeniraj sledeći račun |
| `cta.body` | Preuzmi Trevvy; skeniranje dobijaš uz Premium i uz Trip Pass. |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `meta.title` | Skeniranje fiskalnih računa za podjelu troškova \| Trevvy |
| `meta.description` | Skeniraj fiskalni QR kod s računa iz Hrvatske, Crne Gore, Srbije, Republike Srpske i Slovenije ili koristi OCR. Premium ili Trip Pass. |
| `nav` | Skeniranje računa |
| `eyebrow` | Skeniranje računa |
| `title` | Od računa do troška u par sekundi |
| `intro` | Skeniraj fiskalni QR kod s računa i Trevvy ispuni trošak: iznos, datum i valutu, ovisno o zemlji. Za ostale račune OCR čita ispisani tekst. Skeniranje je dio Premiuma i Trip Passa. |
| `steps.0.title` | Otvori skener |
| `steps.0.description` | U putovanju otvori skener računa. |
| `steps.1.title` | Skeniraj kod |
| `steps.1.description` | Usmjeri kameru prema fiskalnom QR kodu ili fotografiraj ispisani račun za OCR. |
| `steps.2.title` | Provjeri i spremi |
| `steps.2.description` | Provjeri iznos, valutu i datum, odaberi tko dijeli trošak i spremi ga. |
| `countries.title` | Podržane zemlje |
| `countries.intro` | Što se čita iz fiskalnog QR koda, ovisi o zemlji. |
| `countries.caption` | Fiskalni QR računi po zemljama |
| `countries.country` | Zemlja |
| `countries.details` | Što se ispunjava |
| `mediaAlt` | Aplikacija Trevvy – obrazac za novi trošak |
| `limits.0` | Skeniranje je Premium značajka; Trip Pass ga otključava za jedno putovanje. |
| `limits.1` | U Sloveniji QR kod nema iznos, pa ga upisuješ ručno. |
| `limits.2` | Naziv trgovine ili tvrtke dodaje se kad si na mreži. |
| `limits.3` | OCR radi s ispisanim računima iz bilo koje zemlje, ali rezultat ovisi o fotografiji, jeziku i rasporedu teksta. |
| `limits.4` | Prije spremanja uvijek provjeri iznos, valutu i datum. |
| `limits.5` | Račun postaje jedan trošak; podjela po stavkama nije dostupna. |
| `faq.0.question` | Je li skeniranje računa besplatno? |
| `faq.0.answer` | Nije. Dio je Premiuma, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podjela troškova su besplatni. |
| `faq.1.question` | Radi li skeniranje bez interneta? |
| `faq.1.answer` | U Hrvatskoj i Crnoj Gori da. U Srbiji i Republici Srpskoj iznos, datum i valuta čitaju se bez interneta, a naziv trgovine dodaje se kad si na mreži. U Sloveniji se bez interneta čita datum. |
| `faq.2.question` | A računi iz drugih zemalja? |
| `faq.2.answer` | Koristi OCR na ispisanom računu i provjeri rezultat: ovisi o kvaliteti fotografije, jeziku i rasporedu teksta. |
| `faq.3.question` | Mogu li podijeliti račun po stavkama? |
| `faq.3.answer` | Ne. Račun se dodaje kao jedan trošak, koji možeš podijeliti na jednake dijelove, postotno, točnim iznosima ili po udjelima. |
| `cta.title` | Skeniraj sljedeći račun |
| `cta.body` | Preuzmi Trevvy; skeniranje dobivaš uz Premium i uz Trip Pass. |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `meta.title` | Skeniranje fiskalnih računa i podjela troškova \| Trevvy |
| `meta.description` | Skeniraj fiskalni QR kod s računa iz Republike Srpske, Srbije, Hrvatske, Crne Gore i Slovenije ili koristi OCR. Premium ili Trip Pass. |
| `nav` | Skeniranje računa |
| `eyebrow` | Skeniranje računa |
| `title` | Od računa do troška za par sekundi |
| `intro` | Skeniraj fiskalni QR kod s računa i Trevvy popuni trošak: iznos, datum i valutu, zavisno od zemlje. Za ostale račune OCR čita odštampani tekst. Skeniranje je dio Premium paketa i Trip Passa. |
| `steps.0.title` | Otvori skener |
| `steps.0.description` | U putovanju otvori skener računa. |
| `steps.1.title` | Skeniraj kod |
| `steps.1.description` | Usmjeri kameru u fiskalni QR kod ili fotografiši odštampani račun za OCR. |
| `steps.2.title` | Provjeri i sačuvaj |
| `steps.2.description` | Provjeri iznos, valutu i datum, izaberi ko dijeli trošak i sačuvaj ga. |
| `countries.title` | Podržane zemlje |
| `countries.intro` | Šta se čita iz fiskalnog QR koda, zavisi od zemlje. |
| `countries.caption` | Fiskalni QR računi po zemljama |
| `countries.country` | Zemlja |
| `countries.details` | Šta se popunjava |
| `mediaAlt` | Trevvy aplikacija – formular za novi trošak |
| `limits.0` | Skeniranje je Premium funkcija; Trip Pass ga otključava za jedno putovanje. |
| `limits.1` | U Sloveniji QR kod nema iznos, pa ga upisuješ ručno. |
| `limits.2` | Naziv prodavnice ili firme dodaje se kad si na mreži. |
| `limits.3` | OCR radi s odštampanim računima iz bilo koje zemlje, ali rezultat zavisi od fotografije, jezika i rasporeda teksta. |
| `limits.4` | Prije čuvanja uvijek provjeri iznos, valutu i datum. |
| `limits.5` | Račun postaje jedan trošak; podjela po stavkama nije dostupna. |
| `faq.0.question` | Da li je skeniranje računa besplatno? |
| `faq.0.answer` | Ne. Dio je Premium paketa, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podjela troškova su besplatni. |
| `faq.1.question` | Da li skeniranje radi bez interneta? |
| `faq.1.answer` | U Hrvatskoj i Crnoj Gori da. U Republici Srpskoj i Srbiji iznos, datum i valuta se čitaju bez interneta, a naziv prodavnice se dodaje kad si na mreži. U Sloveniji se bez interneta čita datum. |
| `faq.2.question` | Šta s računima iz drugih zemalja? |
| `faq.2.answer` | Koristi OCR na odštampanom računu i provjeri rezultat: zavisi od kvaliteta fotografije, jezika i rasporeda teksta. To važi i za račune iz Federacije BiH. |
| `faq.3.question` | Mogu li podijeliti račun po stavkama? |
| `faq.3.answer` | Ne. Račun se dodaje kao jedan trošak, koji možeš podijeliti na jednake dijelove, procentualno, tačnim iznosima ili po udjelima. |
| `cta.title` | Skeniraj sljedeći račun |
| `cta.body` | Preuzmi Trevvy; skeniranje dobijaš uz Premium i uz Trip Pass. |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `meta.title` | Scan fiscal receipts into shared expenses \| Trevvy |
| `meta.description` | Scan the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia, or use OCR. Premium or Trip Pass. |
| `nav` | Scan receipts |
| `eyebrow` | Receipt scanning |
| `title` | From receipt to expense in seconds |
| `intro` | Scan the fiscal QR code on a receipt and Trevvy fills in the expense: amount, date and currency, depending on the country. For other receipts, OCR reads the printed text. Scanning is part of Premium and of a Trip Pass. |
| `steps.0.title` | Open the scanner |
| `steps.0.description` | In the trip, open the receipt scanner. |
| `steps.1.title` | Scan the code |
| `steps.1.description` | Point the camera at the fiscal QR code, or take a photo of a printed receipt for OCR. |
| `steps.2.title` | Check and save |
| `steps.2.description` | Check the amount, currency and date, choose who shares the expense, and save it. |
| `countries.title` | Supported countries |
| `countries.intro` | What is read from the fiscal QR code depends on the country. |
| `countries.caption` | Fiscal QR receipts by country |
| `countries.country` | Country |
| `countries.details` | What is filled in |
| `mediaAlt` | Trevvy app – form for a new expense |
| `limits.0` | Scanning is a Premium feature; a Trip Pass unlocks it for one trip. |
| `limits.1` | In Slovenia the QR code has no amount, so you enter it yourself. |
| `limits.2` | Shop and company names are added when you are online. |
| `limits.3` | OCR works on printed receipts from any country, but the result depends on the photo, the language and the layout. |
| `limits.4` | Always check the amount, currency and date before saving. |
| `limits.5` | A receipt becomes one expense; splitting it item by item is not available. |
| `faq.0.question` | Is receipt scanning free? |
| `faq.0.answer` | No. It is part of Premium, and a Trip Pass unlocks it for one trip. Recording and splitting expenses by hand is free. |
| `faq.1.question` | Does scanning work offline? |
| `faq.1.answer` | In Croatia and Montenegro, yes. In Serbia and Republika Srpska the amount, date and currency are read offline and the shop name is added when you are online. In Slovenia the date is read offline. |
| `faq.2.question` | What about receipts from other countries? |
| `faq.2.answer` | Use OCR on the printed receipt and check the result: it depends on the photo quality, the language and the layout. |
| `faq.3.question` | Can I split a receipt by items? |
| `faq.3.answer` | No. The receipt is added as one expense, which you can split equally, by percentage, by exact amounts or by shares. |
| `cta.title` | Scan your next receipt |
| `cta.body` | Get Trevvy; scanning comes with Premium and with a Trip Pass. |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `meta.title` | Kassenbelege scannen und Kosten teilen \| Trevvy |
| `meta.description` | Scanne den Fiskal-QR-Code auf Belegen aus Kroatien, Montenegro, Serbien, der Republika Srpska und Slowenien oder nutze OCR. Premium oder Trip Pass. |
| `nav` | Belege scannen |
| `eyebrow` | Belege scannen |
| `title` | Vom Beleg zur Ausgabe in Sekunden |
| `intro` | Scanne den Fiskal-QR-Code auf einem Beleg, und Trevvy füllt die Ausgabe aus: Betrag, Datum und Währung, je nach Land. Bei anderen Belegen liest OCR den gedruckten Text. Scannen gehört zu Premium und zum Trip Pass. |
| `steps.0.title` | Scanner öffnen |
| `steps.0.description` | Öffne in der Reise den Belegscanner. |
| `steps.1.title` | Code scannen |
| `steps.1.description` | Richte die Kamera auf den Fiskal-QR-Code oder fotografiere einen gedruckten Beleg für OCR. |
| `steps.2.title` | Prüfen und speichern |
| `steps.2.description` | Prüfe Betrag, Währung und Datum, wähle, wer die Ausgabe teilt, und speichere sie. |
| `countries.title` | Unterstützte Länder |
| `countries.intro` | Was aus dem Fiskal-QR-Code gelesen wird, hängt vom Land ab. |
| `countries.caption` | Fiskal-QR-Belege nach Land |
| `countries.country` | Land |
| `countries.details` | Was ausgefüllt wird |
| `mediaAlt` | Trevvy App – Formular für eine neue Ausgabe |
| `limits.0` | Scannen ist eine Premium-Funktion; ein Trip Pass schaltet es für eine Reise frei. |
| `limits.1` | In Slowenien enthält der QR-Code keinen Betrag, du trägst ihn selbst ein. |
| `limits.2` | Geschäfts- und Firmennamen kommen dazu, wenn du online bist. |
| `limits.3` | OCR funktioniert mit gedruckten Belegen aus jedem Land, das Ergebnis hängt aber von Foto, Sprache und Layout ab. |
| `limits.4` | Prüfe Betrag, Währung und Datum immer vor dem Speichern. |
| `limits.5` | Ein Beleg wird zu einer Ausgabe; eine Aufteilung nach Positionen gibt es nicht. |
| `faq.0.question` | Ist das Scannen kostenlos? |
| `faq.0.answer` | Nein. Es gehört zu Premium, ein Trip Pass schaltet es für eine Reise frei. Ausgaben von Hand erfassen und teilen ist kostenlos. |
| `faq.1.question` | Funktioniert das Scannen offline? |
| `faq.1.answer` | In Kroatien und Montenegro ja. In Serbien und der Republika Srpska werden Betrag, Datum und Währung offline gelesen, der Geschäftsname kommt online dazu. In Slowenien wird offline das Datum gelesen. |
| `faq.2.question` | Und Belege aus anderen Ländern? |
| `faq.2.answer` | Nutze OCR für den gedruckten Beleg und prüfe das Ergebnis: Es hängt von Fotoqualität, Sprache und Layout ab. |
| `faq.3.question` | Kann ich einen Beleg nach Positionen aufteilen? |
| `faq.3.answer` | Nein. Der Beleg wird als eine Ausgabe erfasst, die du gleichmäßig, nach Prozent, nach festen Beträgen oder nach Anteilen aufteilen kannst. |
| `cta.title` | Scanne deinen nächsten Beleg |
| `cta.body` | Lade Trevvy; Scannen gibt es mit Premium und mit dem Trip Pass. |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `meta.title` | Escanea tickets fiscales y divide el gasto \| Trevvy |
| `meta.description` | Escanea el código QR fiscal de tickets de Croacia, Montenegro, Serbia, la República Srpska y Eslovenia, o usa OCR. Premium o Trip Pass. |
| `nav` | Escanear tickets |
| `eyebrow` | Escaneo de tickets |
| `title` | Del ticket al gasto en segundos |
| `intro` | Escanea el código QR fiscal de un ticket y Trevvy rellena el gasto: importe, fecha y moneda, según el país. Para otros tickets, el OCR lee el texto impreso. El escaneo forma parte de Premium y del Trip Pass. |
| `steps.0.title` | Abre el escáner |
| `steps.0.description` | Dentro del viaje, abre el escáner de tickets. |
| `steps.1.title` | Escanea el código |
| `steps.1.description` | Apunta la cámara al código QR fiscal o haz una foto de un ticket impreso para el OCR. |
| `steps.2.title` | Revisa y guarda |
| `steps.2.description` | Revisa el importe, la moneda y la fecha, elige quién comparte el gasto y guárdalo. |
| `countries.title` | Países compatibles |
| `countries.intro` | Lo que se lee del código QR fiscal depende del país. |
| `countries.caption` | Tickets con QR fiscal por país |
| `countries.country` | País |
| `countries.details` | Qué se rellena |
| `mediaAlt` | App Trevvy: formulario de un gasto nuevo |
| `limits.0` | El escaneo es una función Premium; un Trip Pass lo desbloquea para un viaje. |
| `limits.1` | En Eslovenia el código QR no incluye el importe, así que lo escribes tú. |
| `limits.2` | El nombre de la tienda o empresa se añade cuando tienes conexión. |
| `limits.3` | El OCR funciona con tickets impresos de cualquier país, pero el resultado depende de la foto, el idioma y el formato. |
| `limits.4` | Revisa siempre el importe, la moneda y la fecha antes de guardar. |
| `limits.5` | Un ticket se convierte en un gasto; no se puede dividir por artículos. |
| `faq.0.question` | ¿El escaneo de tickets es gratis? |
| `faq.0.answer` | No. Forma parte de Premium, y un Trip Pass lo desbloquea para un viaje. Registrar y dividir gastos a mano es gratis. |
| `faq.1.question` | ¿El escaneo funciona sin conexión? |
| `faq.1.answer` | En Croacia y Montenegro, sí. En Serbia y la República Srpska el importe, la fecha y la moneda se leen sin conexión y el nombre de la tienda se añade con conexión. En Eslovenia se lee la fecha sin conexión. |
| `faq.2.question` | ¿Y los tickets de otros países? |
| `faq.2.answer` | Usa el OCR con el ticket impreso y revisa el resultado: depende de la calidad de la foto, el idioma y el formato. |
| `faq.3.question` | ¿Puedo dividir un ticket por artículos? |
| `faq.3.answer` | No. El ticket se añade como un gasto, que puedes dividir a partes iguales, por porcentajes, por importes exactos o por partes. |
| `cta.title` | Escanea tu próximo ticket |
| `cta.body` | Descarga Trevvy; el escaneo viene con Premium y con el Trip Pass. |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `meta.title` | Сканируйте фискальные чеки и делите расходы \| Trevvy |
| `meta.description` | Сканируйте фискальный QR-код чеков из Хорватии, Черногории, Сербии, Республики Сербской и Словении или используйте OCR. Premium или Trip Pass. |
| `nav` | Сканирование чеков |
| `eyebrow` | Сканирование чеков |
| `title` | От чека до расхода за секунды |
| `intro` | Отсканируйте фискальный QR-код чека, и Trevvy заполнит расход: сумму, дату и валюту, в зависимости от страны. Для других чеков OCR читает напечатанный текст. Сканирование входит в Premium и в Trip Pass. |
| `steps.0.title` | Откройте сканер |
| `steps.0.description` | В поездке откройте сканер чеков. |
| `steps.1.title` | Отсканируйте код |
| `steps.1.description` | Наведите камеру на фискальный QR-код или сфотографируйте напечатанный чек для OCR. |
| `steps.2.title` | Проверьте и сохраните |
| `steps.2.description` | Проверьте сумму, валюту и дату, выберите, кто делит расход, и сохраните его. |
| `countries.title` | Поддерживаемые страны |
| `countries.intro` | Что читается из фискального QR-кода, зависит от страны. |
| `countries.caption` | Фискальные QR-чеки по странам |
| `countries.country` | Страна |
| `countries.details` | Что заполняется |
| `mediaAlt` | Приложение Trevvy — форма нового расхода |
| `limits.0` | Сканирование — функция Premium; Trip Pass открывает его для одной поездки. |
| `limits.1` | В Словении в QR-коде нет суммы, поэтому её вводите вы. |
| `limits.2` | Название магазина или компании добавляется, когда вы в сети. |
| `limits.3` | OCR работает с напечатанными чеками из любой страны, но результат зависит от фото, языка и вёрстки чека. |
| `limits.4` | Всегда проверяйте сумму, валюту и дату перед сохранением. |
| `limits.5` | Чек становится одним расходом; делить его по позициям нельзя. |
| `faq.0.question` | Сканирование чеков бесплатное? |
| `faq.0.answer` | Нет. Оно входит в Premium, а Trip Pass открывает его для одной поездки. Вводить и делить расходы вручную можно бесплатно. |
| `faq.1.question` | Сканирование работает без интернета? |
| `faq.1.answer` | В Хорватии и Черногории — да. В Сербии и Республике Сербской сумма, дата и валюта читаются без интернета, а название магазина добавляется в сети. В Словении без интернета читается дата. |
| `faq.2.question` | А чеки из других стран? |
| `faq.2.answer` | Используйте OCR для напечатанного чека и проверьте результат: он зависит от качества фото, языка и вёрстки. |
| `faq.3.question` | Можно разделить чек по позициям? |
| `faq.3.answer` | Нет. Чек добавляется как один расход, который можно разделить поровну, в процентах, точными суммами или по долям. |
| `cta.title` | Отсканируйте следующий чек |
| `cta.body` | Установите Trevvy; сканирование входит в Premium и в Trip Pass. |

</details>

### /press/

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `meta.title` | Za medije: opis, činjenice i snimci ekrana \| Trevvy |
| `meta.description` | Kratak i duži opis, ključne činjenice, ikonica i snimci ekrana aplikacije Trevvy za podelu troškova u grupi, plus kontakt za medije. |
| `nav` | Za medije |
| `title` | Materijal za medije |
| `intro` | Pišeš o aplikaciji Trevvy? Ovde su opisi, ključne činjenice i slike koje možeš da koristiš. Za sve ostalo nam piši. |
| `shortTitle` | Kratak opis |
| `short` | Trevvy je aplikacija za iOS i Android za podelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se priključuju preko linka u pregledaču, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke. |
| `longTitle` | Duži opis |
| `long.0` | Trevvy pomaže društvu da prati zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže ko kome duguje i predloži najmanji broj uplata za izmirenje. Troškovi se dele na jednake delove, procentualno, tačnim iznosima ili po udelima, u preko 150 valuta, a aplikacija radi i bez interneta. |
| `long.1` | Organizator može da pošalje link za goste: prijatelji ga otvore u pregledaču, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez naloga. Za izmirenje Trevvy prikaže QR kod za plaćanje duga; IPS QR je proveren sa aplikacijom banke. |
| `long.2` | Uz Premium ili Trip Pass, fiskalni QR kod sa računa iz Srbije, Hrvatske, Crne Gore, Republike Srpske i Slovenije popuni trošak. Trevvy se besplatno preuzima, nema reklama i dostupan je na sedam jezika. |
| `factsTitle` | Ključne činjenice |
| `facts.0` | Platforme: iOS i Android |
| `facts.1` | Jezici: srpski, hrvatski, bosanski, engleski, ruski, nemački, španski |
| `facts.2` | Besplatno: do 7 aktivnih putovanja i deljenje do 2 putovanja istovremeno; pozvani prijatelji i gosti nikad ne plaćaju |
| `facts.3` | Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje |
| `facts.4` | Radi bez interneta; nalog treba za rezervnu kopiju i deljenje |
| `facts.5` | Bez reklama; podaci korisnika se ne prodaju |
| `assetsTitle` | Slike |
| `assets.icon` | Ikonica aplikacije (PNG) |
| `assets.screenshots` | Snimci ekrana (PNG, na engleskom): |
| `assets.screenshotNames.0` | Lista putovanja |
| `assets.screenshotNames.1` | Troškovi |
| `assets.screenshotNames.2` | Analitika |
| `assets.screenshotNames.3` | Izmirenje |
| `assetsNote` | Treba ti veći logo, snimci ekrana na drugom jeziku ili kratak demo video? Piši nam. |
| `contactTitle` | Kontakt za medije |
| `contactText` | Pitanja, intervjui i slike: |
| `downloadTitle` | Preuzmi aplikaciju |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `meta.title` | Za medije: opis, činjenice i snimke zaslona \| Trevvy |
| `meta.description` | Kratki i duži opis, ključne činjenice, ikona i snimke zaslona aplikacije Trevvy za podjelu troškova u grupi te kontakt za medije. |
| `nav` | Za medije |
| `title` | Materijali za medije |
| `intro` | Pišeš o aplikaciji Trevvy? Ovdje su opisi, ključne činjenice i slike koje možeš koristiti. Za sve ostalo nam piši. |
| `shortTitle` | Kratki opis |
| `short` | Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko poveznice u pregledniku, bez aplikacije i bez korisničkog računa. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke. |
| `longTitle` | Dulji opis |
| `long.0` | Trevvy pomaže društvu pratiti zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže tko kome duguje i predloži najmanji broj uplata za podmirenje. Troškovi se dijele na jednake dijelove, postotno, točnim iznosima ili po udjelima, u više od 150 valuta, a aplikacija radi i bez interneta. |
| `long.1` | Organizator može poslati poveznicu za goste: prijatelji je otvore u pregledniku, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez korisničkog računa. Za podmirenje Trevvy prikaže QR kod za plaćanje duga; srpski IPS QR provjeren je s aplikacijom banke. |
| `long.2` | Uz Premium ili Trip Pass fiskalni QR kod s računa iz Hrvatske, Crne Gore, Srbije, Republike Srpske i Slovenije ispuni trošak. Trevvy se besplatno preuzima, nema oglasa i dostupan je na sedam jezika. |
| `factsTitle` | Ključne činjenice |
| `facts.0` | Platforme: iOS i Android |
| `facts.1` | Jezici: srpski, hrvatski, bosanski, engleski, ruski, njemački, španjolski |
| `facts.2` | Besplatno: do 7 aktivnih putovanja i dijeljenje do 2 putovanja istodobno; pozvani prijatelji i gosti nikad ne plaćaju |
| `facts.3` | Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje |
| `facts.4` | Radi bez interneta; korisnički račun treba za sigurnosnu kopiju i dijeljenje |
| `facts.5` | Bez oglasa; podaci korisnika ne prodaju se |
| `assetsTitle` | Slike |
| `assets.icon` | Ikona aplikacije (PNG) |
| `assets.screenshots` | Snimke zaslona (PNG, na engleskom): |
| `assets.screenshotNames.0` | Popis putovanja |
| `assets.screenshotNames.1` | Troškovi |
| `assets.screenshotNames.2` | Analitika |
| `assets.screenshotNames.3` | Podmirenje |
| `assetsNote` | Treba ti veći logo, snimke zaslona na drugom jeziku ili kratki demo video? Piši nam. |
| `contactTitle` | Kontakt za medije |
| `contactText` | Pitanja, intervjui i slike: |
| `downloadTitle` | Preuzmi aplikaciju |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `meta.title` | Za medije: opisi, ikonica i snimci ekrana \| Trevvy |
| `meta.description` | Kratki i duži opis, ključne činjenice, ikonica i snimci ekrana aplikacije Trevvy za podjelu troškova u grupi, te kontakt za medije. |
| `nav` | Za medije |
| `title` | Materijal za medije |
| `intro` | Pišeš o aplikaciji Trevvy? Ovdje su opisi, ključne činjenice i slike koje možeš koristiti. Za sve ostalo nam piši. |
| `shortTitle` | Kratak opis |
| `short` | Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko linka u pregledniku, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke. |
| `longTitle` | Duži opis |
| `long.0` | Trevvy pomaže društvu da prati zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže ko kome duguje i predloži najmanji broj uplata za izmirenje. Troškovi se dijele na jednake dijelove, procentualno, tačnim iznosima ili po udjelima, u više od 150 valuta, a aplikacija radi i bez interneta. |
| `long.1` | Organizator može poslati link za goste: prijatelji ga otvore u pregledniku, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez naloga. Za izmirenje Trevvy prikaže QR kod za plaćanje duga; srpski IPS QR je provjeren s aplikacijom banke. |
| `long.2` | Uz Premium ili Trip Pass, fiskalni QR kod s računa iz Republike Srpske, Srbije, Hrvatske, Crne Gore i Slovenije popuni trošak. Trevvy se besplatno preuzima, nema reklama i dostupan je na sedam jezika. |
| `factsTitle` | Ključne činjenice |
| `facts.0` | Platforme: iOS i Android |
| `facts.1` | Jezici: srpski, hrvatski, bosanski, engleski, ruski, njemački, španski |
| `facts.2` | Besplatno: do 7 aktivnih putovanja i dijeljenje do 2 putovanja istovremeno; pozvani prijatelji i gosti nikad ne plaćaju |
| `facts.3` | Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje |
| `facts.4` | Radi bez interneta; nalog treba za rezervnu kopiju i dijeljenje |
| `facts.5` | Bez reklama; podaci korisnika se ne prodaju |
| `assetsTitle` | Slike |
| `assets.icon` | Ikonica aplikacije (PNG) |
| `assets.screenshots` | Snimci ekrana (PNG, na engleskom): |
| `assets.screenshotNames.0` | Lista putovanja |
| `assets.screenshotNames.1` | Troškovi |
| `assets.screenshotNames.2` | Analitika |
| `assets.screenshotNames.3` | Izmirenje |
| `assetsNote` | Treba ti veći logo, snimci ekrana na drugom jeziku ili kratak demo video? Piši nam. |
| `contactTitle` | Kontakt za medije |
| `contactText` | Pitanja, intervjui i slike: |
| `downloadTitle` | Preuzmi aplikaciju |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `meta.title` | Press kit \| Trevvy |
| `meta.description` | Descriptions, key facts, app icon and screenshots of Trevvy, the app for splitting group expenses, and the press contact. |
| `nav` | Press |
| `title` | Press kit |
| `intro` | Writing about Trevvy? Here are descriptions, key facts and images you may use. For anything else, write to us. |
| `shortTitle` | Short description |
| `short` | Trevvy is an iOS and Android app for splitting group expenses on trips, in shared flats and at events. Friends can join from a link in their browser, without the app or an account. In Serbia a debt is paid back by scanning an IPS QR code in a bank app. |
| `longTitle` | Longer description |
| `long.0` | Trevvy helps groups keep track of shared costs. You add the people and the expenses; Trevvy shows who owes whom and suggests the fewest payments to settle up. Expenses can be split equally, by percentage, by exact amounts or by shares, in more than 150 currencies, and the app works offline. |
| `long.1` | The organiser can send a guest link: friends open it in a browser, see the balances, add an expense and mark a payment as paid, with no app and no account. To settle up, Trevvy shows a bank payment QR code for a debt; the Serbian IPS QR has been tested with a bank app. |
| `long.2` | With Premium or a Trip Pass, the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia fills in the expense. Trevvy is free to download, has no ads and is available in seven languages. |
| `factsTitle` | Key facts |
| `facts.0` | Platforms: iOS and Android |
| `facts.1` | Languages: Serbian, Croatian, Bosnian, English, Russian, German, Spanish |
| `facts.2` | Free: up to 7 active trips and sharing of up to 2 trips at a time; invited friends and guests never pay |
| `facts.3` | Paid: Premium subscription, or a one-time Trip Pass for one trip |
| `facts.4` | Works offline; an account is needed for backup and sharing |
| `facts.5` | No ads; user data is not sold |
| `assetsTitle` | Images |
| `assets.icon` | App icon (PNG) |
| `assets.screenshots` | Screenshots (PNG, English): |
| `assets.screenshotNames.0` | Trip list |
| `assets.screenshotNames.1` | Expenses |
| `assets.screenshotNames.2` | Analytics |
| `assets.screenshotNames.3` | Settle up |
| `assetsNote` | Need a larger logo, screenshots in another language or a short demo video? Write to us. |
| `contactTitle` | Press contact |
| `contactText` | Questions, interviews and images: |
| `downloadTitle` | Get the app |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `meta.title` | Presse \| Trevvy |
| `meta.description` | Beschreibungen, Fakten, App-Icon und Screenshots von Trevvy, der App zum Teilen von Gruppenausgaben, sowie der Pressekontakt. |
| `nav` | Presse |
| `title` | Pressematerial |
| `intro` | Du schreibst über Trevvy? Hier findest du Beschreibungen, Fakten und Bilder, die du verwenden kannst. Für alles andere schreib uns. |
| `shortTitle` | Kurzbeschreibung |
| `short` | Trevvy ist eine App für iOS und Android, mit der Gruppen Ausgaben teilen: auf Reisen, in der WG oder bei Events. Freunde machen über einen Link im Browser mit, ohne App und ohne Konto. In Serbien wird eine Schuld per IPS-QR-Code in der Banking-App zurückgezahlt. |
| `longTitle` | Ausführliche Beschreibung |
| `long.0` | Trevvy hilft Gruppen, gemeinsame Kosten im Blick zu behalten. Du fügst Personen und Ausgaben hinzu; Trevvy zeigt, wer wem was schuldet, und schlägt die wenigsten Zahlungen zum Ausgleich vor. Ausgaben lassen sich gleichmäßig, nach Prozent, nach festen Beträgen oder nach Anteilen aufteilen, in mehr als 150 Währungen, und die App funktioniert offline. |
| `long.1` | Wer organisiert, kann einen Gast-Link schicken: Freunde öffnen ihn im Browser, sehen den Stand, tragen eine Ausgabe ein und markieren eine Zahlung, ohne App und ohne Konto. Zum Abrechnen zeigt Trevvy einen Zahlungs-QR-Code für eine Schuld; der serbische IPS-QR ist mit einer Banking-App getestet. |
| `long.2` | Mit Premium oder einem Trip Pass füllt der Fiskal-QR-Code auf Belegen aus Kroatien, Montenegro, Serbien, der Republika Srpska und Slowenien die Ausgabe aus. Trevvy ist kostenlos erhältlich, werbefrei und in sieben Sprachen verfügbar. |
| `factsTitle` | Fakten |
| `facts.0` | Plattformen: iOS und Android |
| `facts.1` | Sprachen: Serbisch, Kroatisch, Bosnisch, Englisch, Russisch, Deutsch, Spanisch |
| `facts.2` | Kostenlos: bis zu 7 aktive Reisen und Teilen von bis zu 2 Reisen gleichzeitig; eingeladene Freunde und Gäste zahlen nie |
| `facts.3` | Kostenpflichtig: Premium-Abo oder einmaliger Trip Pass für eine Reise |
| `facts.4` | Funktioniert offline; ein Konto braucht man für Backup und Teilen |
| `facts.5` | Keine Werbung; Nutzerdaten werden nicht verkauft |
| `assetsTitle` | Bilder |
| `assets.icon` | App-Icon (PNG) |
| `assets.screenshots` | Screenshots (PNG, Englisch): |
| `assets.screenshotNames.0` | Reiseliste |
| `assets.screenshotNames.1` | Ausgaben |
| `assets.screenshotNames.2` | Auswertung |
| `assets.screenshotNames.3` | Abrechnung |
| `assetsNote` | Du brauchst ein größeres Logo, Screenshots in einer anderen Sprache oder ein kurzes Demo-Video? Schreib uns. |
| `contactTitle` | Pressekontakt |
| `contactText` | Fragen, Interviews und Bilder: |
| `downloadTitle` | App laden |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `meta.title` | Prensa \| Trevvy |
| `meta.description` | Descripción breve y larga, datos clave, icono y capturas de Trevvy, la app para dividir gastos en grupo, y el contacto de prensa. |
| `nav` | Prensa |
| `title` | Kit de prensa |
| `intro` | ¿Escribes sobre Trevvy? Aquí tienes descripciones, datos clave e imágenes que puedes usar. Para cualquier otra cosa, escríbenos. |
| `shortTitle` | Descripción breve |
| `short` | Trevvy es una app para iOS y Android para dividir gastos en grupo: en viajes, pisos compartidos o eventos. Los amigos se unen con un enlace desde el navegador, sin app y sin cuenta. En Serbia, una deuda se paga escaneando un código QR IPS en la app del banco. |
| `longTitle` | Descripción larga |
| `long.0` | Trevvy ayuda a los grupos a llevar los gastos comunes. Añades a las personas y los gastos; Trevvy muestra quién debe a quién y propone el menor número de pagos para ajustar cuentas. Los gastos se dividen a partes iguales, por porcentajes, por importes exactos o por partes, en más de 150 monedas, y la app funciona sin conexión. |
| `long.1` | Quien organiza puede enviar un enlace para invitados: los amigos lo abren en el navegador, ven el saldo, añaden un gasto y marcan un pago, sin app y sin cuenta. Para ajustar cuentas, Trevvy muestra un código QR de pago para una deuda; el QR IPS de Serbia se ha probado con una app bancaria. |
| `long.2` | Con Premium o un Trip Pass, el código QR fiscal de tickets de Croacia, Montenegro, Serbia, la República Srpska y Eslovenia rellena el gasto. Trevvy se descarga gratis, no tiene anuncios y está disponible en siete idiomas. |
| `factsTitle` | Datos clave |
| `facts.0` | Plataformas: iOS y Android |
| `facts.1` | Idiomas: serbio, croata, bosnio, inglés, ruso, alemán, español |
| `facts.2` | Gratis: hasta 7 viajes activos y compartir hasta 2 viajes a la vez; los amigos invitados y los invitados por enlace nunca pagan |
| `facts.3` | De pago: suscripción Premium o Trip Pass, una compra puntual para un viaje |
| `facts.4` | Funciona sin conexión; la cuenta se necesita para la copia de seguridad y para compartir |
| `facts.5` | Sin anuncios; los datos de los usuarios no se venden |
| `assetsTitle` | Imágenes |
| `assets.icon` | Icono de la app (PNG) |
| `assets.screenshots` | Capturas de pantalla (PNG, en inglés): |
| `assets.screenshotNames.0` | Lista de viajes |
| `assets.screenshotNames.1` | Gastos |
| `assets.screenshotNames.2` | Análisis |
| `assets.screenshotNames.3` | Ajuste de cuentas |
| `assetsNote` | ¿Necesitas un logo más grande, capturas en otro idioma o un vídeo corto de demostración? Escríbenos. |
| `contactTitle` | Contacto de prensa |
| `contactText` | Preguntas, entrevistas e imágenes: |
| `downloadTitle` | Descarga la app |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `meta.title` | Для прессы \| Trevvy |
| `meta.description` | Описания, ключевые факты, иконка и скриншоты Trevvy — приложения для разделения расходов в компании, а также контакт для прессы. |
| `nav` | Для прессы |
| `title` | Материалы для прессы |
| `intro` | Пишете о Trevvy? Здесь описания, ключевые факты и изображения, которые можно использовать. По остальным вопросам напишите нам. |
| `shortTitle` | Краткое описание |
| `short` | Trevvy — приложение для iOS и Android, чтобы делить расходы в компании: в поездке, в общей квартире или на мероприятии. Друзья присоединяются по ссылке в браузере, без приложения и без аккаунта. В Сербии долг возвращают, отсканировав IPS QR-код в приложении банка. |
| `longTitle` | Подробное описание |
| `long.0` | Trevvy помогает компании следить за общими расходами. Вы добавляете людей и расходы, а Trevvy показывает, кто кому должен, и предлагает минимальное число платежей для расчёта. Расходы делятся поровну, в процентах, точными суммами или по долям, более чем в 150 валютах, а приложение работает без интернета. |
| `long.1` | Организатор может отправить гостевую ссылку: друзья открывают её в браузере, видят баланс, добавляют расход и отмечают платёж без приложения и без аккаунта. Для расчёта Trevvy показывает QR-код для оплаты долга; сербский IPS QR проверен в банковском приложении. |
| `long.2` | С Premium или Trip Pass фискальный QR-код чеков из Хорватии, Черногории, Сербии, Республики Сербской и Словении заполняет расход. Trevvy можно скачать бесплатно, в нём нет рекламы, и он доступен на семи языках. |
| `factsTitle` | Ключевые факты |
| `facts.0` | Платформы: iOS и Android |
| `facts.1` | Языки: сербский, хорватский, боснийский, английский, русский, немецкий, испанский |
| `facts.2` | Бесплатно: до 7 активных поездок, совместный доступ — до 2 поездок одновременно; приглашённые друзья и гости никогда не платят |
| `facts.3` | Платно: подписка Premium или разовый Trip Pass для одной поездки |
| `facts.4` | Работает без интернета; аккаунт нужен для резервной копии и совместного доступа |
| `facts.5` | Без рекламы; данные пользователей не продаются |
| `assetsTitle` | Изображения |
| `assets.icon` | Иконка приложения (PNG) |
| `assets.screenshots` | Скриншоты (PNG, на английском): |
| `assets.screenshotNames.0` | Список поездок |
| `assets.screenshotNames.1` | Расходы |
| `assets.screenshotNames.2` | Аналитика |
| `assets.screenshotNames.3` | Расчёты |
| `assetsNote` | Нужен логотип крупнее, скриншоты на другом языке или короткое демо-видео? Напишите нам. |
| `contactTitle` | Контакт для прессы |
| `contactText` | Вопросы, интервью и изображения: |
| `downloadTitle` | Скачать приложение |

</details>

### Guest page (/g/): follow-up card after the first expense or payment

<details><summary>Srpski (sr, ekavica)</summary>

| Key | Text |
|---|---|
| `title` | Sledeće putovanje organizuj ti |
| `body` | Napravi svoje putovanje u aplikaciji Trevvy i pošalji društvu ovakav link. |
| `createTrip` | Napravi svoje putovanje |

</details>

<details><summary>Hrvatski (hr)</summary>

| Key | Text |
|---|---|
| `title` | Sljedeće putovanje organiziraj ti |
| `body` | Izradi svoje putovanje u aplikaciji Trevvy i pošalji društvu ovakvu poveznicu. |
| `createTrip` | Izradi svoje putovanje |

</details>

<details><summary>Bosanski (bs)</summary>

| Key | Text |
|---|---|
| `title` | Sljedeće putovanje organizuj ti |
| `body` | Napravi svoje putovanje u aplikaciji Trevvy i pošalji društvu ovakav link. |
| `createTrip` | Napravi svoje putovanje |

</details>

<details><summary>English (en)</summary>

| Key | Text |
|---|---|
| `title` | Next trip, you organise it |
| `body` | Create your own trip in Trevvy and send your friends a link like this one. |
| `createTrip` | Create your own trip |

</details>

<details><summary>Deutsch (de)</summary>

| Key | Text |
|---|---|
| `title` | Die nächste Reise organisierst du |
| `body` | Leg deine eigene Reise in Trevvy an und schick deinen Freunden so einen Link. |
| `createTrip` | Eigene Reise anlegen |

</details>

<details><summary>Español (es)</summary>

| Key | Text |
|---|---|
| `title` | El próximo viaje lo organizas tú |
| `body` | Crea tu propio viaje en Trevvy y envía a tus amigos un enlace como este. |
| `createTrip` | Crea tu propio viaje |

</details>

<details><summary>Русский (ru)</summary>

| Key | Text |
|---|---|
| `title` | Следующую поездку организуйте вы |
| `body` | Создайте свою поездку в Trevvy и отправьте друзьям такую же ссылку. |
| `createTrip` | Создать свою поездку |

</details>


## T31 texts (comparison pages, English only)

Facts were re-read on the competitors' own pages (and Tink's announcement for
Splitwise Pay by Bank) on 3 December 2026. Fixed page labels: "Checked 3
December 2026. Found an error or something out of date? Write to
support@trevvy.app and we will correct it.", "Side by side", "Source: … ·
checked 3 December 2026", "Which one fits your group", "<Competitor> is a
trademark of its owner. This page is not affiliated with or endorsed by
<Competitor>.", download box "Try Trevvy on your next trip / Free to download
for iOS and Android."

Left out on purpose (could not source on the competitor's own page): Splitwise
user numbers and Pro price, Tricount receipt scanning, Settle Up / Splid /
Kittysplit (no pages for them).

### /compare/trevvy-vs-splitwise/ (English)

- Title: Trevvy vs Splitwise: a fact-checked comparison | Trevvy
- Description: How Trevvy compares on price, platforms, paying back, receipts and friends without an account. Every fact is sourced and dated on the page.
- H1: Trevvy and Splitwise, compared
- Intro: Both apps split shared costs and show who owes whom. Below are the differences we could check on each company’s own pages, with links, including the points where Splitwise is ahead.

| Topic | Trevvy | Splitwise | Favours | Source (checked 3 December 2026) |
|---|---|---|---|---|
| Platforms | iOS and Android apps. Friends can also open a guest link in any browser. | Splitwise says it is “Free for iPhone, Android, and web”, so it can also be used in a web browser by members. | competitor | [splitwise.com](https://www.splitwise.com/) |
| Price and limits | Free for up to 7 active trips, with sharing of up to 2 trips at a time. Premium (subscription) or a one-time Trip Pass adds receipt scanning, live exchange rates and analytics. No ads. | A free version and Splitwise Pro. Pro lists “Unlimited expenses”, “Add as many expenses as you like each day” and an “Ad-free experience”. | equal | [splitwise.com/pro](https://www.splitwise.com/pro) |
| Paying a friend back | Shows a bank payment QR code for a debt that your friend scans in their bank app. Tested with the Serbian IPS QR; euro, Czech, Polish and Swiss formats are being tested. Trevvy does not move money. | Pay by Bank, powered by Tink, sends money from inside the app in the UK, France, Germany and Austria. | competitor | [Tink, 20 October 2025](https://tink.com/blog/news/splitwise-pay-by-bank-germany-france/) |
| Receipts | Premium or Trip Pass: reads the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia; OCR for printed receipts elsewhere. No item-by-item split. | Splitwise Pro lists “Receipt scanning” and “Itemization”. | competitor | [splitwise.com/pro](https://www.splitwise.com/pro) |
| Currencies | Any currency per expense with your own rate, free. Live exchange rates with Premium or a Trip Pass. | Splitwise Pro lists “Currency conversion”. | equal | [splitwise.com/pro](https://www.splitwise.com/pro) |
| Friends without an account | With a guest link, friends see balances, add an expense and mark a payment in their browser, without an account. | We could not find a way on splitwise.com for friends without an account to add expenses. | unconfirmed | [splitwise.com](https://www.splitwise.com/) |

- Fit (Splitwise): Splitwise may suit you if your group wants a web app, pays back inside the app in the UK, France, Germany or Austria, or needs receipts split by item.
- Fit (Trevvy): Trevvy may suit you if your friends will not install another app, if you settle up in Serbia with IPS QR, or if you scan fiscal receipts from the region.

### /compare/trevvy-vs-tricount/ (English)

- Title: Trevvy vs Tricount: a fact-checked comparison | Trevvy
- Description: How Trevvy compares on price, platforms, bank connection, paying back and friends without the app. Every fact is sourced and dated on the page.
- H1: Trevvy and Tricount, compared
- Intro: Both apps split shared costs and show who owes whom. Below are the differences we could check on each company’s own pages, with links, including the points where Tricount is ahead.

| Topic | Trevvy | Tricount | Favours | Source (checked 3 December 2026) |
|---|---|---|---|---|
| Price | Free for up to 7 active trips, with sharing of up to 2 trips at a time. Premium (subscription) or a one-time Trip Pass adds receipt scanning, live exchange rates and analytics. No ads. | Tricount says: “Free. No ads. No limits.” | competitor | [tricount.com](https://www.tricount.com/) |
| Platforms | iOS and Android apps. Friends can also open a guest link in any browser. | Tricount says it is “Available on iOS and Android”. | equal | [tricount.com](https://www.tricount.com/) |
| Bank connection | Not connected to any bank. Trevvy does not move money. | A bunq card can be connected to add shared expenses automatically as you spend. | competitor | [tricount.com](https://www.tricount.com/) |
| Paying a friend back | Shows a bank payment QR code for a debt that your friend scans in their bank app. Tested with the Serbian IPS QR; euro, Czech, Polish and Swiss formats are being tested. | You share a payment request “with the amount to pay back” from the app. | equal | [tricount.com, payment requests](https://tricount.com/expense-tracker-features/payment-requests) |
| Friends without the app | With a guest link, friends see balances, add an expense and mark a payment in their browser, without installing anything or creating an account. | We could not confirm on tricount.com whether friends can add expenses from a browser without the app. The site says you can “Try tricount without signing up”. | unconfirmed | [tricount.com](https://www.tricount.com/) |

- Fit (Tricount): Tricount may suit you if you want everything free without limits, use a bunq card, or your group already uses it.
- Fit (Trevvy): Trevvy may suit you if your friends will not install another app, if you settle up in Serbia with IPS QR, or if you scan fiscal receipts from the region.


## SEO metadata pass (2026-12-03)

Every page now gets its title, description, canonical, Open Graph and Twitter
card from `lib/i18n/metadata.ts` (`pageMetadata`); `<meta name="keywords">` is
gone. Social images: `public/og/<lang>/<page>.png` (1200×630, the page's own
heading), made by `pnpm og-images` and committed.

### Landing page `<title>` and meta description (changed, owner decision 1)

Source: `lib/i18n/dictionaries/<lang>.ts` (`meta`). Also used as og:/twitter:
title and description.

| Lang | Title | Description |
|---|---|---|
| en | Split group expenses, friends join by link \| Trevvy | Send one link: friends see balances and add expenses in their browser, with no app or account. Trevvy works out who owes whom. Free on iOS and Android. |
| sr | Podela troškova u grupi, prijatelji bez aplikacije \| Trevvy | Pošalji link: društvo u pregledaču vidi stanje i upisuje troškove, bez aplikacije i naloga. Trevvy izračuna ko kome duguje, a dug izmirujete IPS QR kodom. |
| hr | Podjela troškova u grupi uz poveznicu \| Trevvy | Pošalji poveznicu: prijatelji u pregledniku vide stanje i upisuju troškove, bez instalacije i korisničkog računa. Trevvy izračuna tko kome koliko duguje. |
| bs | Podjela troškova u grupi uz link, bez aplikacije \| Trevvy | Pošalji link: prijatelji u pregledniku vide stanje i upisuju troškove, bez instalacije i naloga. Trevvy izračuna ko kome koliko duguje. Za iOS i Android. |
| de | Gruppenkosten teilen, Freunde brauchen keine App \| Trevvy | Ein Link genügt: Freunde sehen den Stand und tragen Ausgaben im Browser ein, ohne App und ohne Konto. Trevvy rechnet aus, wer wem was schuldet. |
| es | Divide gastos en grupo: tus amigos, sin la app \| Trevvy | Envía un enlace: tus amigos ven el saldo y añaden gastos desde el navegador, sin app ni cuenta. Trevvy calcula quién debe a quién. Para iOS y Android. |
| ru | Делите расходы в компании по ссылке \| Trevvy | Отправьте ссылку: друзья видят баланс и добавляют расходы в браузере, без приложения и аккаунта. Trevvy посчитает, кто кому должен. Для iOS и Android. |

### Other metadata changed for length (120–155) or uniqueness

The rows above in this file are updated: `/press/` sr, hr, bs titles and sr,
hr, bs, es descriptions; `/friends-without-app/` and `/scan-receipts/` bs
titles (were identical to hr); `/pay-with-qr/` de and es descriptions; both
comparison descriptions. English-only pages:

| Page | Title | Description |
|---|---|---|
| /privacy/ | Privacy Policy \| Trevvy | What Trevvy stores on your phone and on our servers, why, who can see it, and how to delete it. No ads, no tracking, and we do not sell your data. |
| /terms/ | Terms of Use \| Trevvy | The terms for using Trevvy: the free plan and its limits, Premium subscriptions and Trip Passes, refunds, your content, and deleting your account. |
| /delete-account/ | Delete Your Account \| Trevvy | How to delete your Trevvy account in the app, what is deleted right away, what stays in trips shared with others, and when backup copies expire. |
| /g/ (noindex) | Trip guest link \| Trevvy | Open a shared Trevvy trip in your browser: see who owes whom, add an expense or mark a payment, without installing the app or creating an account. |
| /open/scan/ (noindex) | Scan a receipt with Trevvy | Open this link on a phone with Trevvy installed to scan a receipt QR code, or get the app for iOS or Android and split the expense with your group. |
| /open/new-trip/ (noindex) | Plan your group trip in Trevvy | Open this link on a phone with Trevvy installed to start a new trip, or get the app for iOS or Android, invite your friends and split every expense. |
| /auth/callback/ (noindex) | Finish signing in on your phone \| Trevvy | Open the Trevvy sign-in email on the phone where you use the app and tap the link there. It opens Trevvy and signs you in to your account. |
| 404 (noindex) | Page not found \| Trevvy | The page you opened does not exist or has moved. Trevvy splits group expenses, and friends can join from a link without installing the app. |

### Privacy policy (new sentence, English only, owner decision 5)

In "Using Trevvy with an account", after the receipt photos sentence: "Payment
account numbers you enter for Pay with QR are stored only on your device and
are never sent to our servers." Last updated: December 3, 2026.

## Owner decisions

Answered 2026-12-03: 1 — yes, landing title and description now follow the
hero (table above); 5 — yes, the privacy policy has the line; 10 — the
"Users" row is dropped from the Tricount page; 11 — the comparison pages stay
noindex, unlinked and out of the sitemap. Every other question: keep the
current choice.


1. Hero, sr: GTM §2.3 headline used as is ("Podela troškova bez računanja. Prijatelji ne moraju ništa da instaliraju."). The landing `<title>` and meta description stay travel-focused (unchanged) — change them too?
2. Hero, en: the subtitle ends with "in Serbia a debt is paid back with one IPS QR scan". hr, bs, de, es, ru subtitles leave the QR out (their likely currencies are EUR/BAM, not tested). OK?
3. Croatian uses "poveznica" (as in the app), Bosnian and Serbian "link". OK?
4. Guest link wording: "A free guest link is valid for a limited time". Alternative: "Free guest links last a few days". Which?
5. `/pay-with-qr/`: "Your account number stays on your phone." The privacy policy does not mention payment accounts yet; add a line there before publishing?
6. `/press/`: founder name, bio and photo, a larger logo, localized (sr) screenshots and a demo clip are not on the page (the page offers them by email). Provide them, or keep it this way?
7. Press contact uses support@trevvy.app. A separate press@ address?
8. `/scan-receipts/` step 1 says "In the trip, open the receipt scanner." — please check it matches the app's real entry point.
9. Comparison pages: URL `/compare/<slug>/` (English at the root, like every English page) instead of `/en/compare/<slug>/` from the task. OK?
10. Comparison pages: Trevvy's "Users" row on the Tricount page says "A new app with a small user base so far." Keep, reword, or drop the row?
11. Comparison pages: publish only after your approval (flip `COMPARISON_PAGES_APPROVED`, then add them to the sitemap and link them); a legal check is advised before any sr/de version (GTM §3.3).
