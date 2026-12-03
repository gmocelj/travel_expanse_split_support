// /<lang>/pay-with-qr/ (GTM W4). Facts: Trevvy T07 and T21 (formats per
// settlement currency, accounts stay on the device, marking paid is manual,
// free for everyone). Formats other than IPS are named only in the standards
// table, marked "being tested" (tests/differentiator-copy.test.mjs).
import type { Locale } from '../config.ts'
import type { QrPageTexts } from './types.ts'

export const qrTexts: Record<Locale, QrPageTexts> = {
  en: {
    meta: {
      title: 'Pay back a debt with a bank QR code | Trevvy',
      description:
        'Trevvy shows a bank payment QR code for a debt. Your friend scans it in their bank app and the payment is filled in. Tested with the Serbian IPS QR.',
    },
    nav: 'Pay with QR',
    eyebrow: 'Pay with QR',
    title: 'Pay back with one scan',
    intro:
      'When the group settles up, Trevvy shows a payment QR code for a debt. Your friend scans it in their bank app, and your account, your name and the amount are already filled in.',
    steps: [
      {
        title: 'Open the debt',
        description: 'On the settle-up screen, tap “Pay with QR” next to a debt someone owes you.',
      },
      {
        title: 'Choose your account',
        description: 'Enter your account once, or pick one you saved in Settings. It stays on your phone.',
      },
      {
        title: 'Your friend scans',
        description: 'Your friend scans the code in their bank app, checks the payment and sends it. Then you mark the debt as paid.',
      },
    ],
    standards: {
      title: 'Supported formats',
      intro: 'The format follows the settlement currency of the trip.',
      caption: 'Payment QR formats by settlement currency',
      country: 'Country',
      currency: 'Currency',
      format: 'Format',
      status: 'Status',
      tested: 'Tested with a bank app',
      testing: 'Being tested',
      note: 'So far we have scanned the Serbian IPS QR with a real bank app. The other formats follow their published specifications and are being tested with bank apps.',
      regions: {
        ips: 'Serbia',
        epc: 'Euro area',
        spayd: 'Czechia',
        zbp: 'Poland',
        swiss: 'Switzerland, Liechtenstein',
      },
    },
    mediaAlt: 'Trevvy app – settle-up screen with recorded payments',
    limits: [
      "“Pay with QR” appears when the trip's settlement currency is RSD, EUR, CZK, PLN or CHF.",
      'Your account number stays on your phone.',
      'Trevvy does not move money and does not know whether your friend paid. You mark the debt as paid.',
      "So far the Serbian IPS QR has been tested with a bank app. If a bank app doesn't read the code, your friend can still pay by a normal transfer.",
    ],
    faq: [
      {
        question: 'Is “Pay with QR” free?',
        answer: "Yes, for everyone. You don't need Premium or a Trip Pass.",
      },
      {
        question: 'Which bank apps read the code?',
        answer:
          'We have scanned the Serbian IPS QR with a real bank app. The other formats are still being tested with bank apps; the table above shows the status.',
      },
      {
        question: 'Where is my account number stored?',
        answer: 'On your phone. You can delete it in Settings at any time.',
      },
      {
        question: 'Does Trevvy know when the debt is paid?',
        answer: 'No. Trevvy is not connected to your bank. When the money arrives, mark the debt as paid in the app.',
      },
    ],
    cta: {
      title: 'Settle up faster on your next trip',
      body: 'Get Trevvy and show the QR code when the group settles up.',
    },
  },
  sr: {
    meta: {
      title: 'Izmiri dug skeniranjem IPS QR koda | Trevvy',
      description:
        'Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog za plaćanje se sam popuni. Provereno sa IPS QR kodom.',
    },
    nav: 'Plati QR kodom',
    eyebrow: 'Plati QR kodom',
    title: 'Dug izmiren jednim skeniranjem',
    intro:
      'Kad se društvo razračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos su već upisani.',
    steps: [
      {
        title: 'Otvori dug',
        description: 'Na ekranu izmirenja dodirni „Plati QR kodom“ pored duga koji neko duguje tebi.',
      },
      {
        title: 'Izaberi račun',
        description: 'Upiši račun jednom ili izaberi neki koji si sačuvao u Podešavanjima. Ostaje na tvom telefonu.',
      },
      {
        title: 'Prijatelj skenira',
        description: 'Prijatelj skenira kod u aplikaciji banke, proveri uplatu i pošalje je. Ti zatim označiš dug kao plaćen.',
      },
    ],
    standards: {
      title: 'Podržani formati',
      intro: 'Format zavisi od valute izmirenja putovanja.',
      caption: 'QR formati za plaćanje po valuti izmirenja',
      country: 'Zemlja',
      currency: 'Valuta',
      format: 'Format',
      status: 'Status',
      tested: 'Provereno sa aplikacijom banke',
      testing: 'U fazi testiranja',
      note: 'Do sada smo IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih sa aplikacijama banaka.',
      regions: {
        ips: 'Srbija',
        epc: 'Evrozona',
        spayd: 'Češka',
        zbp: 'Poljska',
        swiss: 'Švajcarska, Lihtenštajn',
      },
    },
    mediaAlt: 'Trevvy aplikacija – izmirenje sa zabeleženim uplatama',
    limits: [
      'Dugme „Plati QR kodom“ se pojavljuje kad je valuta izmirenja putovanja RSD, EUR, CZK, PLN ili CHF.',
      'Broj tvog računa ostaje na tvom telefonu.',
      'Trevvy ne prenosi novac i ne zna da li je prijatelj platio. Dug kao plaćen označavaš ti.',
      'Do sada je IPS QR kod proveren sa aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može da plati običnim prenosom.',
    ],
    faq: [
      {
        question: 'Da li je „Plati QR kodom“ besplatno?',
        answer: 'Da, za sve. Ne treba ti ni Premium ni Trip Pass.',
      },
      {
        question: 'Koje aplikacije banaka čitaju kod?',
        answer:
          'IPS QR kod smo skenirali pravom aplikacijom banke. Ostale formate još testiramo sa aplikacijama banaka; status je u tabeli iznad.',
      },
      {
        question: 'Gde se čuva broj mog računa?',
        answer: 'Na tvom telefonu. U Podešavanjima možeš da ga obrišeš kad god hoćeš.',
      },
      {
        question: 'Da li Trevvy zna kad je dug plaćen?',
        answer: 'Ne. Trevvy nije povezan sa tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji.',
      },
    ],
    cta: {
      title: 'Brže izmirenje na sledećem putovanju',
      body: 'Preuzmi Trevvy i pokaži QR kod kad se društvo razračunava.',
    },
  },
  hr: {
    meta: {
      title: 'Podmiri dug skeniranjem QR koda | Trevvy',
      description:
        'Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog se sam ispuni. Provjereno sa srpskim IPS QR kodom.',
    },
    nav: 'Plati QR kodom',
    eyebrow: 'Plati QR kodom',
    title: 'Dug podmiren jednim skeniranjem',
    intro:
      'Kad se društvo obračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos već su upisani.',
    steps: [
      {
        title: 'Otvori dug',
        description: 'Na zaslonu podmirenja dodirni „Plati QR kodom” uz dug koji netko duguje tebi.',
      },
      {
        title: 'Odaberi račun',
        description: 'Upiši račun jednom ili odaberi neki koji si spremio u Postavkama. Ostaje na tvom mobitelu.',
      },
      {
        title: 'Prijatelj skenira',
        description: 'Prijatelj skenira kod u aplikaciji banke, provjeri uplatu i pošalje je. Ti zatim označiš dug kao plaćen.',
      },
    ],
    standards: {
      title: 'Podržani formati',
      intro: 'Format ovisi o valuti podmirenja putovanja.',
      caption: 'QR formati za plaćanje po valuti podmirenja',
      country: 'Zemlja',
      currency: 'Valuta',
      format: 'Format',
      status: 'Status',
      tested: 'Provjereno s aplikacijom banke',
      testing: 'U fazi testiranja',
      note: 'Dosad smo srpski IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih s aplikacijama banaka.',
      regions: {
        ips: 'Srbija',
        epc: 'Eurozona',
        spayd: 'Češka',
        zbp: 'Poljska',
        swiss: 'Švicarska, Lihtenštajn',
      },
    },
    mediaAlt: 'Aplikacija Trevvy – podmirenje sa zabilježenim uplatama',
    limits: [
      'Gumb „Plati QR kodom” pojavljuje se kad je valuta podmirenja putovanja RSD, EUR, CZK, PLN ili CHF.',
      'Broj tvog računa ostaje na tvom mobitelu.',
      'Trevvy ne prenosi novac i ne zna je li prijatelj platio. Dug kao plaćen označavaš ti.',
      'Dosad je srpski IPS QR kod provjeren s aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može platiti običnom uplatom.',
    ],
    faq: [
      {
        question: 'Je li „Plati QR kodom” besplatno?',
        answer: 'Da, za sve. Ne treba ti ni Premium ni Trip Pass.',
      },
      {
        question: 'Koje aplikacije banaka čitaju kod?',
        answer:
          'Srpski IPS QR kod skenirali smo pravom aplikacijom banke. Ostale formate još testiramo s aplikacijama banaka; status je u tablici iznad.',
      },
      {
        question: 'Gdje se čuva broj mog računa?',
        answer: 'Na tvom mobitelu. U Postavkama ga možeš obrisati kad god želiš.',
      },
      {
        question: 'Zna li Trevvy kad je dug plaćen?',
        answer: 'Ne. Trevvy nije povezan s tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji.',
      },
    ],
    cta: {
      title: 'Brže podmirenje na sljedećem putovanju',
      body: 'Preuzmi Trevvy i pokaži QR kod kad se društvo obračunava.',
    },
  },
  bs: {
    meta: {
      title: 'Izmiri dug skeniranjem QR koda | Trevvy',
      description:
        'Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke i nalog se sam popuni. Provjereno sa srpskim IPS QR kodom.',
    },
    nav: 'Plati QR kodom',
    eyebrow: 'Plati QR kodom',
    title: 'Dug izmiren jednim skeniranjem',
    intro:
      'Kad se društvo razračunava, Trevvy prikaže QR kod za plaćanje duga. Prijatelj ga skenira u aplikaciji svoje banke, a tvoj račun, ime i iznos su već upisani.',
    steps: [
      {
        title: 'Otvori dug',
        description: 'Na ekranu izmirenja dodirni „Plati QR kodom“ pored duga koji neko duguje tebi.',
      },
      {
        title: 'Izaberi račun',
        description: 'Upiši račun jednom ili izaberi neki koji si sačuvao u Postavkama. Ostaje na tvom telefonu.',
      },
      {
        title: 'Prijatelj skenira',
        description: 'Prijatelj skenira kod u aplikaciji banke, provjeri uplatu i pošalje je. Ti onda označiš dug kao plaćen.',
      },
    ],
    standards: {
      title: 'Podržani formati',
      intro: 'Format zavisi od valute izmirenja putovanja.',
      caption: 'QR formati za plaćanje po valuti izmirenja',
      country: 'Zemlja',
      currency: 'Valuta',
      format: 'Format',
      status: 'Status',
      tested: 'Provjereno s aplikacijom banke',
      testing: 'U fazi testiranja',
      note: 'Do sada smo srpski IPS QR kod skenirali pravom aplikacijom banke. Ostali formati prate objavljene specifikacije i testiramo ih s aplikacijama banaka.',
      regions: {
        ips: 'Srbija',
        epc: 'Eurozona',
        spayd: 'Češka',
        zbp: 'Poljska',
        swiss: 'Švicarska, Lihtenštajn',
      },
    },
    mediaAlt: 'Trevvy aplikacija – izmirenje sa zabilježenim uplatama',
    limits: [
      'Dugme „Plati QR kodom“ se pojavljuje kad je valuta izmirenja putovanja RSD, EUR, CZK, PLN ili CHF.',
      'Broj tvog računa ostaje na tvom telefonu.',
      'Trevvy ne prenosi novac i ne zna da li je prijatelj platio. Dug kao plaćen označavaš ti.',
      'Do sada je srpski IPS QR kod provjeren s aplikacijom banke. Ako aplikacija banke ne pročita kod, prijatelj može platiti običnom uplatom.',
    ],
    faq: [
      {
        question: 'Da li je „Plati QR kodom“ besplatno?',
        answer: 'Da, za sve. Ne treba ti ni Premium ni Trip Pass.',
      },
      {
        question: 'Koje aplikacije banaka čitaju kod?',
        answer:
          'Srpski IPS QR kod skenirali smo pravom aplikacijom banke. Ostale formate još testiramo s aplikacijama banaka; status je u tabeli iznad.',
      },
      {
        question: 'Gdje se čuva broj mog računa?',
        answer: 'Na tvom telefonu. U Postavkama ga možeš obrisati kad god želiš.',
      },
      {
        question: 'Da li Trevvy zna kad je dug plaćen?',
        answer: 'Ne. Trevvy nije povezan s tvojom bankom. Kad novac stigne, označi dug kao plaćen u aplikaciji.',
      },
    ],
    cta: {
      title: 'Brže izmirenje na sljedećem putovanju',
      body: 'Preuzmi Trevvy i pokaži QR kod kad se društvo razračunava.',
    },
  },
  ru: {
    meta: {
      title: 'Верните долг по банковскому QR-коду | Trevvy',
      description:
        'Trevvy показывает QR-код для оплаты долга. Друг сканирует его в приложении банка, и платёж уже заполнен. Проверено с сербским IPS QR.',
    },
    nav: 'Оплатить по QR',
    eyebrow: 'Оплатить по QR',
    title: 'Вернуть долг одним сканированием',
    intro:
      'Когда компания рассчитывается, Trevvy показывает QR-код для оплаты долга. Друг сканирует его в приложении своего банка, а ваш счёт, имя и сумма уже заполнены.',
    steps: [
      {
        title: 'Откройте долг',
        description: 'На экране расчётов нажмите «Оплатить по QR» рядом с долгом, который должны вам.',
      },
      {
        title: 'Выберите счёт',
        description: 'Введите счёт один раз или выберите сохранённый в настройках. Он остаётся на вашем телефоне.',
      },
      {
        title: 'Друг сканирует',
        description: 'Друг сканирует код в банковском приложении, проверяет платёж и отправляет его. Потом вы отмечаете долг как оплаченный.',
      },
    ],
    standards: {
      title: 'Поддерживаемые форматы',
      intro: 'Формат зависит от валюты расчётов поездки.',
      caption: 'Форматы платёжных QR-кодов по валюте расчётов',
      country: 'Страна',
      currency: 'Валюта',
      format: 'Формат',
      status: 'Статус',
      tested: 'Проверено в банковском приложении',
      testing: 'Проходит проверку',
      note: 'Пока мы отсканировали настоящим банковским приложением сербский IPS QR. Остальные форматы сделаны по опубликованным спецификациям и проходят проверку в банковских приложениях.',
      regions: {
        ips: 'Сербия',
        epc: 'Еврозона',
        spayd: 'Чехия',
        zbp: 'Польша',
        swiss: 'Швейцария, Лихтенштейн',
      },
    },
    mediaAlt: 'Приложение Trevvy — расчёты с записанными платежами',
    limits: [
      '«Оплатить по QR» появляется, если валюта расчётов поездки — RSD, EUR, CZK, PLN или CHF.',
      'Номер вашего счёта остаётся на вашем телефоне.',
      'Trevvy не переводит деньги и не знает, заплатил ли друг. Долг как оплаченный отмечаете вы.',
      'Пока с банковским приложением проверен сербский IPS QR. Если приложение банка не читает код, друг может заплатить обычным переводом.',
    ],
    faq: [
      {
        question: '«Оплатить по QR» — это бесплатно?',
        answer: 'Да, для всех. Не нужны ни Premium, ни Trip Pass.',
      },
      {
        question: 'Какие банковские приложения читают код?',
        answer:
          'Сербский IPS QR мы отсканировали настоящим банковским приложением. Остальные форматы ещё проходят проверку в банковских приложениях; статус — в таблице выше.',
      },
      {
        question: 'Где хранится номер моего счёта?',
        answer: 'На вашем телефоне. Удалить его можно в настройках в любой момент.',
      },
      {
        question: 'Trevvy знает, когда долг оплачен?',
        answer: 'Нет. Trevvy не подключён к вашему банку. Когда деньги придут, отметьте долг как оплаченный в приложении.',
      },
    ],
    cta: {
      title: 'Рассчитывайтесь быстрее в следующей поездке',
      body: 'Установите Trevvy и покажите QR-код, когда компания рассчитывается.',
    },
  },
  de: {
    meta: {
      title: 'Schulden per Bank-QR-Code zurückzahlen | Trevvy',
      description:
        'Trevvy zeigt einen Zahlungs-QR-Code für eine Schuld. Deine Freunde scannen ihn in der Banking-App, die Überweisung ist ausgefüllt. Getestet mit dem serbischen IPS-QR.',
    },
    nav: 'Mit QR bezahlen',
    eyebrow: 'Mit QR bezahlen',
    title: 'Zurückzahlen mit einem Scan',
    intro:
      'Wenn die Gruppe abrechnet, zeigt Trevvy einen Zahlungs-QR-Code für eine Schuld. Dein Freund scannt ihn in seiner Banking-App, und Konto, Name und Betrag sind schon eingetragen.',
    steps: [
      {
        title: 'Schuld öffnen',
        description: 'Tippe in der Abrechnung bei einer Schuld, die dir jemand schuldet, auf „Mit QR bezahlen“.',
      },
      {
        title: 'Konto wählen',
        description: 'Gib dein Konto einmal ein oder wähle eines, das du in den Einstellungen gespeichert hast. Es bleibt auf deinem Handy.',
      },
      {
        title: 'Scannen lassen',
        description: 'Dein Freund scannt den Code in der Banking-App, prüft die Zahlung und schickt sie ab. Danach markierst du die Schuld als bezahlt.',
      },
    ],
    standards: {
      title: 'Unterstützte Formate',
      intro: 'Das Format richtet sich nach der Abrechnungswährung der Reise.',
      caption: 'Zahlungs-QR-Formate nach Abrechnungswährung',
      country: 'Land',
      currency: 'Währung',
      format: 'Format',
      status: 'Status',
      tested: 'Mit Banking-App getestet',
      testing: 'Wird getestet',
      note: 'Bisher haben wir den serbischen IPS-QR mit einer echten Banking-App gescannt. Die anderen Formate folgen ihren veröffentlichten Spezifikationen und werden mit Banking-Apps getestet.',
      regions: {
        ips: 'Serbien',
        epc: 'Euroraum',
        spayd: 'Tschechien',
        zbp: 'Polen',
        swiss: 'Schweiz, Liechtenstein',
      },
    },
    mediaAlt: 'Trevvy App – Abrechnung mit erfassten Zahlungen',
    limits: [
      '„Mit QR bezahlen“ erscheint, wenn die Abrechnungswährung der Reise RSD, EUR, CZK, PLN oder CHF ist.',
      'Deine Kontonummer bleibt auf deinem Handy.',
      'Trevvy bewegt kein Geld und weiß nicht, ob dein Freund bezahlt hat. Du markierst die Schuld als bezahlt.',
      'Bisher ist der serbische IPS-QR mit einer Banking-App getestet. Liest eine Banking-App den Code nicht, kann dein Freund trotzdem normal überweisen.',
    ],
    faq: [
      {
        question: 'Ist „Mit QR bezahlen“ kostenlos?',
        answer: 'Ja, für alle. Du brauchst weder Premium noch einen Trip Pass.',
      },
      {
        question: 'Welche Banking-Apps lesen den Code?',
        answer:
          'Den serbischen IPS-QR haben wir mit einer echten Banking-App gescannt. Die anderen Formate testen wir noch mit Banking-Apps; den Stand zeigt die Tabelle oben.',
      },
      {
        question: 'Wo wird meine Kontonummer gespeichert?',
        answer: 'Auf deinem Handy. In den Einstellungen kannst du sie jederzeit löschen.',
      },
      {
        question: 'Weiß Trevvy, wann die Schuld bezahlt ist?',
        answer: 'Nein. Trevvy ist nicht mit deiner Bank verbunden. Wenn das Geld da ist, markiere die Schuld in der App als bezahlt.',
      },
    ],
    cta: {
      title: 'Auf der nächsten Reise schneller abrechnen',
      body: 'Lade Trevvy und zeig den QR-Code, wenn die Gruppe abrechnet.',
    },
  },
  es: {
    meta: {
      title: 'Paga una deuda con un código QR bancario | Trevvy',
      description:
        'Trevvy muestra un código QR de pago para una deuda. Tu amigo lo escanea en la app de su banco y la transferencia se rellena. Probado con el QR IPS de Serbia.',
    },
    nav: 'Pagar con QR',
    eyebrow: 'Pagar con QR',
    title: 'Devuelve el dinero con un escaneo',
    intro:
      'Cuando el grupo ajusta cuentas, Trevvy muestra un código QR de pago para una deuda. Tu amigo lo escanea en la app de su banco y tu cuenta, tu nombre y el importe ya están puestos.',
    steps: [
      {
        title: 'Abre la deuda',
        description: 'En la pantalla de ajuste de cuentas, toca «Pagar con QR» junto a una deuda que te deben.',
      },
      {
        title: 'Elige tu cuenta',
        description: 'Escribe tu cuenta una vez o elige una que guardaste en Ajustes. Se queda en tu móvil.',
      },
      {
        title: 'Tu amigo escanea',
        description: 'Tu amigo escanea el código en la app de su banco, revisa el pago y lo envía. Después marcas la deuda como pagada.',
      },
    ],
    standards: {
      title: 'Formatos compatibles',
      intro: 'El formato depende de la moneda de liquidación del viaje.',
      caption: 'Formatos de QR de pago por moneda de liquidación',
      country: 'País',
      currency: 'Moneda',
      format: 'Formato',
      status: 'Estado',
      tested: 'Probado con una app bancaria',
      testing: 'En pruebas',
      note: 'Hasta ahora hemos escaneado el QR IPS de Serbia con una app bancaria real. Los demás formatos siguen sus especificaciones publicadas y los estamos probando con apps bancarias.',
      regions: {
        ips: 'Serbia',
        epc: 'Zona euro',
        spayd: 'Chequia',
        zbp: 'Polonia',
        swiss: 'Suiza, Liechtenstein',
      },
    },
    mediaAlt: 'App Trevvy: ajuste de cuentas con pagos registrados',
    limits: [
      '«Pagar con QR» aparece cuando la moneda de liquidación del viaje es RSD, EUR, CZK, PLN o CHF.',
      'El número de tu cuenta se queda en tu móvil.',
      'Trevvy no mueve dinero ni sabe si tu amigo pagó. Tú marcas la deuda como pagada.',
      'Hasta ahora el QR IPS de Serbia se ha probado con una app bancaria. Si la app del banco no lee el código, tu amigo puede pagar con una transferencia normal.',
    ],
    faq: [
      {
        question: '¿«Pagar con QR» es gratis?',
        answer: 'Sí, para todos. No necesitas Premium ni un Trip Pass.',
      },
      {
        question: '¿Qué apps bancarias leen el código?',
        answer:
          'Hemos escaneado el QR IPS de Serbia con una app bancaria real. Los demás formatos aún los estamos probando con apps bancarias; la tabla de arriba muestra el estado.',
      },
      {
        question: '¿Dónde se guarda el número de mi cuenta?',
        answer: 'En tu móvil. Puedes borrarlo en Ajustes cuando quieras.',
      },
      {
        question: '¿Sabe Trevvy cuándo se pagó la deuda?',
        answer: 'No. Trevvy no está conectado a tu banco. Cuando llegue el dinero, marca la deuda como pagada en la app.',
      },
    ],
    cta: {
      title: 'Ajusta cuentas más rápido en tu próximo viaje',
      body: 'Descarga Trevvy y muestra el código QR cuando el grupo ajuste cuentas.',
    },
  },
}
