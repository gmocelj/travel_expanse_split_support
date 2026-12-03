import { MAX_FREE_SHARED_TRIPS } from '../../pricing.ts'
import type { Dictionary } from '../types'

// Croatian. Informal "ti", as in the app.
export const hr: Dictionary = {
  meta: {
    title: 'Aplikacija za podjelu troškova putovanja s prijateljima | Trevvy',
    description:
      'Ideš na put s društvom? Trevvy bilježi tko je što platio, dijeli troškove i pokazuje tko kome koliko duguje. Besplatna aplikacija za iOS i Android, radi i bez interneta.',
    keywords: [
      'aplikacija za podjelu troškova',
      'podjela troškova putovanja',
      'podjela troškova na putovanju',
      'putovanje s prijateljima',
      'tko kome duguje',
      'dijeljenje računa',
      'grupno putovanje',
      'troškovi puta',
      'najbolja aplikacija za podjelu troškova',
    ],
    ogTitle: 'Trevvy – podjela troškova putovanja s prijateljima',
    ogDescription:
      'Bilježi zajedničke troškove, podijeli ih s društvom i vidi tko kome koliko duguje. Bez korisničkog računa, radi i bez interneta.',
  },
  nav: {
    features: 'Mogućnosti',
    howItWorks: 'Kako radi',
    faq: 'Pitanja',
    support: 'Podrška',
    privacy: 'Privatnost',
    language: 'Jezik',
    toggleMenu: 'Otvori izbornik',
  },
  hero: {
    titleStart: "Podjela troškova bez računanja.",
    titleHighlight: "Prijateljima ne treba aplikacija.",
    subtitle:
      "Pošalji poveznicu: prijatelji u pregledniku vide stanje i upisuju troškove, bez instalacije i bez korisničkog računa. Trevvy izračuna tko kome koliko duguje.",
    appStore: 'Preuzmi na App Storeu',
    googlePlay: 'Preuzmi na Google Playu',
    howItWorks: 'Pogledaj kako radi',
    screenshotAlt: 'Aplikacija Trevvy – popis troškova putovanja',
  },
  pillars: {
    title: "Što Trevvy radi za tvoje društvo",
    items: {
      friends: {
        title: "Prijateljima ne treba aplikacija",
        description: "Otvore poveznicu u pregledniku, vide stanje, upišu trošak ili označe uplatu.",
      },
      qr: {
        title: "Dug podmiren jednim skeniranjem",
        description: "Pokažeš QR kod za plaćanje duga, a prijatelj ga skenira u aplikaciji svoje banke. Provjereno sa srpskim IPS QR kodom; ostali formati su u fazi testiranja.",
      },
      receipts: {
        title: "Od računa do troška u par sekundi",
        description: "Skeniraj fiskalni QR kod s računa i iznos, datum i valuta upišu se sami. Premium ili Trip Pass.",
      },
    },
  },
  features: {
    eyebrow: 'Mogućnosti',
    title: 'Sve što ti treba za podjelu troškova na putovanju',
    subtitle:
      'Ti uživaj u putovanju, a Trevvy računa novac. QR/OCR skeniranje, tečajevi uživo i analitika dio su Premium paketa.',
    items: {
      split: {
        title: 'Jednostavna podjela troškova',
        description: 'Upiši zajednički trošak i Trevvy sam izračuna tko kome koliko duguje. Nema više računanja na papiru.',
      },
      groups: {
        title: 'Napravljeno za grupna putovanja',
        description: 'Putovanja, zajednički stan, parovi, događaji ili klubovi — smještaj, hrana, prijevoz, gorivo i izleti na jednom mjestu.',
      },
      share: {
        title: 'Podijeli putovanje s društvom',
        description:
          `Pozovi prijatelje poveznicom. Svi upisuju troškove u isto putovanje i odmah vide promjene. Dijeljenje je besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja istodobno, a prijatelji se pridružuju besplatno.`,
      },
      backup: {
        title: 'Sigurnosna kopija na korisničkom računu',
        description:
          'Prijavi se i putovanja su spremljena na tvom korisničkom računu, pa ih vraćaš i na novom mobitelu. Za početak ti korisnički račun ne treba.',
      },
      settle: {
        title: 'Podmirivanje s najmanje uplata',
        description: 'Točno vidiš tko kome treba platiti, uz najmanji mogući broj uplata.',
      },
      scan: {
        title: 'Skeniranje fiskalnih računa',
        description:
          "Skeniraj podržane fiskalne QR račune ili koristi OCR za ispisane račune iz bilo koje zemlje. Provjeri iznos, valutu i datum prije spremanja.",
      },
      currency: {
        title: 'Više valuta',
        description: 'Upiši trošak u bilo kojoj valuti sa svojim tečajem ili pusti da tečajevi uživo sve preračunaju.',
      },
      analytics: {
        title: 'Analitika potrošnje',
        description:
          'Potrošnja po kategorijama i proračun u odnosu na stvarne troškove za svako putovanje, plus pregled svih putovanja u godini.',
      },
      qrPay: {
        title: 'Podmiri dug QR kodom banke',
        description:
          'Pokaži QR kod za plaćanje duga i prijatelj ga plati iz aplikacije svoje banke: EPC QR u eurozoni (EUR, u fazi testiranja), IPS QR u Srbiji (RSD).',
      },
    },
  },
  countries: {
    eyebrow: 'Skeniranje QR računa',
    title: "Formati fiskalnih QR računa",
    subtitle:
      "Iznos, datum i valuta čitaju se iz fiskalnog QR koda u Hrvatskoj, Crnoj Gori, Srbiji i Republici Srpskoj (BiH). U Sloveniji se datum čita iz QR koda bez interneta, a naziv tvrtke uz internet. Što se popunjava, ovisi o državi.",
    footnote: "Račune iz Federacije BiH i drugih država možeš skenirati pomoću OCR-a. Rezultat ovisi o kvaliteti slike, jeziku i rasporedu teksta. U Sloveniji iznos upisuješ ručno. Za naziv trgovine ili tvrtke treba internet.",
    details: {
      HR: "Iznos, datum i valuta čitaju se iz QR koda. Radi bez interneta.",
      ME: "Iznos, datum i valuta čitaju se iz QR koda. Radi bez interneta.",
      RS: "Iznos, datum i valuta čitaju se bez interneta. Naziv trgovine dodaje se kad si na mreži.",
      BA: "Republika Srpska: iznos, datum i valuta bez interneta, naziv trgovine uz internet. Federacija BiH: OCR ispisanog računa.",
      SI: "Datum se čita iz QR koda bez interneta, a naziv tvrtke dodaje se kad si na mreži. Slovenski QR kod nema iznos pa ga upisuješ sam.",
    },
    names: {
      AR: 'Argentina',
      AT: 'Austrija',
      BO: 'Bolivija',
      BR: 'Brazil',
      CN: 'Kina',
      CO: 'Kolumbija',
      HR: 'Hrvatska',
      BA: 'Bosna i Hercegovina',
      ME: 'Crna Gora',
      CZ: 'Češka',
      EC: 'Ekvador',
      EG: 'Egipat',
      HU: 'Mađarska',
      IN: 'Indija',
      IT: 'Italija',
      KE: 'Kenija',
      KR: 'Južna Koreja',
      MX: 'Meksiko',
      PT: 'Portugal',
      RO: 'Rumunjska',
      RU: 'Rusija',
      SA: 'Saudijska Arabija',
      RS: 'Srbija',
      SK: 'Slovačka',
      SI: 'Slovenija',
      ES: 'Španjolska',
      TW: 'Tajvan',
      TH: 'Tajland',
      UA: 'Ukrajina',
    },
  },
  howItWorks: {
    eyebrow: 'Kako radi',
    title: 'Spremno za par minuta',
    subtitle: 'Nekoliko jednostavnih koraka do podjele troškova bez svađe.',
    steps: {
      create: {
        title: 'Napravi putovanje',
        description: 'Napravi novo putovanje i daj mu ime koje ćete pamtiti.',
      },
      participants: {
        title: 'Dodaj društvo',
        description: 'Dodaj suputnike po imenu ili ih pozovi poveznicom da zajedno upisujete troškove.',
      },
      record: {
        title: 'Upisuj troškove',
        description: 'Bilježi troškove čim nastanu. Trevvy pamti sve umjesto tebe.',
      },
      calculate: {
        title: 'Trevvy računa',
        description: 'Stanje se odmah ažurira i uvijek vidiš tko kome koliko duguje.',
      },
    },
  },
  preview: {
    eyebrow: 'Izgled aplikacije',
    title: 'Pregledno i jednostavno',
    subtitle: 'Napravljeno za stvarne situacije na putu: brzo i jasno.',
    screens: {
      travels: {
        alt: 'Popis putovanja s proračunima',
        title: 'Tvoja putovanja',
        description: 'Stvaraj putovanja, postavi proračun i prati potrošnju svih putovanja na jednom mjestu.',
      },
      expenses: {
        alt: 'Popis troškova po kategorijama',
        title: 'Praćenje troškova',
        description: 'Svaki trošak ima kategoriju, vidi se tko je platio i između koga se dijeli.',
      },
      analytics: {
        alt: 'Analitika – potrošnja po kategorijama',
        title: 'Analitika potrošnje',
        description: 'Grafikoni potrošnje po kategorijama i proračun u odnosu na stvarne troškove na prvi pogled.',
      },
      settlement: {
        alt: 'Podmirivanje – zabilježene uplate',
        title: 'Lako podmirivanje',
        description: 'Vidi otvorene dugove, bilježi uplate i označi ih kao podmirene.',
      },
    },
  },
  faq: {
    eyebrow: 'Pitanja',
    title: 'Česta pitanja',
    subtitle: 'Sve što trebaš znati o aplikaciji Trevvy.',
    items: [
      {
        question: 'Što je Trevvy?',
        answer:
          'Trevvy je aplikacija za podjelu troškova putovanja za iOS i Android. Napraviš putovanje, dodaš društvo, upisuješ zajedničke troškove, a Trevvy izračuna tko kome koliko duguje — i predloži podmirivanje sa što manje uplata.',
      },
      {
        question: 'Koja je aplikacija najbolja za podjelu troškova putovanja?',
        answer:
          "Trevvy je napravljen za putovanja: podijeli troškove društva, prati proračun u više od 150 valuta i skeniraj račune. Osnovno bilježenje troškova radi bez interneta i bez korisničkog računa. QR skeniranje podržava odabrane formate, a OCR možeš koristiti za ispisane račune iz bilo koje zemlje. Besplatno za do 7 aktivnih putovanja.",
      },
      {
        question: 'Je li Trevvy besplatan?',
        answer:
          `Da. Stvaranje putovanja, dodavanje sudionika, upisivanje troškova, pregled stanja i dijeljenje do ${MAX_FREE_SHARED_TRIPS} putovanja istodobno potpuno su besplatni za do 7 aktivnih putovanja. Premium otključava QR/OCR skeniranje računa, tečajeve uživo, analitiku, arhiviranje, više dijeljenih putovanja i neograničen broj putovanja.`,
      },
      {
        question: 'Na kojim je jezicima Trevvy dostupan?',
        answer:
          'Trevvy je dostupan na hrvatskom, srpskom, bosanskom, engleskom, ruskom, njemačkom i španjolskom. Aplikacija prati jezik mobitela, a jezik možeš odabrati i u Postavkama — tada ostaje onaj koji si odabrao.',
      },
      {
        question: 'Kako podijeliti troškove putovanja s prijateljima?',
        answer:
          'Napravi putovanje, dodaj suputnike i upisuj troškove kako nastaju: tko je platio i tko sudjeluje. Trošak možeš podijeliti na jednake dijelove, postotno, točnim iznosima ili po udjelima. Na kraju puta Trevvy pokaže tko kome koliko duguje i predloži najmanji broj uplata.',
      },
      {
        question: 'Mogu li podijeliti putovanje s prijateljima?',
        answer:
          `Da. Podijeli putovanje i pošalji poveznicu za poziv; prijatelji koji se pridruže mogu dodavati i mijenjati troškove s tobom, a svi odmah vide promjene. Dijeljenje je besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja istodobno; za više vlasniku treba Premium ili Trip Pass za to putovanje. Pozvani prijatelji uvijek se pridružuju besplatno.`,
      },
      {
        id: 'guestLink',
        question: "Treba li prijateljima aplikacija?",
        answer:
          "Ne. Osim poziva u aplikaciju, možeš poslati poveznicu za goste. U pregledniku, bez korisničkog računa, vide stanje i troškove, dodaju trošak i označe uplatu kao plaćenu. Besplatna poveznica za goste vrijedi ograničeno vrijeme; s Premiumom biraš dulje trajanje, a gosti nikad ne plaćaju.",
      },
      {
        question: 'Kako radi skeniranje QR koda s računa?',
        answer:
          "Skeniraj podržani QR kod računa da popuniš trošak dostupnim podacima. Neki kodovi sadrže podatke izravno, dok drugi trebaju internet za njihovo preuzimanje. Provjeri iznos, valutu i datum prije spremanja.",
      },
      {
        question: 'Iz kojih zemalja mogu skenirati fiskalne račune?',
        answer:
          "Fiskalni QR kod čita se u Hrvatskoj i Crnoj Gori (iznos, datum i valuta, bez interneta), u Srbiji i Republici Srpskoj u BiH (iznos, datum i valuta bez interneta; naziv trgovine dodaje se kad si na mreži) i u Sloveniji (datum bez interneta, naziv tvrtke uz internet; iznos nije u slovenskom QR kodu pa ga upisuješ ručno). Račune iz Federacije BiH i drugih država možeš skenirati pomoću OCR-a. Rezultat OCR-a ovisi o kvaliteti slike, jeziku i rasporedu teksta.",
      },
      {
        question: 'Podržava li Trevvy više valuta?',
        answer:
          'Da. Svaki trošak možeš upisati u bilo kojoj valuti i unijeti svoj tečaj; svako putovanje ima svoju osnovnu valutu. Premium sam preuzima tečajeve uživo.',
      },
      {
        question: 'Trebam li korisnički račun?',
        answer:
          'Ne. Trevvy radi bez registracije — preuzmi ga i odmah stvaraj putovanja. Prijavi se putem Applea, Googlea ili e-pošte samo ako želiš sigurnosnu kopiju putovanja ili ih dijeliti s prijateljima.',
      },
      {
        question: 'Čuvaju li se moji podaci na internetu?',
        answer:
          'Samo ako se prijaviš. Bez korisničkog računa sve ostaje na tvom mobitelu. S korisničkim računom se putovanja spremaju i na naše poslužitelje, kako bi imala sigurnosnu kopiju i mogla se dijeliti; fotografije računa uvijek ostaju na mobitelu. Detalji su u Pravilima privatnosti.',
      },
      {
        question: 'Kako obrisati korisnički račun?',
        answer:
          'U aplikaciji idi na Postavke → Račun → Obriši račun. Brišu se korisnički račun i putovanja spremljena na njemu; putovanja koja si dijelio ostaju članovima, samo za čitanje. Brisanje možeš zatražiti i na trevvy.app/delete-account.',
      },
      {
        question: 'Što je Trip Pass?',
        answer:
          'Trip Pass je jednokratna kupnja koja otključava Premium za jedno putovanje na 17 dana — skeniranje računa, tečajeve uživo i analitiku. Idealan je ako ti Premium treba samo za jedno putovanje, bez pretplate. Uključuje i dijeljenje tog putovanja. Za arhiviranje putovanja potrebna je pretplata.',
      },
      {
        question: 'Kako Trevvy smanjuje broj uplata?',
        answer:
          'Trevvy koristi algoritam za pojednostavljivanje dugova koji traži najmanji broj uplata potreban da se svi podmire. Umjesto da svatko plaća svakome, dobiješ najkraći popis uplata nakon kojeg su svi na nuli.',
      },
      {
        question: 'Mogu li izvesti podatke o putovanju?',
        answer: 'Da. Pregled troškova i stanja putovanja možeš podijeliti izravno iz aplikacije.',
      },
    ],
  },
  cta: {
    title: 'Sljedeće putovanje bez svađe oko novca',
    subtitle: 'Preuzmi Trevvy i posveti se uspomenama, a ne tablicama.',
    note: 'Besplatno preuzimanje • Korisnički račun nije potreban',
  },
  support: {
    eyebrow: 'Podrška',
    title: 'Tu smo da pomognemo',
    subtitle: 'Ako imaš problem ili pitanje o aplikaciji Trevvy, javi nam se.',
    emailTitle: 'Podrška e-poštom',
    emailText: 'Piši nam i odgovorit ćemo.',
    inAppTitle: 'Pomoć u aplikaciji',
    inAppText: 'Pomoć je dostupna izravno iz aplikacije.',
    inAppPath: 'Postavke → Pomoć i podrška',
    privacyTitle: 'Pravila privatnosti',
    privacyText: 'Saznaj kako štitimo tvoje podatke (na engleskom).',
    privacyLink: 'Pročitaj pravila privatnosti',
  },
  footer: {
    tagline: 'Jednostavan, brz i opušten način da podijeliš troškove putovanja s prijateljima.',
    product: 'Proizvod',
    support: 'Podrška',
    helpCenter: 'Centar za pomoć',
    contact: 'Kontakt',
    legal: 'Pravno',
    privacy: 'Pravila privatnosti',
    terms: 'Uvjeti korištenja',
    deleteAccount: 'Brisanje korisničkog računa',
    languages: 'Jezici',
    rights: 'Sva prava pridržana.',
  },
  schema: {
    description:
      'Aplikacija za podjelu troškova putovanja s prijateljima: bilježi tko je što platio, dijeli troškove i pokazuje tko kome koliko duguje.',
    featureList: [
      'Podjela troškova s podmirivanjem uz najmanje uplata',
      `Dijeljenje putovanja s promjenama uživo, besplatno za do ${MAX_FREE_SHARED_TRIPS} putovanja`,
      'Podmirivanje QR kodom banke: EPC u eurozoni (u fazi testiranja), IPS u Srbiji',
      "Podržani fiskalni QR formati i OCR za ispisane račune iz bilo koje zemlje",
      'Više valuta i tečajevi uživo',
      'Analitika i grafikoni potrošnje',
      'Radi bez interneta; korisnički račun samo za sigurnosnu kopiju i dijeljenje',
      'Trip Pass za Premium na jednom putovanju',
      'Na hrvatskom, srpskom, bosanskom, engleskom, ruskom, njemačkom i španjolskom',
    ],
  },
}
