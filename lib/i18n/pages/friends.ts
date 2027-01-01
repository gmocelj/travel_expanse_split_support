// /<lang>/friends-without-app/ (GTM W3). Facts: guest link design 05a, T14,
// T16, T22, T23 in the Trevvy repo. The free link length is a server setting
// (guest_link_free_days), so the texts say "a limited time", never a number.
import { MAX_FREE_SHARED_TRIPS } from '../../pricing.ts'
import type { Locale } from '../config.ts'
import type { FriendsPageTexts } from './types.ts'

export const friendsTexts: Record<Locale, FriendsPageTexts> = {
  en: {
    meta: {
      title: "Split costs: your friends don't need the app | Trevvy",
      description:
        'Send a guest link: friends see the balances, add expenses and mark payments in their browser, with no app and no account.',
    },
    nav: 'Friends without the app',
    eyebrow: 'Guest link',
    title: "Your friends don't need the app",
    intro:
      'You keep the trip in Trevvy, your friends get a link. In their browser they see who owes whom, add an expense and mark a payment, without installing anything or creating an account.',
    steps: [
      {
        title: 'Share the trip',
        description: 'In the app, share the trip and create a guest link. Sharing needs a free Trevvy account.',
      },
      {
        title: 'Send the link',
        description: 'Paste it into WhatsApp, Viber or any chat. Anyone with the link opens the trip in a browser.',
      },
      {
        title: 'Everyone sees the same',
        description: 'Expenses and payments added from the link reach the app, and the balances update for everyone.',
      },
    ],
    see: {
      title: 'What your friends see',
      items: [
        "The trip's name, its currency and the participants' names",
        'The balances and the suggested payments',
        'The list of expenses and who paid',
        'A form to add an expense, split equally in the trip currency',
        'A button to mark a suggested payment as paid',
      ],
    },
    mediaAlt: 'Guest page of a trip in the browser – balances and payments',
    limits: [
      'A free guest link is valid for a limited time. With Premium you choose a longer one (up to 90 days); with a Trip Pass the link lasts as long as the pass.',
      'You can turn the link off or replace it with a new one at any time in the app.',
      "Anyone with the link sees the participants' names and the trip's expenses, so send it to your group and no one else.",
      'Guests add expenses split equally in the trip currency. They cannot edit or delete expenses; you can, in the app.',
      'The organiser needs the app and an account to share the trip.',
    ],
    faq: [
      {
        question: 'Do my friends need to install anything?',
        answer: 'No. They open the link in any browser on a phone or computer. No app, no account, no sign-up.',
      },
      {
        question: 'How long does the guest link work?',
        answer:
          'A free link works for a limited time; the app shows the exact date when you create it. With Premium you choose up to 90 days, with a Trip Pass the link lasts as long as the pass. You can turn it off earlier.',
      },
      {
        question: 'Do guests pay anything?',
        answer: `No. Guests never pay. Sharing is free for up to ${MAX_FREE_SHARED_TRIPS} trips at a time; for more you need Premium or a Trip Pass for that trip.`,
      },
      {
        question: "What can't guests do?",
        answer:
          'They cannot edit or delete expenses, change the trip, add participants, or pick another currency or split. That stays in the app.',
      },
    ],
    cta: {
      title: 'Try it on your next trip',
      body: 'Get Trevvy, create a trip and send your friends the link.',
    },
  },
  sr: {
    meta: {
      title: 'Podela troškova: prijateljima ne treba aplikacija | Trevvy',
      description:
        'Pošalji link za goste: društvo u pregledaču vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez naloga.',
    },
    nav: 'Prijatelji bez aplikacije',
    eyebrow: 'Link za goste',
    title: 'Prijateljima ne treba aplikacija',
    intro:
      'Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ link. U pregledaču vide ko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez pravljenja naloga.',
    steps: [
      {
        title: 'Podeli putovanje',
        description: 'U aplikaciji podeli putovanje i napravi link za goste. Za deljenje ti treba besplatan Trevvy nalog.',
      },
      {
        title: 'Pošalji link',
        description: 'Nalepi ga u Viber, WhatsApp ili bilo koji čet. Ko ima link, otvara putovanje u pregledaču.',
      },
      {
        title: 'Svi vide isto',
        description: 'Troškovi i uplate upisani preko linka stižu u aplikaciju, a stanje se osvežava za sve.',
      },
    ],
    see: {
      title: 'Šta tvoji prijatelji vide',
      items: [
        'Naziv putovanja, valutu i imena učesnika',
        'Stanje i predložene uplate',
        'Spisak troškova i ko je platio',
        'Formu za novi trošak, podeljen na jednake delove u valuti putovanja',
        'Dugme da predloženu uplatu označe kao plaćenu',
      ],
    },
    mediaAlt: 'Stranica za goste u pregledaču – stanja i uplate putovanja',
    limits: [
      'Besplatan link za goste važi ograničeno vreme. Sa Premiumom biraš duže trajanje (do 90 dana), a sa Trip Passom link važi dok traje pass.',
      'Link možeš da isključiš ili zameniš novim kad god hoćeš, u aplikaciji.',
      'Ko ima link, vidi imena učesnika i troškove putovanja, zato ga šalji samo svom društvu.',
      'Gosti dodaju troškove podeljene na jednake delove u valuti putovanja. Ne mogu da menjaju ni brišu troškove; ti možeš, u aplikaciji.',
      'Organizatoru trebaju aplikacija i nalog za deljenje putovanja.',
    ],
    faq: [
      {
        question: 'Da li prijatelji moraju nešto da instaliraju?',
        answer: 'Ne. Link otvaraju u bilo kom pregledaču na telefonu ili računaru. Bez aplikacije, bez naloga, bez registracije.',
      },
      {
        question: 'Koliko dugo link važi?',
        answer:
          'Besplatan link važi ograničeno vreme, a tačan datum vidiš u aplikaciji kad ga napraviš. Sa Premiumom biraš do 90 dana, a sa Trip Passom link važi dok traje pass. Možeš da ga isključiš i ranije.',
      },
      {
        question: 'Da li gosti nešto plaćaju?',
        answer: `Ne. Gosti nikad ne plaćaju. Deljenje je besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja istovremeno; za više ti treba Premium ili Trip Pass za to putovanje.`,
      },
      {
        question: 'Šta gosti ne mogu?',
        answer:
          'Ne mogu da menjaju ni brišu troškove, menjaju putovanje, dodaju učesnike, niti da biraju drugu valutu ili drugačiju podelu. To ostaje u aplikaciji.',
      },
    ],
    cta: {
      title: 'Probaj na sledećem putovanju',
      body: 'Preuzmi Trevvy, napravi putovanje i pošalji društvu link.',
    },
  },
  hr: {
    meta: {
      title: 'Podjela troškova: prijateljima ne treba aplikacija | Trevvy',
      description:
        'Pošalji poveznicu za goste: društvo u pregledniku vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez korisničkog računa.',
    },
    nav: 'Prijatelji bez aplikacije',
    eyebrow: 'Poveznica za goste',
    title: 'Prijateljima ne treba aplikacija',
    intro:
      'Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ poveznicu. U pregledniku vide tko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez otvaranja korisničkog računa.',
    steps: [
      {
        title: 'Podijeli putovanje',
        description:
          'U aplikaciji podijeli putovanje i izradi poveznicu za goste. Za dijeljenje ti treba besplatan Trevvy korisnički račun.',
      },
      {
        title: 'Pošalji poveznicu',
        description: 'Zalijepi je u WhatsApp, Viber ili bilo koji chat. Tko ima poveznicu, otvara putovanje u pregledniku.',
      },
      {
        title: 'Svi vide isto',
        description: 'Troškovi i uplate upisani preko poveznice stižu u aplikaciju, a stanje se osvježava za sve.',
      },
    ],
    see: {
      title: 'Što tvoji prijatelji vide',
      items: [
        'Naziv putovanja, valutu i imena sudionika',
        'Stanje i predložene uplate',
        'Popis troškova i tko je platio',
        'Obrazac za novi trošak, podijeljen na jednake dijelove u valuti putovanja',
        'Gumb kojim predloženu uplatu označe kao plaćenu',
      ],
    },
    mediaAlt: 'Stranica za goste u pregledniku – stanja i uplate putovanja',
    limits: [
      'Besplatna poveznica za goste vrijedi ograničeno vrijeme. S Premiumom biraš dulje trajanje (do 90 dana), a s Trip Passom poveznica vrijedi dok traje pass.',
      'Poveznicu možeš isključiti ili zamijeniti novom kad god želiš, u aplikaciji.',
      'Tko ima poveznicu, vidi imena sudionika i troškove putovanja, zato je šalji samo svom društvu.',
      'Gosti dodaju troškove podijeljene na jednake dijelove u valuti putovanja. Ne mogu mijenjati ni brisati troškove; ti možeš, u aplikaciji.',
      'Organizatoru trebaju aplikacija i korisnički račun za dijeljenje putovanja.',
    ],
    faq: [
      {
        question: 'Moraju li prijatelji nešto instalirati?',
        answer:
          'Ne. Poveznicu otvaraju u bilo kojem pregledniku na mobitelu ili računalu. Bez aplikacije, bez korisničkog računa, bez registracije.',
      },
      {
        question: 'Koliko dugo poveznica vrijedi?',
        answer:
          'Besplatna poveznica vrijedi ograničeno vrijeme, a točan datum vidiš u aplikaciji kad je izradiš. S Premiumom biraš do 90 dana, a s Trip Passom poveznica vrijedi dok traje pass. Možeš je isključiti i ranije.',
      },
      {
        question: 'Plaćaju li gosti nešto?',
        answer: `Ne. Gosti nikad ne plaćaju. Dijeljenje je besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja istodobno; za više ti treba Premium ili Trip Pass za to putovanje.`,
      },
      {
        question: 'Što gosti ne mogu?',
        answer:
          'Ne mogu mijenjati ni brisati troškove, mijenjati putovanje, dodavati sudionike, niti birati drugu valutu ili drukčiju podjelu. To ostaje u aplikaciji.',
      },
    ],
    cta: {
      title: 'Isprobaj na sljedećem putovanju',
      body: 'Preuzmi Trevvy, izradi putovanje i pošalji društvu poveznicu.',
    },
  },
  bs: {
    meta: {
      title: 'Podjela troškova uz link, bez aplikacije | Trevvy',
      description:
        'Pošalji link za goste: društvo u pregledniku vidi stanje, upisuje troškove i označava uplate, bez aplikacije i bez naloga.',
    },
    nav: 'Prijatelji bez aplikacije',
    eyebrow: 'Link za goste',
    title: 'Prijateljima ne treba aplikacija',
    intro:
      'Putovanje vodiš u aplikaciji Trevvy, a društvu pošalješ link. U pregledniku vide ko kome duguje, upišu trošak i označe uplatu, bez instaliranja i bez pravljenja naloga.',
    steps: [
      {
        title: 'Podijeli putovanje',
        description: 'U aplikaciji podijeli putovanje i napravi link za goste. Za dijeljenje ti treba besplatan Trevvy nalog.',
      },
      {
        title: 'Pošalji link',
        description: 'Zalijepi ga u Viber, WhatsApp ili bilo koji chat. Ko ima link, otvara putovanje u pregledniku.',
      },
      {
        title: 'Svi vide isto',
        description: 'Troškovi i uplate upisani preko linka stižu u aplikaciju, a stanje se osvježava za sve.',
      },
    ],
    see: {
      title: 'Šta tvoji prijatelji vide',
      items: [
        'Naziv putovanja, valutu i imena učesnika',
        'Stanje i predložene uplate',
        'Spisak troškova i ko je platio',
        'Formular za novi trošak, podijeljen na jednake dijelove u valuti putovanja',
        'Dugme da predloženu uplatu označe kao plaćenu',
      ],
    },
    mediaAlt: 'Stranica za goste u pregledniku – stanja i uplate putovanja',
    limits: [
      'Besplatan link za goste važi ograničeno vrijeme. S Premiumom biraš duže trajanje (do 90 dana), a s Trip Passom link važi dok traje pass.',
      'Link možeš isključiti ili zamijeniti novim kad god želiš, u aplikaciji.',
      'Ko ima link, vidi imena učesnika i troškove putovanja, zato ga šalji samo svom društvu.',
      'Gosti dodaju troškove podijeljene na jednake dijelove u valuti putovanja. Ne mogu mijenjati ni brisati troškove; ti možeš, u aplikaciji.',
      'Organizatoru trebaju aplikacija i nalog za dijeljenje putovanja.',
    ],
    faq: [
      {
        question: 'Moraju li prijatelji nešto instalirati?',
        answer: 'Ne. Link otvaraju u bilo kojem pregledniku na telefonu ili računaru. Bez aplikacije, bez naloga, bez registracije.',
      },
      {
        question: 'Koliko dugo link važi?',
        answer:
          'Besplatan link važi ograničeno vrijeme, a tačan datum vidiš u aplikaciji kad ga napraviš. S Premiumom biraš do 90 dana, a s Trip Passom link važi dok traje pass. Možeš ga isključiti i ranije.',
      },
      {
        question: 'Plaćaju li gosti nešto?',
        answer: `Ne. Gosti nikad ne plaćaju. Dijeljenje je besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja istovremeno; za više ti treba Premium ili Trip Pass za to putovanje.`,
      },
      {
        question: 'Šta gosti ne mogu?',
        answer:
          'Ne mogu mijenjati ni brisati troškove, mijenjati putovanje, dodavati učesnike, niti birati drugu valutu ili drugačiju podjelu. To ostaje u aplikaciji.',
      },
    ],
    cta: {
      title: 'Probaj na sljedećem putovanju',
      body: 'Preuzmi Trevvy, napravi putovanje i pošalji društvu link.',
    },
  },
  ru: {
    meta: {
      title: 'Расходы в компании: друзьям не нужно приложение | Trevvy',
      description:
        'Отправьте гостевую ссылку: друзья в браузере видят баланс, добавляют расходы и отмечают платежи без приложения и аккаунта.',
    },
    nav: 'Друзья без приложения',
    eyebrow: 'Гостевая ссылка',
    title: 'Друзьям не нужно приложение',
    intro:
      'Вы ведёте поездку в Trevvy, а друзья получают ссылку. В браузере они видят, кто кому должен, добавляют расход и отмечают платёж, ничего не устанавливая и не создавая аккаунт.',
    steps: [
      {
        title: 'Поделитесь поездкой',
        description: 'В приложении поделитесь поездкой и создайте гостевую ссылку. Для этого нужен бесплатный аккаунт Trevvy.',
      },
      {
        title: 'Отправьте ссылку',
        description: 'Вставьте её в Telegram, WhatsApp или любой чат. У кого есть ссылка, тот открывает поездку в браузере.',
      },
      {
        title: 'Все видят одно и то же',
        description: 'Расходы и платежи, добавленные по ссылке, приходят в приложение, а баланс обновляется у всех.',
      },
    ],
    see: {
      title: 'Что видят друзья',
      items: [
        'Название поездки, валюту и имена участников',
        'Баланс и предложенные платежи',
        'Список расходов и кто платил',
        'Форму нового расхода, который делится поровну в валюте поездки',
        'Кнопку, чтобы отметить предложенный платёж как оплаченный',
      ],
    },
    mediaAlt: 'Гостевая страница поездки в браузере — балансы и платежи',
    limits: [
      'Бесплатная гостевая ссылка действует ограниченное время. С Premium можно выбрать срок дольше (до 90 дней), а с Trip Pass ссылка действует, пока действует пропуск.',
      'Ссылку можно в любой момент отключить или заменить новой в приложении.',
      'У кого есть ссылка, тот видит имена участников и расходы поездки, поэтому отправляйте её своей компании и никому больше.',
      'Гости добавляют расходы, которые делятся поровну в валюте поездки. Изменять и удалять расходы они не могут; вы можете, в приложении.',
      'Организатору нужны приложение и аккаунт, чтобы поделиться поездкой.',
    ],
    faq: [
      {
        question: 'Друзьям нужно что-то устанавливать?',
        answer: 'Нет. Они открывают ссылку в любом браузере на телефоне или компьютере. Без приложения, без аккаунта, без регистрации.',
      },
      {
        question: 'Сколько действует ссылка?',
        answer:
          'Бесплатная ссылка действует ограниченное время; точную дату вы увидите в приложении, когда создадите её. С Premium можно выбрать до 90 дней, с Trip Pass ссылка действует, пока действует пропуск. Отключить её можно и раньше.',
      },
      {
        question: 'Гости что-нибудь платят?',
        answer: `Нет. Гости никогда не платят. Совместные поездки бесплатны: до ${MAX_FREE_SHARED_TRIPS} поездок одновременно; для большего нужен Premium или Trip Pass для этой поездки.`,
      },
      {
        question: 'Чего гости не могут?',
        answer:
          'Изменять и удалять расходы, менять поездку, добавлять участников, выбирать другую валюту или другой способ деления. Это делается в приложении.',
      },
    ],
    cta: {
      title: 'Попробуйте в следующей поездке',
      body: 'Установите Trevvy, создайте поездку и отправьте друзьям ссылку.',
    },
  },
  de: {
    meta: {
      title: 'Kosten teilen: Freunde brauchen keine App | Trevvy',
      description:
        'Schick einen Gast-Link: Freunde sehen den Stand im Browser, tragen Ausgaben ein und markieren Zahlungen, ohne App und ohne Konto.',
    },
    nav: 'Freunde ohne App',
    eyebrow: 'Gast-Link',
    title: 'Deine Freunde brauchen keine App',
    intro:
      'Du führst die Reise in Trevvy, deine Freunde bekommen einen Link. Im Browser sehen sie, wer wem was schuldet, tragen eine Ausgabe ein und markieren eine Zahlung, ohne Installation und ohne Konto.',
    steps: [
      {
        title: 'Reise teilen',
        description: 'Teile die Reise in der App und erstelle einen Gast-Link. Zum Teilen brauchst du ein kostenloses Trevvy-Konto.',
      },
      {
        title: 'Link schicken',
        description: 'Füg ihn in WhatsApp, Signal oder einen anderen Chat ein. Wer den Link hat, öffnet die Reise im Browser.',
      },
      {
        title: 'Alle sehen dasselbe',
        description: 'Ausgaben und Zahlungen über den Link kommen in der App an, und der Stand wird für alle aktualisiert.',
      },
    ],
    see: {
      title: 'Was deine Freunde sehen',
      items: [
        'Name der Reise, Währung und die Namen der Teilnehmer',
        'Den Stand und die vorgeschlagenen Zahlungen',
        'Die Liste der Ausgaben und wer bezahlt hat',
        'Ein Formular für eine neue Ausgabe, gleichmäßig aufgeteilt in der Reisewährung',
        'Einen Button, um eine vorgeschlagene Zahlung als bezahlt zu markieren',
      ],
    },
    mediaAlt: 'Gastseite einer Reise im Browser – Salden und Zahlungen',
    limits: [
      'Ein kostenloser Gast-Link gilt für eine begrenzte Zeit. Mit Premium wählst du eine längere Dauer (bis zu 90 Tage), mit einem Trip Pass gilt der Link, solange der Pass läuft.',
      'Du kannst den Link in der App jederzeit abschalten oder durch einen neuen ersetzen.',
      'Wer den Link hat, sieht die Namen der Teilnehmer und die Ausgaben der Reise. Schick ihn also nur an deine Gruppe.',
      'Gäste tragen Ausgaben gleichmäßig aufgeteilt in der Reisewährung ein. Sie können keine Ausgaben ändern oder löschen; das geht in der App.',
      'Wer organisiert, braucht die App und ein Konto, um die Reise zu teilen.',
    ],
    faq: [
      {
        question: 'Müssen meine Freunde etwas installieren?',
        answer: 'Nein. Sie öffnen den Link in jedem Browser auf Handy oder Computer. Keine App, kein Konto, keine Registrierung.',
      },
      {
        question: 'Wie lange gilt der Gast-Link?',
        answer:
          'Ein kostenloser Link gilt für eine begrenzte Zeit; das genaue Datum siehst du in der App, wenn du ihn erstellst. Mit Premium wählst du bis zu 90 Tage, mit einem Trip Pass gilt er, solange der Pass läuft. Du kannst ihn auch früher abschalten.',
      },
      {
        question: 'Zahlen Gäste etwas?',
        answer: `Nein. Gäste zahlen nie. Teilen ist für bis zu ${MAX_FREE_SHARED_TRIPS} Reisen gleichzeitig kostenlos; für mehr brauchst du Premium oder einen Trip Pass für diese Reise.`,
      },
      {
        question: 'Was können Gäste nicht?',
        answer:
          'Sie können keine Ausgaben ändern oder löschen, die Reise nicht bearbeiten, keine Teilnehmer hinzufügen und keine andere Währung oder Aufteilung wählen. Das bleibt in der App.',
      },
    ],
    cta: {
      title: 'Probier es auf der nächsten Reise',
      body: 'Lade Trevvy, leg eine Reise an und schick deinen Freunden den Link.',
    },
  },
  es: {
    meta: {
      title: 'Gastos en grupo: tus amigos no necesitan la app | Trevvy',
      description:
        'Envía un enlace para invitados: tus amigos ven el saldo, añaden gastos y marcan pagos desde el navegador, sin app y sin cuenta.',
    },
    nav: 'Amigos sin la app',
    eyebrow: 'Enlace para invitados',
    title: 'Tus amigos no necesitan la app',
    intro:
      'Tú llevas el viaje en Trevvy y tus amigos reciben un enlace. En el navegador ven quién debe a quién, añaden un gasto y marcan un pago, sin instalar nada y sin crear una cuenta.',
    steps: [
      {
        title: 'Comparte el viaje',
        description: 'En la app, comparte el viaje y crea un enlace para invitados. Para compartir necesitas una cuenta gratuita de Trevvy.',
      },
      {
        title: 'Envía el enlace',
        description: 'Pégalo en WhatsApp, Telegram o cualquier chat. Quien tenga el enlace abre el viaje en el navegador.',
      },
      {
        title: 'Todos ven lo mismo',
        description: 'Los gastos y pagos añadidos desde el enlace llegan a la app y el saldo se actualiza para todos.',
      },
    ],
    see: {
      title: 'Lo que ven tus amigos',
      items: [
        'El nombre del viaje, la moneda y los nombres de los participantes',
        'El saldo y los pagos sugeridos',
        'La lista de gastos y quién pagó',
        'Un formulario para añadir un gasto, dividido a partes iguales en la moneda del viaje',
        'Un botón para marcar un pago sugerido como pagado',
      ],
    },
    mediaAlt: 'Página de invitados en el navegador: saldos y pagos de un viaje',
    limits: [
      'Un enlace gratuito para invitados es válido durante un tiempo limitado. Con Premium eliges una duración mayor (hasta 90 días) y con un Trip Pass dura lo mismo que el pase.',
      'Puedes desactivar el enlace o cambiarlo por uno nuevo cuando quieras, desde la app.',
      'Quien tenga el enlace ve los nombres de los participantes y los gastos del viaje, así que envíalo a tu grupo y a nadie más.',
      'Los invitados añaden gastos divididos a partes iguales en la moneda del viaje. No pueden editar ni borrar gastos; tú sí, en la app.',
      'Quien organiza necesita la app y una cuenta para compartir el viaje.',
    ],
    faq: [
      {
        question: '¿Mis amigos tienen que instalar algo?',
        answer: 'No. Abren el enlace en cualquier navegador del móvil o del ordenador. Sin app, sin cuenta y sin registro.',
      },
      {
        question: '¿Cuánto dura el enlace?',
        answer:
          'Un enlace gratuito dura un tiempo limitado; la fecha exacta la ves en la app al crearlo. Con Premium eliges hasta 90 días y con un Trip Pass dura lo mismo que el pase. Puedes desactivarlo antes.',
      },
      {
        question: '¿Los invitados pagan algo?',
        answer: `No. Los invitados nunca pagan. Compartir es gratis para hasta ${MAX_FREE_SHARED_TRIPS} viajes a la vez; para más necesitas Premium o un Trip Pass para ese viaje.`,
      },
      {
        question: '¿Qué no pueden hacer los invitados?',
        answer:
          'No pueden editar ni borrar gastos, cambiar el viaje, añadir participantes ni elegir otra moneda u otra forma de dividir. Eso se hace en la app.',
      },
    ],
    cta: {
      title: 'Pruébalo en tu próximo viaje',
      body: 'Descarga Trevvy, crea un viaje y envía el enlace a tus amigos.',
    },
  },
}
