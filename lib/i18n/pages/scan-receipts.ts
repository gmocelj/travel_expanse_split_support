// /<lang>/scan-receipts/ (GTM W5). The country table reuses the landing
// dictionary (countries.names / countries.details), not a second copy.
// Scanning is Premium or Trip Pass; item-level split is not built.
import type { Locale } from '../config.ts'
import type { ReceiptsPageTexts } from './types.ts'

export const receiptsTexts: Record<Locale, ReceiptsPageTexts> = {
  en: {
    meta: {
      title: 'Scan fiscal receipts into shared expenses | Trevvy',
      description:
        'Scan the fiscal QR code on receipts from Croatia, Montenegro, Serbia, Republika Srpska and Slovenia, or use OCR. Premium or Trip Pass.',
    },
    nav: 'Scan receipts',
    eyebrow: 'Receipt scanning',
    title: 'From receipt to expense in seconds',
    intro:
      'Scan the fiscal QR code on a receipt and Trevvy fills in the expense: amount, date and currency, depending on the country. For other receipts, OCR reads the printed text. Scanning is part of Premium and of a Trip Pass.',
    steps: [
      { title: 'Open the scanner', description: 'In the trip, open the receipt scanner.' },
      {
        title: 'Scan the code',
        description: 'Point the camera at the fiscal QR code, or take a photo of a printed receipt for OCR.',
      },
      {
        title: 'Check and save',
        description: 'Check the amount, currency and date, choose who shares the expense, and save it.',
      },
    ],
    countries: {
      title: 'Supported countries',
      intro: 'What is read from the fiscal QR code depends on the country.',
      caption: 'Fiscal QR receipts by country',
      country: 'Country',
      details: 'What is filled in',
    },
    mediaAlt: 'Trevvy app – form for a new expense',
    limits: [
      'Scanning is a Premium feature; a Trip Pass unlocks it for one trip.',
      'In Slovenia the QR code has no amount, so you enter it yourself.',
      'Shop and company names are added when you are online.',
      'OCR works on printed receipts from any country, but the result depends on the photo, the language and the layout.',
      'Always check the amount, currency and date before saving.',
      'A receipt becomes one expense; splitting it item by item is not available.',
    ],
    faq: [
      {
        question: 'Is receipt scanning free?',
        answer:
          'No. It is part of Premium, and a Trip Pass unlocks it for one trip. Recording and splitting expenses by hand is free.',
      },
      {
        question: 'Does scanning work offline?',
        answer:
          'In Croatia and Montenegro, yes. In Serbia and Republika Srpska the amount, date and currency are read offline and the shop name is added when you are online. In Slovenia the date is read offline.',
      },
      {
        question: 'What about receipts from other countries?',
        answer: 'Use OCR on the printed receipt and check the result: it depends on the photo quality, the language and the layout.',
      },
      {
        question: 'Can I split a receipt by items?',
        answer:
          'No. The receipt is added as one expense, which you can split equally, by percentage, by exact amounts or by shares.',
      },
    ],
    cta: {
      title: 'Scan your next receipt',
      body: 'Get Trevvy; scanning comes with Premium and with a Trip Pass.',
    },
  },
  sr: {
    meta: {
      title: 'Skeniranje fiskalnih računa za podelu troškova | Trevvy',
      description:
        'Skeniraj fiskalni QR kod sa računa iz Srbije, Hrvatske, Crne Gore, Republike Srpske i Slovenije ili koristi OCR. Premium ili Trip Pass.',
    },
    nav: 'Skeniranje računa',
    eyebrow: 'Skeniranje računa',
    title: 'Od računa do troška za par sekundi',
    intro:
      'Skeniraj fiskalni QR kod sa računa i Trevvy popuni trošak: iznos, datum i valutu, zavisno od zemlje. Za ostale račune OCR čita odštampani tekst. Skeniranje je deo Premium paketa i Trip Passa.',
    steps: [
      { title: 'Otvori skener', description: 'U putovanju otvori skener računa.' },
      {
        title: 'Skeniraj kod',
        description: 'Uperi kameru u fiskalni QR kod ili fotografiši odštampani račun za OCR.',
      },
      {
        title: 'Proveri i sačuvaj',
        description: 'Proveri iznos, valutu i datum, izaberi ko deli trošak i sačuvaj ga.',
      },
    ],
    countries: {
      title: 'Podržane zemlje',
      intro: 'Šta se čita iz fiskalnog QR koda, zavisi od zemlje.',
      caption: 'Fiskalni QR računi po zemljama',
      country: 'Zemlja',
      details: 'Šta se popunjava',
    },
    mediaAlt: 'Trevvy aplikacija – forma za novi trošak',
    limits: [
      'Skeniranje je Premium funkcija; Trip Pass ga otključava za jedno putovanje.',
      'U Sloveniji QR kod nema iznos, pa ga upisuješ ručno.',
      'Naziv prodavnice ili firme se dodaje kad si na mreži.',
      'OCR radi sa odštampanim računima iz bilo koje zemlje, ali rezultat zavisi od fotografije, jezika i rasporeda teksta.',
      'Pre čuvanja uvek proveri iznos, valutu i datum.',
      'Račun postaje jedan trošak; podela po stavkama nije dostupna.',
    ],
    faq: [
      {
        question: 'Da li je skeniranje računa besplatno?',
        answer:
          'Ne. Deo je Premium paketa, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podela troškova su besplatni.',
      },
      {
        question: 'Da li skeniranje radi bez interneta?',
        answer:
          'U Hrvatskoj i Crnoj Gori da. U Srbiji i Republici Srpskoj iznos, datum i valuta se čitaju bez interneta, a naziv prodavnice se dodaje kad si na mreži. U Sloveniji se bez interneta čita datum.',
      },
      {
        question: 'Šta sa računima iz drugih zemalja?',
        answer: 'Koristi OCR na odštampanom računu i proveri rezultat: zavisi od kvaliteta fotografije, jezika i rasporeda teksta.',
      },
      {
        question: 'Mogu li da podelim račun po stavkama?',
        answer:
          'Ne. Račun se dodaje kao jedan trošak, koji možeš da podeliš na jednake delove, procentualno, tačnim iznosima ili po udelima.',
      },
    ],
    cta: {
      title: 'Skeniraj sledeći račun',
      body: 'Preuzmi Trevvy; skeniranje dobijaš uz Premium i uz Trip Pass.',
    },
  },
  hr: {
    meta: {
      title: 'Skeniranje fiskalnih računa za podjelu troškova | Trevvy',
      description:
        'Skeniraj fiskalni QR kod s računa iz Hrvatske, Crne Gore, Srbije, Republike Srpske i Slovenije ili koristi OCR. Premium ili Trip Pass.',
    },
    nav: 'Skeniranje računa',
    eyebrow: 'Skeniranje računa',
    title: 'Od računa do troška u par sekundi',
    intro:
      'Skeniraj fiskalni QR kod s računa i Trevvy ispuni trošak: iznos, datum i valutu, ovisno o zemlji. Za ostale račune OCR čita ispisani tekst. Skeniranje je dio Premiuma i Trip Passa.',
    steps: [
      { title: 'Otvori skener', description: 'U putovanju otvori skener računa.' },
      {
        title: 'Skeniraj kod',
        description: 'Usmjeri kameru prema fiskalnom QR kodu ili fotografiraj ispisani račun za OCR.',
      },
      {
        title: 'Provjeri i spremi',
        description: 'Provjeri iznos, valutu i datum, odaberi tko dijeli trošak i spremi ga.',
      },
    ],
    countries: {
      title: 'Podržane zemlje',
      intro: 'Što se čita iz fiskalnog QR koda, ovisi o zemlji.',
      caption: 'Fiskalni QR računi po zemljama',
      country: 'Zemlja',
      details: 'Što se ispunjava',
    },
    mediaAlt: 'Aplikacija Trevvy – obrazac za novi trošak',
    limits: [
      'Skeniranje je Premium značajka; Trip Pass ga otključava za jedno putovanje.',
      'U Sloveniji QR kod nema iznos, pa ga upisuješ ručno.',
      'Naziv trgovine ili tvrtke dodaje se kad si na mreži.',
      'OCR radi s ispisanim računima iz bilo koje zemlje, ali rezultat ovisi o fotografiji, jeziku i rasporedu teksta.',
      'Prije spremanja uvijek provjeri iznos, valutu i datum.',
      'Račun postaje jedan trošak; podjela po stavkama nije dostupna.',
    ],
    faq: [
      {
        question: 'Je li skeniranje računa besplatno?',
        answer:
          'Nije. Dio je Premiuma, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podjela troškova su besplatni.',
      },
      {
        question: 'Radi li skeniranje bez interneta?',
        answer:
          'U Hrvatskoj i Crnoj Gori da. U Srbiji i Republici Srpskoj iznos, datum i valuta čitaju se bez interneta, a naziv trgovine dodaje se kad si na mreži. U Sloveniji se bez interneta čita datum.',
      },
      {
        question: 'A računi iz drugih zemalja?',
        answer: 'Koristi OCR na ispisanom računu i provjeri rezultat: ovisi o kvaliteti fotografije, jeziku i rasporedu teksta.',
      },
      {
        question: 'Mogu li podijeliti račun po stavkama?',
        answer:
          'Ne. Račun se dodaje kao jedan trošak, koji možeš podijeliti na jednake dijelove, postotno, točnim iznosima ili po udjelima.',
      },
    ],
    cta: {
      title: 'Skeniraj sljedeći račun',
      body: 'Preuzmi Trevvy; skeniranje dobivaš uz Premium i uz Trip Pass.',
    },
  },
  bs: {
    meta: {
      title: 'Skeniranje fiskalnih računa za podjelu troškova | Trevvy',
      description:
        'Skeniraj fiskalni QR kod s računa iz Republike Srpske, Srbije, Hrvatske, Crne Gore i Slovenije ili koristi OCR. Premium ili Trip Pass.',
    },
    nav: 'Skeniranje računa',
    eyebrow: 'Skeniranje računa',
    title: 'Od računa do troška za par sekundi',
    intro:
      'Skeniraj fiskalni QR kod s računa i Trevvy popuni trošak: iznos, datum i valutu, zavisno od zemlje. Za ostale račune OCR čita odštampani tekst. Skeniranje je dio Premium paketa i Trip Passa.',
    steps: [
      { title: 'Otvori skener', description: 'U putovanju otvori skener računa.' },
      {
        title: 'Skeniraj kod',
        description: 'Usmjeri kameru u fiskalni QR kod ili fotografiši odštampani račun za OCR.',
      },
      {
        title: 'Provjeri i sačuvaj',
        description: 'Provjeri iznos, valutu i datum, izaberi ko dijeli trošak i sačuvaj ga.',
      },
    ],
    countries: {
      title: 'Podržane zemlje',
      intro: 'Šta se čita iz fiskalnog QR koda, zavisi od zemlje.',
      caption: 'Fiskalni QR računi po zemljama',
      country: 'Zemlja',
      details: 'Šta se popunjava',
    },
    mediaAlt: 'Trevvy aplikacija – formular za novi trošak',
    limits: [
      'Skeniranje je Premium funkcija; Trip Pass ga otključava za jedno putovanje.',
      'U Sloveniji QR kod nema iznos, pa ga upisuješ ručno.',
      'Naziv prodavnice ili firme dodaje se kad si na mreži.',
      'OCR radi s odštampanim računima iz bilo koje zemlje, ali rezultat zavisi od fotografije, jezika i rasporeda teksta.',
      'Prije čuvanja uvijek provjeri iznos, valutu i datum.',
      'Račun postaje jedan trošak; podjela po stavkama nije dostupna.',
    ],
    faq: [
      {
        question: 'Da li je skeniranje računa besplatno?',
        answer:
          'Ne. Dio je Premium paketa, a Trip Pass ga otključava za jedno putovanje. Ručno upisivanje i podjela troškova su besplatni.',
      },
      {
        question: 'Da li skeniranje radi bez interneta?',
        answer:
          'U Hrvatskoj i Crnoj Gori da. U Republici Srpskoj i Srbiji iznos, datum i valuta se čitaju bez interneta, a naziv prodavnice se dodaje kad si na mreži. U Sloveniji se bez interneta čita datum.',
      },
      {
        question: 'Šta s računima iz drugih zemalja?',
        answer:
          'Koristi OCR na odštampanom računu i provjeri rezultat: zavisi od kvaliteta fotografije, jezika i rasporeda teksta. To važi i za račune iz Federacije BiH.',
      },
      {
        question: 'Mogu li podijeliti račun po stavkama?',
        answer:
          'Ne. Račun se dodaje kao jedan trošak, koji možeš podijeliti na jednake dijelove, procentualno, tačnim iznosima ili po udjelima.',
      },
    ],
    cta: {
      title: 'Skeniraj sljedeći račun',
      body: 'Preuzmi Trevvy; skeniranje dobijaš uz Premium i uz Trip Pass.',
    },
  },
  ru: {
    meta: {
      title: 'Сканируйте фискальные чеки и делите расходы | Trevvy',
      description:
        'Сканируйте фискальный QR-код чеков из Хорватии, Черногории, Сербии, Республики Сербской и Словении или используйте OCR. Premium или Trip Pass.',
    },
    nav: 'Сканирование чеков',
    eyebrow: 'Сканирование чеков',
    title: 'От чека до расхода за секунды',
    intro:
      'Отсканируйте фискальный QR-код чека, и Trevvy заполнит расход: сумму, дату и валюту, в зависимости от страны. Для других чеков OCR читает напечатанный текст. Сканирование входит в Premium и в Trip Pass.',
    steps: [
      { title: 'Откройте сканер', description: 'В поездке откройте сканер чеков.' },
      {
        title: 'Отсканируйте код',
        description: 'Наведите камеру на фискальный QR-код или сфотографируйте напечатанный чек для OCR.',
      },
      {
        title: 'Проверьте и сохраните',
        description: 'Проверьте сумму, валюту и дату, выберите, кто делит расход, и сохраните его.',
      },
    ],
    countries: {
      title: 'Поддерживаемые страны',
      intro: 'Что читается из фискального QR-кода, зависит от страны.',
      caption: 'Фискальные QR-чеки по странам',
      country: 'Страна',
      details: 'Что заполняется',
    },
    mediaAlt: 'Приложение Trevvy — форма нового расхода',
    limits: [
      'Сканирование — функция Premium; Trip Pass открывает его для одной поездки.',
      'В Словении в QR-коде нет суммы, поэтому её вводите вы.',
      'Название магазина или компании добавляется, когда вы в сети.',
      'OCR работает с напечатанными чеками из любой страны, но результат зависит от фото, языка и вёрстки чека.',
      'Всегда проверяйте сумму, валюту и дату перед сохранением.',
      'Чек становится одним расходом; делить его по позициям нельзя.',
    ],
    faq: [
      {
        question: 'Сканирование чеков бесплатное?',
        answer:
          'Нет. Оно входит в Premium, а Trip Pass открывает его для одной поездки. Вводить и делить расходы вручную можно бесплатно.',
      },
      {
        question: 'Сканирование работает без интернета?',
        answer:
          'В Хорватии и Черногории — да. В Сербии и Республике Сербской сумма, дата и валюта читаются без интернета, а название магазина добавляется в сети. В Словении без интернета читается дата.',
      },
      {
        question: 'А чеки из других стран?',
        answer: 'Используйте OCR для напечатанного чека и проверьте результат: он зависит от качества фото, языка и вёрстки.',
      },
      {
        question: 'Можно разделить чек по позициям?',
        answer: 'Нет. Чек добавляется как один расход, который можно разделить поровну, в процентах, точными суммами или по долям.',
      },
    ],
    cta: {
      title: 'Отсканируйте следующий чек',
      body: 'Установите Trevvy; сканирование входит в Premium и в Trip Pass.',
    },
  },
  de: {
    meta: {
      title: 'Kassenbelege scannen und Kosten teilen | Trevvy',
      description:
        'Scanne den Fiskal-QR-Code auf Belegen aus Kroatien, Montenegro, Serbien, der Republika Srpska und Slowenien oder nutze OCR. Premium oder Trip Pass.',
    },
    nav: 'Belege scannen',
    eyebrow: 'Belege scannen',
    title: 'Vom Beleg zur Ausgabe in Sekunden',
    intro:
      'Scanne den Fiskal-QR-Code auf einem Beleg, und Trevvy füllt die Ausgabe aus: Betrag, Datum und Währung, je nach Land. Bei anderen Belegen liest OCR den gedruckten Text. Scannen gehört zu Premium und zum Trip Pass.',
    steps: [
      { title: 'Scanner öffnen', description: 'Öffne in der Reise den Belegscanner.' },
      {
        title: 'Code scannen',
        description: 'Richte die Kamera auf den Fiskal-QR-Code oder fotografiere einen gedruckten Beleg für OCR.',
      },
      {
        title: 'Prüfen und speichern',
        description: 'Prüfe Betrag, Währung und Datum, wähle, wer die Ausgabe teilt, und speichere sie.',
      },
    ],
    countries: {
      title: 'Unterstützte Länder',
      intro: 'Was aus dem Fiskal-QR-Code gelesen wird, hängt vom Land ab.',
      caption: 'Fiskal-QR-Belege nach Land',
      country: 'Land',
      details: 'Was ausgefüllt wird',
    },
    mediaAlt: 'Trevvy App – Formular für eine neue Ausgabe',
    limits: [
      'Scannen ist eine Premium-Funktion; ein Trip Pass schaltet es für eine Reise frei.',
      'In Slowenien enthält der QR-Code keinen Betrag, du trägst ihn selbst ein.',
      'Geschäfts- und Firmennamen kommen dazu, wenn du online bist.',
      'OCR funktioniert mit gedruckten Belegen aus jedem Land, das Ergebnis hängt aber von Foto, Sprache und Layout ab.',
      'Prüfe Betrag, Währung und Datum immer vor dem Speichern.',
      'Ein Beleg wird zu einer Ausgabe; eine Aufteilung nach Positionen gibt es nicht.',
    ],
    faq: [
      {
        question: 'Ist das Scannen kostenlos?',
        answer:
          'Nein. Es gehört zu Premium, ein Trip Pass schaltet es für eine Reise frei. Ausgaben von Hand erfassen und teilen ist kostenlos.',
      },
      {
        question: 'Funktioniert das Scannen offline?',
        answer:
          'In Kroatien und Montenegro ja. In Serbien und der Republika Srpska werden Betrag, Datum und Währung offline gelesen, der Geschäftsname kommt online dazu. In Slowenien wird offline das Datum gelesen.',
      },
      {
        question: 'Und Belege aus anderen Ländern?',
        answer: 'Nutze OCR für den gedruckten Beleg und prüfe das Ergebnis: Es hängt von Fotoqualität, Sprache und Layout ab.',
      },
      {
        question: 'Kann ich einen Beleg nach Positionen aufteilen?',
        answer:
          'Nein. Der Beleg wird als eine Ausgabe erfasst, die du gleichmäßig, nach Prozent, nach festen Beträgen oder nach Anteilen aufteilen kannst.',
      },
    ],
    cta: {
      title: 'Scanne deinen nächsten Beleg',
      body: 'Lade Trevvy; Scannen gibt es mit Premium und mit dem Trip Pass.',
    },
  },
  es: {
    meta: {
      title: 'Escanea tickets fiscales y divide el gasto | Trevvy',
      description:
        'Escanea el código QR fiscal de tickets de Croacia, Montenegro, Serbia, la República Srpska y Eslovenia, o usa OCR. Premium o Trip Pass.',
    },
    nav: 'Escanear tickets',
    eyebrow: 'Escaneo de tickets',
    title: 'Del ticket al gasto en segundos',
    intro:
      'Escanea el código QR fiscal de un ticket y Trevvy rellena el gasto: importe, fecha y moneda, según el país. Para otros tickets, el OCR lee el texto impreso. El escaneo forma parte de Premium y del Trip Pass.',
    steps: [
      { title: 'Abre el escáner', description: 'Dentro del viaje, abre el escáner de tickets.' },
      {
        title: 'Escanea el código',
        description: 'Apunta la cámara al código QR fiscal o haz una foto de un ticket impreso para el OCR.',
      },
      {
        title: 'Revisa y guarda',
        description: 'Revisa el importe, la moneda y la fecha, elige quién comparte el gasto y guárdalo.',
      },
    ],
    countries: {
      title: 'Países compatibles',
      intro: 'Lo que se lee del código QR fiscal depende del país.',
      caption: 'Tickets con QR fiscal por país',
      country: 'País',
      details: 'Qué se rellena',
    },
    mediaAlt: 'App Trevvy: formulario de un gasto nuevo',
    limits: [
      'El escaneo es una función Premium; un Trip Pass lo desbloquea para un viaje.',
      'En Eslovenia el código QR no incluye el importe, así que lo escribes tú.',
      'El nombre de la tienda o empresa se añade cuando tienes conexión.',
      'El OCR funciona con tickets impresos de cualquier país, pero el resultado depende de la foto, el idioma y el formato.',
      'Revisa siempre el importe, la moneda y la fecha antes de guardar.',
      'Un ticket se convierte en un gasto; no se puede dividir por artículos.',
    ],
    faq: [
      {
        question: '¿El escaneo de tickets es gratis?',
        answer:
          'No. Forma parte de Premium, y un Trip Pass lo desbloquea para un viaje. Registrar y dividir gastos a mano es gratis.',
      },
      {
        question: '¿El escaneo funciona sin conexión?',
        answer:
          'En Croacia y Montenegro, sí. En Serbia y la República Srpska el importe, la fecha y la moneda se leen sin conexión y el nombre de la tienda se añade con conexión. En Eslovenia se lee la fecha sin conexión.',
      },
      {
        question: '¿Y los tickets de otros países?',
        answer: 'Usa el OCR con el ticket impreso y revisa el resultado: depende de la calidad de la foto, el idioma y el formato.',
      },
      {
        question: '¿Puedo dividir un ticket por artículos?',
        answer:
          'No. El ticket se añade como un gasto, que puedes dividir a partes iguales, por porcentajes, por importes exactos o por partes.',
      },
    ],
    cta: {
      title: 'Escanea tu próximo ticket',
      body: 'Descarga Trevvy; el escaneo viene con Premium y con el Trip Pass.',
    },
  },
}
