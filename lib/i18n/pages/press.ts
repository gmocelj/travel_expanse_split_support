// /<lang>/press/ (GTM W9, §5.7). Text and links only; the founder bio and photo,
// localized screenshots and the demo video are not on the site yet (listed in
// the Trevvy task T30). The privacy line repeats the privacy policy.
import { MAX_FREE_SHARED_TRIPS } from '../../pricing.ts'
import type { Locale } from '../config.ts'
import type { PressTexts } from './types.ts'

export const pressTexts: Record<Locale, PressTexts> = {
  en: {
    meta: {
      title: 'Press kit | Trevvy',
      description:
        'Descriptions, key facts, app icon and screenshots of Trevvy, the app for splitting group expenses, and the press contact.',
    },
    nav: 'Press',
    title: 'Press kit',
    intro: 'Writing about Trevvy? Here are descriptions, key facts and images you may use. For anything else, write to us.',
    shortTitle: 'Short description',
    short:
      'Trevvy is an iOS and Android app for splitting group expenses on trips, in shared flats and at events. Friends can join from a link in their browser, without the app or an account. In Serbia a debt is paid back by scanning an IPS QR code in a bank app.',
    longTitle: 'Longer description',
    long: [
      'Trevvy helps groups keep track of shared costs. You add the people and the expenses; Trevvy shows who owes whom and suggests the fewest payments to settle up. Expenses can be split equally, by percentage, by exact amounts or by shares, in more than 150 currencies, and the app works offline.',
      'The organiser can send a guest link: friends open it in a browser, see the balances, add an expense and mark a payment as paid, with no app and no account. To settle up, Trevvy shows a bank payment QR code for a debt; the Serbian IPS QR has been tested with a bank app.',
      'With Premium or a Trip Pass, the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia fills in the expense. Trevvy is free to download, has no ads and is available in seven languages.',
    ],
    factsTitle: 'Key facts',
    facts: [
      'Platforms: iOS and Android',
      'Languages: Serbian, Croatian, Bosnian, English, Russian, German, Spanish',
      `Free: up to 7 active trips and sharing of up to ${MAX_FREE_SHARED_TRIPS} trips at a time; invited friends and guests never pay`,
      'Paid: Premium subscription, or a one-time Trip Pass for one trip',
      'Works offline; an account is needed for backup and sharing',
      'No ads; user data is not sold',
    ],
    assetsTitle: 'Images',
    assets: {
      icon: 'App icon (PNG)',
      screenshots: 'Screenshots (PNG, English):',
      screenshotNames: ['Trip list', 'Expenses', 'Analytics', 'Settle up'],
    },
    assetsNote: 'Need a larger logo, screenshots in another language or a short demo video? Write to us.',
    contactTitle: 'Press contact',
    contactText: 'Questions, interviews and images:',
    downloadTitle: 'Get the app',
  },
  sr: {
    meta: {
      title: 'Za medije: opis, činjenice i snimci ekrana | Trevvy',
      description:
        'Kratak i duži opis, ključne činjenice, ikonica i snimci ekrana aplikacije Trevvy za podelu troškova u grupi, plus kontakt za medije.',
    },
    nav: 'Za medije',
    title: 'Materijal za medije',
    intro: 'Pišeš o aplikaciji Trevvy? Ovde su opisi, ključne činjenice i slike koje možeš da koristiš. Za sve ostalo nam piši.',
    shortTitle: 'Kratak opis',
    short:
      'Trevvy je aplikacija za iOS i Android za podelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se priključuju preko linka u pregledaču, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
    longTitle: 'Duži opis',
    long: [
      'Trevvy pomaže društvu da prati zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže ko kome duguje i predloži najmanji broj uplata za izmirenje. Troškovi se dele na jednake delove, procentualno, tačnim iznosima ili po udelima, u preko 150 valuta, a aplikacija radi i bez interneta.',
      'Organizator može da pošalje link za goste: prijatelji ga otvore u pregledaču, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez naloga. Za izmirenje Trevvy prikaže QR kod za plaćanje duga; IPS QR je proveren sa aplikacijom banke.',
      'Uz Premium ili Trip Pass, fiskalni QR kod sa računa iz Srbije, Hrvatske, Crne Gore, Republike Srpske i Slovenije popuni trošak. Trevvy se besplatno preuzima, nema reklama i dostupan je na sedam jezika.',
    ],
    factsTitle: 'Ključne činjenice',
    facts: [
      'Platforme: iOS i Android',
      'Jezici: srpski, hrvatski, bosanski, engleski, ruski, nemački, španski',
      `Besplatno: do 7 aktivnih putovanja i deljenje do ${MAX_FREE_SHARED_TRIPS} putovanja istovremeno; pozvani prijatelji i gosti nikad ne plaćaju`,
      'Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje',
      'Radi bez interneta; nalog treba za rezervnu kopiju i deljenje',
      'Bez reklama; podaci korisnika se ne prodaju',
    ],
    assetsTitle: 'Slike',
    assets: {
      icon: 'Ikonica aplikacije (PNG)',
      screenshots: 'Snimci ekrana (PNG, na engleskom):',
      screenshotNames: ['Lista putovanja', 'Troškovi', 'Analitika', 'Izmirenje'],
    },
    assetsNote: 'Treba ti veći logo, snimci ekrana na drugom jeziku ili kratak demo video? Piši nam.',
    contactTitle: 'Kontakt za medije',
    contactText: 'Pitanja, intervjui i slike:',
    downloadTitle: 'Preuzmi aplikaciju',
  },
  hr: {
    meta: {
      title: 'Za medije: opis, činjenice i snimke zaslona | Trevvy',
      description:
        'Kratki i duži opis, ključne činjenice, ikona i snimke zaslona aplikacije Trevvy za podjelu troškova u grupi te kontakt za medije.',
    },
    nav: 'Za medije',
    title: 'Materijali za medije',
    intro: 'Pišeš o aplikaciji Trevvy? Ovdje su opisi, ključne činjenice i slike koje možeš koristiti. Za sve ostalo nam piši.',
    shortTitle: 'Kratki opis',
    short:
      'Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko poveznice u pregledniku, bez aplikacije i bez korisničkog računa. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
    longTitle: 'Dulji opis',
    long: [
      'Trevvy pomaže društvu pratiti zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže tko kome duguje i predloži najmanji broj uplata za podmirenje. Troškovi se dijele na jednake dijelove, postotno, točnim iznosima ili po udjelima, u više od 150 valuta, a aplikacija radi i bez interneta.',
      'Organizator može poslati poveznicu za goste: prijatelji je otvore u pregledniku, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez korisničkog računa. Za podmirenje Trevvy prikaže QR kod za plaćanje duga; srpski IPS QR provjeren je s aplikacijom banke.',
      'Uz Premium ili Trip Pass fiskalni QR kod s računa iz Hrvatske, Crne Gore, Srbije, Republike Srpske i Slovenije ispuni trošak. Trevvy se besplatno preuzima, nema oglasa i dostupan je na sedam jezika.',
    ],
    factsTitle: 'Ključne činjenice',
    facts: [
      'Platforme: iOS i Android',
      'Jezici: srpski, hrvatski, bosanski, engleski, ruski, njemački, španjolski',
      `Besplatno: do 7 aktivnih putovanja i dijeljenje do ${MAX_FREE_SHARED_TRIPS} putovanja istodobno; pozvani prijatelji i gosti nikad ne plaćaju`,
      'Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje',
      'Radi bez interneta; korisnički račun treba za sigurnosnu kopiju i dijeljenje',
      'Bez oglasa; podaci korisnika ne prodaju se',
    ],
    assetsTitle: 'Slike',
    assets: {
      icon: 'Ikona aplikacije (PNG)',
      screenshots: 'Snimke zaslona (PNG, na engleskom):',
      screenshotNames: ['Popis putovanja', 'Troškovi', 'Analitika', 'Podmirenje'],
    },
    assetsNote: 'Treba ti veći logo, snimke zaslona na drugom jeziku ili kratki demo video? Piši nam.',
    contactTitle: 'Kontakt za medije',
    contactText: 'Pitanja, intervjui i slike:',
    downloadTitle: 'Preuzmi aplikaciju',
  },
  bs: {
    meta: {
      title: 'Za medije: opisi, ikonica i snimci ekrana | Trevvy',
      description:
        'Kratki i duži opis, ključne činjenice, ikonica i snimci ekrana aplikacije Trevvy za podjelu troškova u grupi, te kontakt za medije.',
    },
    nav: 'Za medije',
    title: 'Materijal za medije',
    intro: 'Pišeš o aplikaciji Trevvy? Ovdje su opisi, ključne činjenice i slike koje možeš koristiti. Za sve ostalo nam piši.',
    shortTitle: 'Kratak opis',
    short:
      'Trevvy je aplikacija za iOS i Android za podjelu troškova u grupi: na putovanju, u zajedničkom stanu ili na događaju. Prijatelji se pridružuju preko linka u pregledniku, bez aplikacije i bez naloga. U Srbiji se dug vraća skeniranjem IPS QR koda u aplikaciji banke.',
    longTitle: 'Duži opis',
    long: [
      'Trevvy pomaže društvu da prati zajedničke troškove. Dodaš ljude i troškove, a Trevvy pokaže ko kome duguje i predloži najmanji broj uplata za izmirenje. Troškovi se dijele na jednake dijelove, procentualno, tačnim iznosima ili po udjelima, u više od 150 valuta, a aplikacija radi i bez interneta.',
      'Organizator može poslati link za goste: prijatelji ga otvore u pregledniku, vide stanje, dodaju trošak i označe uplatu, bez aplikacije i bez naloga. Za izmirenje Trevvy prikaže QR kod za plaćanje duga; srpski IPS QR je provjeren s aplikacijom banke.',
      'Uz Premium ili Trip Pass, fiskalni QR kod s računa iz Republike Srpske, Srbije, Hrvatske, Crne Gore i Slovenije popuni trošak. Trevvy se besplatno preuzima, nema reklama i dostupan je na sedam jezika.',
    ],
    factsTitle: 'Ključne činjenice',
    facts: [
      'Platforme: iOS i Android',
      'Jezici: srpski, hrvatski, bosanski, engleski, ruski, njemački, španski',
      `Besplatno: do 7 aktivnih putovanja i dijeljenje do ${MAX_FREE_SHARED_TRIPS} putovanja istovremeno; pozvani prijatelji i gosti nikad ne plaćaju`,
      'Plaća se: Premium pretplata ili jednokratni Trip Pass za jedno putovanje',
      'Radi bez interneta; nalog treba za rezervnu kopiju i dijeljenje',
      'Bez reklama; podaci korisnika se ne prodaju',
    ],
    assetsTitle: 'Slike',
    assets: {
      icon: 'Ikonica aplikacije (PNG)',
      screenshots: 'Snimci ekrana (PNG, na engleskom):',
      screenshotNames: ['Lista putovanja', 'Troškovi', 'Analitika', 'Izmirenje'],
    },
    assetsNote: 'Treba ti veći logo, snimci ekrana na drugom jeziku ili kratak demo video? Piši nam.',
    contactTitle: 'Kontakt za medije',
    contactText: 'Pitanja, intervjui i slike:',
    downloadTitle: 'Preuzmi aplikaciju',
  },
  ru: {
    meta: {
      title: 'Для прессы | Trevvy',
      description:
        'Описания, ключевые факты, иконка и скриншоты Trevvy — приложения для разделения расходов в компании, а также контакт для прессы.',
    },
    nav: 'Для прессы',
    title: 'Материалы для прессы',
    intro: 'Пишете о Trevvy? Здесь описания, ключевые факты и изображения, которые можно использовать. По остальным вопросам напишите нам.',
    shortTitle: 'Краткое описание',
    short:
      'Trevvy — приложение для iOS и Android, чтобы делить расходы в компании: в поездке, в общей квартире или на мероприятии. Друзья присоединяются по ссылке в браузере, без приложения и без аккаунта. В Сербии долг возвращают, отсканировав IPS QR-код в приложении банка.',
    longTitle: 'Подробное описание',
    long: [
      'Trevvy помогает компании следить за общими расходами. Вы добавляете людей и расходы, а Trevvy показывает, кто кому должен, и предлагает минимальное число платежей для расчёта. Расходы делятся поровну, в процентах, точными суммами или по долям, более чем в 150 валютах, а приложение работает без интернета.',
      'Организатор может отправить гостевую ссылку: друзья открывают её в браузере, видят баланс, добавляют расход и отмечают платёж без приложения и без аккаунта. Для расчёта Trevvy показывает QR-код для оплаты долга; сербский IPS QR проверен в банковском приложении.',
      'С Premium или Trip Pass фискальный QR-код чеков из Хорватии, Черногории, Сербии, Республики Сербской и Словении заполняет расход. Trevvy можно скачать бесплатно, в нём нет рекламы, и он доступен на семи языках.',
    ],
    factsTitle: 'Ключевые факты',
    facts: [
      'Платформы: iOS и Android',
      'Языки: сербский, хорватский, боснийский, английский, русский, немецкий, испанский',
      `Бесплатно: до 7 активных поездок, совместный доступ — до ${MAX_FREE_SHARED_TRIPS} поездок одновременно; приглашённые друзья и гости никогда не платят`,
      'Платно: подписка Premium или разовый Trip Pass для одной поездки',
      'Работает без интернета; аккаунт нужен для резервной копии и совместного доступа',
      'Без рекламы; данные пользователей не продаются',
    ],
    assetsTitle: 'Изображения',
    assets: {
      icon: 'Иконка приложения (PNG)',
      screenshots: 'Скриншоты (PNG, на английском):',
      screenshotNames: ['Список поездок', 'Расходы', 'Аналитика', 'Расчёты'],
    },
    assetsNote: 'Нужен логотип крупнее, скриншоты на другом языке или короткое демо-видео? Напишите нам.',
    contactTitle: 'Контакт для прессы',
    contactText: 'Вопросы, интервью и изображения:',
    downloadTitle: 'Скачать приложение',
  },
  de: {
    meta: {
      title: 'Presse | Trevvy',
      description:
        'Beschreibungen, Fakten, App-Icon und Screenshots von Trevvy, der App zum Teilen von Gruppenausgaben, sowie der Pressekontakt.',
    },
    nav: 'Presse',
    title: 'Pressematerial',
    intro: 'Du schreibst über Trevvy? Hier findest du Beschreibungen, Fakten und Bilder, die du verwenden kannst. Für alles andere schreib uns.',
    shortTitle: 'Kurzbeschreibung',
    short:
      'Trevvy ist eine App für iOS und Android, mit der Gruppen Ausgaben teilen: auf Reisen, in der WG oder bei Events. Freunde machen über einen Link im Browser mit, ohne App und ohne Konto. In Serbien wird eine Schuld per IPS-QR-Code in der Banking-App zurückgezahlt.',
    longTitle: 'Ausführliche Beschreibung',
    long: [
      'Trevvy hilft Gruppen, gemeinsame Kosten im Blick zu behalten. Du fügst Personen und Ausgaben hinzu; Trevvy zeigt, wer wem was schuldet, und schlägt die wenigsten Zahlungen zum Ausgleich vor. Ausgaben lassen sich gleichmäßig, nach Prozent, nach festen Beträgen oder nach Anteilen aufteilen, in mehr als 150 Währungen, und die App funktioniert offline.',
      'Wer organisiert, kann einen Gast-Link schicken: Freunde öffnen ihn im Browser, sehen den Stand, tragen eine Ausgabe ein und markieren eine Zahlung, ohne App und ohne Konto. Zum Abrechnen zeigt Trevvy einen Zahlungs-QR-Code für eine Schuld; der serbische IPS-QR ist mit einer Banking-App getestet.',
      'Mit Premium oder einem Trip Pass füllt der Fiskal-QR-Code auf Belegen aus Kroatien, Montenegro, Serbien, der Republika Srpska und Slowenien die Ausgabe aus. Trevvy ist kostenlos erhältlich, werbefrei und in sieben Sprachen verfügbar.',
    ],
    factsTitle: 'Fakten',
    facts: [
      'Plattformen: iOS und Android',
      'Sprachen: Serbisch, Kroatisch, Bosnisch, Englisch, Russisch, Deutsch, Spanisch',
      `Kostenlos: bis zu 7 aktive Reisen und Teilen von bis zu ${MAX_FREE_SHARED_TRIPS} Reisen gleichzeitig; eingeladene Freunde und Gäste zahlen nie`,
      'Kostenpflichtig: Premium-Abo oder einmaliger Trip Pass für eine Reise',
      'Funktioniert offline; ein Konto braucht man für Backup und Teilen',
      'Keine Werbung; Nutzerdaten werden nicht verkauft',
    ],
    assetsTitle: 'Bilder',
    assets: {
      icon: 'App-Icon (PNG)',
      screenshots: 'Screenshots (PNG, Englisch):',
      screenshotNames: ['Reiseliste', 'Ausgaben', 'Auswertung', 'Abrechnung'],
    },
    assetsNote: 'Du brauchst ein größeres Logo, Screenshots in einer anderen Sprache oder ein kurzes Demo-Video? Schreib uns.',
    contactTitle: 'Pressekontakt',
    contactText: 'Fragen, Interviews und Bilder:',
    downloadTitle: 'App laden',
  },
  es: {
    meta: {
      title: 'Prensa | Trevvy',
      description:
        'Descripción breve y larga, datos clave, icono y capturas de Trevvy, la app para dividir gastos en grupo, y el contacto de prensa.',
    },
    nav: 'Prensa',
    title: 'Kit de prensa',
    intro: '¿Escribes sobre Trevvy? Aquí tienes descripciones, datos clave e imágenes que puedes usar. Para cualquier otra cosa, escríbenos.',
    shortTitle: 'Descripción breve',
    short:
      'Trevvy es una app para iOS y Android para dividir gastos en grupo: en viajes, pisos compartidos o eventos. Los amigos se unen con un enlace desde el navegador, sin app y sin cuenta. En Serbia, una deuda se paga escaneando un código QR IPS en la app del banco.',
    longTitle: 'Descripción larga',
    long: [
      'Trevvy ayuda a los grupos a llevar los gastos comunes. Añades a las personas y los gastos; Trevvy muestra quién debe a quién y propone el menor número de pagos para ajustar cuentas. Los gastos se dividen a partes iguales, por porcentajes, por importes exactos o por partes, en más de 150 monedas, y la app funciona sin conexión.',
      'Quien organiza puede enviar un enlace para invitados: los amigos lo abren en el navegador, ven el saldo, añaden un gasto y marcan un pago, sin app y sin cuenta. Para ajustar cuentas, Trevvy muestra un código QR de pago para una deuda; el QR IPS de Serbia se ha probado con una app bancaria.',
      'Con Premium o un Trip Pass, el código QR fiscal de tickets de Croacia, Montenegro, Serbia, la República Srpska y Eslovenia rellena el gasto. Trevvy se descarga gratis, no tiene anuncios y está disponible en siete idiomas.',
    ],
    factsTitle: 'Datos clave',
    facts: [
      'Plataformas: iOS y Android',
      'Idiomas: serbio, croata, bosnio, inglés, ruso, alemán, español',
      `Gratis: hasta 7 viajes activos y compartir hasta ${MAX_FREE_SHARED_TRIPS} viajes a la vez; los amigos invitados y los invitados por enlace nunca pagan`,
      'De pago: suscripción Premium o Trip Pass, una compra puntual para un viaje',
      'Funciona sin conexión; la cuenta se necesita para la copia de seguridad y para compartir',
      'Sin anuncios; los datos de los usuarios no se venden',
    ],
    assetsTitle: 'Imágenes',
    assets: {
      icon: 'Icono de la app (PNG)',
      screenshots: 'Capturas de pantalla (PNG, en inglés):',
      screenshotNames: ['Lista de viajes', 'Gastos', 'Análisis', 'Ajuste de cuentas'],
    },
    assetsNote: '¿Necesitas un logo más grande, capturas en otro idioma o un vídeo corto de demostración? Escríbenos.',
    contactTitle: 'Contacto de prensa',
    contactText: 'Preguntas, entrevistas e imágenes:',
    downloadTitle: 'Descarga la app',
  },
}
