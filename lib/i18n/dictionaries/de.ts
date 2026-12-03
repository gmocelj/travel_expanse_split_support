import { MAX_FREE_SHARED_TRIPS } from '../../pricing.ts'
import type { Dictionary } from '../types'

// German. Informal "du", as in the app.
export const de: Dictionary = {
  meta: {
    title: 'Reisekosten mit Freunden teilen – die App für Gruppenreisen | Trevvy',
    description:
      'Gemeinsam verreisen? Trevvy hält fest, wer was bezahlt hat, teilt die Kosten auf und zeigt, wer wem wie viel schuldet. Kostenlos für iOS und Android, funktioniert auch offline.',
    keywords: [
      'Reisekosten teilen App',
      'Kosten teilen Gruppenreise',
      'Urlaubskosten aufteilen',
      'Gruppenkasse App',
      'wer schuldet wem',
      'Rechnung teilen',
      'Reisebudget App',
      'beste App zum Kosten teilen',
    ],
    ogTitle: 'Trevvy – Reisekosten mit Freunden teilen',
    ogDescription:
      'Gemeinsame Ausgaben erfassen, mit Freunden teilen und sehen, wer wem wie viel schuldet. Ohne Konto, funktioniert offline.',
  },
  nav: {
    features: 'Funktionen',
    howItWorks: "So funktioniert's",
    faq: 'FAQ',
    support: 'Support',
    privacy: 'Datenschutz',
    language: 'Sprache',
    toggleMenu: 'Menü öffnen',
  },
  hero: {
    titleStart: "Gruppenkosten teilen.",
    titleHighlight: "Freunde brauchen keine App.",
    subtitle:
      "Ein Link genügt: Freunde sehen den Stand und tragen Ausgaben im Browser ein, ohne App und ohne Konto. Trevvy rechnet aus, wer wem was schuldet.",
    appStore: 'Laden im App Store',
    googlePlay: 'Jetzt bei Google Play',
    howItWorks: "So funktioniert's",
    screenshotAlt: 'Trevvy App – Ausgabenliste einer Reise',
  },
  pillars: {
    title: "Was Trevvy für eure Gruppe tut",
    items: {
      friends: {
        title: "Freunde brauchen keine App",
        description: "Sie öffnen einen Link im Browser, sehen den Stand, tragen eine Ausgabe ein oder markieren eine Zahlung.",
      },
      qr: {
        title: "Zurückzahlen mit einem Scan",
        description: "Zeig einen Zahlungs-QR-Code für eine Schuld, dein Freund scannt ihn in der Banking-App. Mit dem serbischen IPS-QR getestet; weitere Formate werden getestet.",
      },
      receipts: {
        title: "Vom Beleg zur Ausgabe in Sekunden",
        description: "Scanne den Fiskal-QR-Code auf dem Beleg, Betrag, Datum und Währung werden eingetragen. Premium oder Trip Pass.",
      },
    },
  },
  features: {
    eyebrow: 'Funktionen',
    title: 'Alles, was du zum Kostenteilen auf Reisen brauchst',
    subtitle:
      'Genieß die Reise, Trevvy übernimmt das Rechnen. QR/OCR-Scan, Live-Wechselkurse und Statistiken sind Teil von Premium.',
    items: {
      split: {
        title: 'Kosten einfach teilen',
        description: 'Trag eine gemeinsame Ausgabe ein und Trevvy berechnet automatisch, wer wem wie viel schuldet.',
      },
      groups: {
        title: 'Gemacht für Gruppenreisen',
        description: 'Reisen, WG, Paare, Events oder Vereine — Unterkunft, Essen, Transport, Tanken und Ausflüge an einem Ort.',
      },
      share: {
        title: 'Reisen mit Freunden teilen',
        description:
          `Lade Freunde per Link ein. Alle tragen Ausgaben in dieselbe Reise ein und sehen Änderungen sofort. Teilen ist für bis zu ${MAX_FREE_SHARED_TRIPS} Reisen gleichzeitig kostenlos, und Freunde machen kostenlos mit.`,
      },
      backup: {
        title: 'Backup in deinem Konto',
        description:
          'Melde dich an und deine Reisen werden in deinem Konto gesichert — auch auf einem neuen Handy. Zum Start brauchst du kein Konto.',
      },
      settle: {
        title: 'Abrechnen mit wenigen Zahlungen',
        description: 'Du siehst genau, wer wem zahlen muss — mit so wenigen Zahlungen wie möglich.',
      },
      scan: {
        title: 'Belege scannen',
        description:
          "Scanne unterstützte Beleg-QR-Codes oder nutze OCR für gedruckte Belege aus jedem Land. Prüfe Betrag, Währung und Datum vor dem Speichern.",
      },
      currency: {
        title: 'Mehrere Währungen',
        description: 'Erfasse Ausgaben in jeder Währung mit eigenem Kurs oder nutze Live-Wechselkurse.',
      },
      analytics: {
        title: 'Ausgaben-Statistiken',
        description:
          'Ausgaben nach Kategorie und Budget im Vergleich zu den tatsächlichen Kosten für jede Reise, plus alle Reisen eines Jahres.',
      },
      qrPay: {
        title: 'Mit Bank-QR begleichen',
        description:
          'Zeig einen Zahlungs-QR-Code für eine Schuld, und deine Freunde zahlen ihn in ihrer Banking-App: EPC-QR (GiroCode) im Euroraum (EUR, wird getestet), IPS-QR in Serbien (RSD).',
      },
    },
  },
  countries: {
    eyebrow: 'QR-Beleg-Scan',
    title: "Formate für Fiskalbeleg-QR-Codes",
    subtitle:
      "Betrag, Datum und Währung werden in Kroatien, Montenegro, Serbien und der Republika Srpska (Bosnien und Herzegowina) aus dem Fiskal-QR-Code gelesen. In Slowenien liefert der QR-Code das Datum offline und den Firmennamen online. Was ausgefüllt wird, hängt vom Land ab.",
    footnote: "Belege aus der Föderation Bosnien und Herzegowina und aus anderen Ländern kannst du per OCR scannen. Ergebnisse hängen von Bildqualität, Sprache und Layout ab. In Slowenien gibst du den Betrag von Hand ein. Für Geschäfts- oder Firmennamen braucht es Internet.",
    details: {
      HR: "Betrag, Datum und Währung aus dem QR-Code. Funktioniert offline.",
      ME: "Betrag, Datum und Währung aus dem QR-Code. Funktioniert offline.",
      RS: "Betrag, Datum und Währung offline gelesen. Geschäftsname kommt dazu, wenn du online bist.",
      BA: "Republika Srpska: Betrag, Datum und Währung offline, Geschäftsname online. Föderation BiH: OCR des gedruckten Belegs.",
      SI: "Datum offline aus dem QR-Code gelesen; Firmenname kommt dazu, wenn du online bist. Der slowenische QR-Code enthält keinen Betrag, den gibst du selbst ein.",
    },
    names: {
      AR: 'Argentinien',
      AT: 'Österreich',
      BO: 'Bolivien',
      BR: 'Brasilien',
      CN: 'China',
      CO: 'Kolumbien',
      HR: 'Kroatien',
      BA: 'Bosnien und Herzegowina',
      ME: 'Montenegro',
      CZ: 'Tschechien',
      EC: 'Ecuador',
      EG: 'Ägypten',
      HU: 'Ungarn',
      IN: 'Indien',
      IT: 'Italien',
      KE: 'Kenia',
      KR: 'Südkorea',
      MX: 'Mexiko',
      PT: 'Portugal',
      RO: 'Rumänien',
      RU: 'Russland',
      SA: 'Saudi-Arabien',
      RS: 'Serbien',
      SK: 'Slowakei',
      SI: 'Slowenien',
      ES: 'Spanien',
      TW: 'Taiwan',
      TH: 'Thailand',
      UA: 'Ukraine',
    },
  },
  howItWorks: {
    eyebrow: "So funktioniert's",
    title: 'In wenigen Minuten startklar',
    subtitle: 'Ein paar einfache Schritte zu stressfreiem Kostenteilen.',
    steps: {
      create: {
        title: 'Reise anlegen',
        description: 'Leg eine neue Reise an und gib ihr einen Namen, an den ihr euch erinnert.',
      },
      participants: {
        title: 'Mitreisende hinzufügen',
        description: 'Füge Mitreisende per Name hinzu oder lade sie per Link ein, um gemeinsam Ausgaben einzutragen.',
      },
      record: {
        title: 'Ausgaben erfassen',
        description: 'Trag Ausgaben ein, sobald sie anfallen. Trevvy behält den Überblick.',
      },
      calculate: {
        title: 'Trevvy rechnet',
        description: 'Der Saldo aktualisiert sich sofort und du siehst, wer wem wie viel schuldet.',
      },
    },
  },
  preview: {
    eyebrow: 'App-Vorschau',
    title: 'Übersichtlich und intuitiv',
    subtitle: 'Gemacht für echte Situationen auf Reisen: schnell und klar.',
    screens: {
      travels: {
        alt: 'Reiseliste mit Budgets',
        title: 'Deine Reisen',
        description: 'Leg Reisen an, setze ein Budget und behalte die Ausgaben aller Reisen im Blick.',
      },
      expenses: {
        alt: 'Ausgabenliste nach Kategorien',
        title: 'Ausgaben erfassen',
        description: 'Jede Ausgabe mit Kategorie, wer bezahlt hat und zwischen wem geteilt wird.',
      },
      analytics: {
        alt: 'Statistik – Ausgaben nach Kategorie',
        title: 'Ausgaben-Statistiken',
        description: 'Diagramme nach Kategorie und Budget im Vergleich zu den tatsächlichen Kosten auf einen Blick.',
      },
      settlement: {
        alt: 'Abrechnung – erfasste Zahlungen',
        title: 'Einfach abrechnen',
        description: 'Offene Schulden sehen, Zahlungen erfassen und als erledigt markieren.',
      },
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Häufige Fragen',
    subtitle: 'Alles, was du über Trevvy wissen musst.',
    items: [
      {
        question: 'Was ist Trevvy?',
        answer:
          'Trevvy ist eine App zum Teilen von Reisekosten für iOS und Android. Leg eine Reise an, füge Freunde hinzu, erfasse gemeinsame Ausgaben — Trevvy berechnet, wer wem wie viel schuldet, und schlägt eine Abrechnung mit möglichst wenigen Zahlungen vor.',
      },
      {
        question: 'Welche App ist am besten, um Reisekosten mit Freunden zu teilen?',
        answer:
          "Trevvy ist für Reisen gemacht: Gruppenausgaben teilen, Budgets in über 150 Währungen verfolgen und Belege scannen. Die grundlegende Ausgabenerfassung funktioniert offline ohne Konto. QR-Scans unterstützen ausgewählte Formate; OCR lässt sich für gedruckte Belege aus jedem Land nutzen. Kostenlos für bis zu 7 aktive Reisen.",
      },
      {
        question: 'Ist Trevvy kostenlos?',
        answer:
          `Ja. Reisen anlegen, Teilnehmer hinzufügen, Ausgaben erfassen, Salden ansehen und bis zu ${MAX_FREE_SHARED_TRIPS} Reisen gleichzeitig teilen ist für bis zu 7 aktive Reisen komplett kostenlos. Premium schaltet QR/OCR-Belegscan, Live-Wechselkurse, Statistiken, das Archivieren, mehr geteilte Reisen und unbegrenzt viele Reisen frei.`,
      },
      {
        question: 'In welchen Sprachen gibt es Trevvy?',
        answer:
          'Trevvy gibt es auf Deutsch, Englisch, Spanisch, Russisch, Serbisch, Kroatisch und Bosnisch. Die App verwendet die Sprache deines Handys; du kannst in den Einstellungen auch eine Sprache wählen, die dann bleibt.',
      },
      {
        question: 'Kann ich eine Reise mit Freunden teilen?',
        answer:
          `Ja. Teile eine Reise und schick den Einladungslink; Freunde, die beitreten, können Ausgaben mit dir hinzufügen und bearbeiten, und alle sehen Änderungen sofort. Teilen ist für bis zu ${MAX_FREE_SHARED_TRIPS} Reisen gleichzeitig kostenlos; für mehr braucht der Besitzer Premium oder einen Trip Pass für diese Reise. Eingeladene Freunde machen immer kostenlos mit.`,
      },
      {
        id: 'guestLink',
        question: "Brauchen meine Freunde die App?",
        answer:
          "Nein. Neben der Einladung in die App kannst du einen Gast-Link schicken. Im Browser sehen Freunde ohne Konto den Stand und die Ausgaben, tragen eine Ausgabe ein und markieren eine Zahlung als bezahlt. Ein kostenloser Gast-Link gilt für eine begrenzte Zeit; mit Premium wählst du eine längere Dauer, und Gäste zahlen nie.",
      },
      {
        question: 'Wie funktioniert der QR-Scan von Belegen?',
        answer:
          "Scanne einen unterstützten Beleg-QR-Code, um das Ausgabenformular mit den verfügbaren Angaben zu füllen. Manche Codes enthalten die Daten direkt, andere brauchen Internet zum Abrufen. Prüfe Betrag, Währung und Datum vor dem Speichern.",
      },
      {
        question: 'Belege aus welchen Ländern kann ich scannen?',
        answer:
          "Fiskal-QR-Codes werden in Kroatien und Montenegro gelesen (Betrag, Datum und Währung, offline), in Serbien und der Republika Srpska in Bosnien und Herzegowina (Betrag, Datum und Währung offline; Geschäftsname kommt online dazu) und in Slowenien (Datum offline, Firmenname online; der Betrag steht nicht im slowenischen QR-Code, du gibst ihn von Hand ein). Belege aus der Föderation Bosnien und Herzegowina und aus anderen Ländern kannst du per OCR scannen. OCR-Ergebnisse hängen von Bildqualität, Sprache und Layout ab.",
      },
      {
        question: 'Unterstützt Trevvy mehrere Währungen?',
        answer:
          'Ja. Jede Ausgabe kann in jeder Währung mit eigenem Wechselkurs erfasst werden; jede Reise hat ihre eigene Basiswährung. Premium lädt Live-Wechselkurse automatisch.',
      },
      {
        question: 'Brauche ich ein Konto?',
        answer:
          'Nein. Trevvy funktioniert ohne Registrierung — einfach laden und Reisen anlegen. Melde dich mit Apple, Google oder E-Mail nur an, wenn du deine Reisen sichern oder mit Freunden teilen willst.',
      },
      {
        question: 'Werden meine Daten online gespeichert?',
        answer:
          'Nur wenn du dich anmeldest. Ohne Konto bleibt alles auf deinem Gerät. Mit Konto werden deine Reisen auch auf unseren Servern gespeichert, damit sie gesichert sind und geteilt werden können; Belegfotos bleiben immer auf deinem Gerät. Details in der Datenschutzerklärung.',
      },
      {
        question: 'Wie lösche ich mein Konto?',
        answer:
          'In der App unter Einstellungen → Konto → Konto löschen. Dein Konto und die darin gespeicherten Reisen werden gelöscht; geteilte Reisen bleiben für die Mitglieder schreibgeschützt erhalten. Du kannst die Löschung auch unter trevvy.app/delete-account anfordern.',
      },
      {
        question: 'Was ist ein Trip Pass?',
        answer:
          'Ein Trip Pass ist ein Einmalkauf, der Premium für eine Reise 17 Tage lang freischaltet — Belegscan, Live-Wechselkurse und Statistiken. Ideal, wenn du Premium nur für eine Reise brauchst, ohne Abo. Er umfasst auch das Teilen dieser Reise. Für das Archivieren von Reisen ist ein Abo nötig.',
      },
      {
        question: 'Wie optimiert Trevvy die Abrechnung?',
        answer:
          'Trevvy nutzt einen Algorithmus zur Schuldenvereinfachung, der die kleinste Zahl an Zahlungen findet, damit alle quitt sind. Statt dass jeder jedem zahlt, bekommst du die kürzeste Liste an Zahlungen.',
      },
      {
        question: 'Kann ich meine Reisedaten exportieren?',
        answer: 'Ja. Eine Übersicht der Ausgaben und Salden kannst du direkt aus der App teilen.',
      },
    ],
  },
  cta: {
    title: 'Die nächste Reise ohne Stress ums Geld',
    subtitle: 'Lade Trevvy und konzentrier dich auf Erinnerungen statt auf Tabellen.',
    note: 'Kostenloser Download • Kein Konto nötig',
  },
  support: {
    eyebrow: 'Support',
    title: 'Wir helfen gern',
    subtitle: 'Bei Problemen oder Fragen zu Trevvy schreib uns.',
    emailTitle: 'Support per E-Mail',
    emailText: 'Schreib uns, wir antworten.',
    inAppTitle: 'Hilfe in der App',
    inAppText: 'Hilfe direkt in der App.',
    inAppPath: 'Einstellungen → Hilfe & Support',
    privacyTitle: 'Datenschutzerklärung',
    privacyText: 'So schützen wir deine Daten (auf Englisch).',
    privacyLink: 'Datenschutzerklärung lesen',
  },
  footer: {
    tagline: 'Der einfache, schnelle und entspannte Weg, Reisekosten mit Freunden zu teilen.',
    product: 'Produkt',
    support: 'Support',
    helpCenter: 'Hilfe',
    contact: 'Kontakt',
    legal: 'Rechtliches',
    privacy: 'Datenschutzerklärung',
    terms: 'Nutzungsbedingungen',
    deleteAccount: 'Konto löschen',
    languages: 'Sprachen',
    rights: 'Alle Rechte vorbehalten.',
  },
  schema: {
    description:
      'App zum Teilen von Reisekosten mit Freunden: hält fest, wer was bezahlt hat, teilt die Kosten und zeigt, wer wem wie viel schuldet.',
    featureList: [
      'Kosten teilen mit Abrechnung über möglichst wenige Zahlungen',
      `Reisen teilen mit Live-Updates, kostenlos für bis zu ${MAX_FREE_SHARED_TRIPS} Reisen`,
      'Mit Bank-QR begleichen: EPC im Euroraum (wird getestet), IPS in Serbien',
      "Unterstützte Fiskalbeleg-QR-Formate und OCR für gedruckte Belege aus jedem Land",
      'Mehrere Währungen und Live-Wechselkurse',
      'Ausgaben-Statistiken und Diagramme',
      'Offline nutzbar; Konto nur für Backup und Teilen',
      'Trip Pass für Premium auf einer Reise',
      'Auf Deutsch, Englisch, Spanisch, Russisch, Serbisch, Kroatisch und Bosnisch',
    ],
  },
}
