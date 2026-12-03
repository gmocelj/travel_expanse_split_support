// Labels shared by the differentiator and press pages. Serbian: Latin, ekavian;
// Croatian and Bosnian: ijekavian.
import type { Locale } from '../config.ts'
import type { PageChrome } from './types.ts'

export const pageChrome: Record<Locale, PageChrome> = {
  en: {
    home: 'Home',
    breadcrumbLabel: 'Breadcrumb',
    howItWorks: 'How it works',
    limitsTitle: 'Good to know before you start',
    faqTitle: 'Questions',
    morePages: 'More about Trevvy',
  },
  sr: {
    home: 'Početna',
    breadcrumbLabel: 'Putanja',
    howItWorks: 'Kako radi',
    limitsTitle: 'Dobro je da znaš pre nego što počneš',
    faqTitle: 'Pitanja',
    morePages: 'Još o aplikaciji Trevvy',
  },
  hr: {
    home: 'Početna',
    breadcrumbLabel: 'Putanja',
    howItWorks: 'Kako radi',
    limitsTitle: 'Dobro je znati prije nego što počneš',
    faqTitle: 'Pitanja',
    morePages: 'Još o aplikaciji Trevvy',
  },
  bs: {
    home: 'Početna',
    breadcrumbLabel: 'Putanja',
    howItWorks: 'Kako radi',
    limitsTitle: 'Dobro je znati prije nego što počneš',
    faqTitle: 'Pitanja',
    morePages: 'Još o aplikaciji Trevvy',
  },
  ru: {
    home: 'Главная',
    breadcrumbLabel: 'Навигационная цепочка',
    howItWorks: 'Как это работает',
    limitsTitle: 'Что важно знать заранее',
    faqTitle: 'Вопросы',
    morePages: 'Ещё о Trevvy',
  },
  de: {
    home: 'Startseite',
    breadcrumbLabel: 'Navigationspfad',
    howItWorks: "So funktioniert's",
    limitsTitle: 'Gut zu wissen, bevor du loslegst',
    faqTitle: 'Fragen',
    morePages: 'Mehr über Trevvy',
  },
  es: {
    home: 'Inicio',
    breadcrumbLabel: 'Ruta de navegación',
    howItWorks: 'Cómo funciona',
    limitsTitle: 'Lo que conviene saber antes de empezar',
    faqTitle: 'Preguntas',
    morePages: 'Más sobre Trevvy',
  },
}
