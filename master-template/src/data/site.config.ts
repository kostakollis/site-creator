import type { SiteConfig } from "./types";

/**
 * DEMO #1: Adwokat Olga Żylińska-Łazor — Kancelaria Adwokacka i Mediacyjna w Dzierżoniowie
 * Aby stworzyć stronę dla kolejnego klienta, wystarczy podmienić ten plik konfiguracyjny.
 */
export const siteConfig: SiteConfig = {
  meta: {
    title: "Adwokat Olga Żylińska-Łazor | Kancelaria Adwokacka i Mediacyjna — Dzierżoniów",
    description:
      "Kancelaria Adwokacka i Mediacyjna w Dzierżoniowie. Sprawy rodzinne (rozwody, alimenty, podział majątku), prawo karne, cywilne oraz mediacje. Umów konsultację.",
    lang: "pl",
    canonicalUrl: "https://lazor-kancelaria.pl",
    schemaType: "LegalService",
  },
  theme: {
    primaryHex: "#0f172a",
    accentHex: "#b45309",
  },
  brand: {
    name: "Adwokat Olga Żylińska-Łazor",
    shortName: "Kancelaria Żylińska-Łazor",
    tagline: "Kancelaria Adwokacka i Mediacyjna w Dzierżoniowie",
    city: "Dzierżoniów",
    address: "ul. Diorowska 26/3",
    postalCode: "58-200 Dzierżoniów",
    phone: "+48 665 831 577",
    phoneHref: "tel:+48665831577",
    email: "olga.lazor@lazor-kancelaria.pl",
    hours: "Pon. – Pt.: 09:00 – 17:00 (po wcześniejszym umówieniu)",
    googleMapsEmbedQuery: "ul.+Diorowska+26/3,+58-200+Dzierżoniów,+Poland",
  },
  hero: {
    eyebrow: "Kancelaria Adwokacka i Mediacyjna • Dzierżoniów",
    headline: "Skuteczna pomoc prawna i mediacje w Twojej sprawie",
    subheadline:
      "Reprezentacja przed sądami w sprawach rodzinnych, karnych i cywilnych. Jasne zasady współpracy, pełna dyskrecja oraz indywidualne podejście do każdego klienta.",
    primaryCta: "Umów konsultację",
    secondaryCta: "Zadzwoń: +48 665 831 577",
  },
  trustPoints: [
    { value: "4 obszary", label: "Rodzinne, karne, cywilne i mediacje" },
    { value: "100%", label: "Poufność i tajemnica adwokacka" },
    { value: "Dzierżoniów", label: "I okolice (powiat dzierżoniowski)" },
    { value: "Szybki kontakt", label: "Odpowiedź na zgłoszenie tego samego dnia" },
  ],
  services: {
    heading: "Zakres usług kancelarii",
    subheading:
      "Kompleksowe wsparcie prawne — od pierwszej porady i przygotowania pism po reprezentację przed sądem oraz mediacje.",
    items: [
      {
        badge: "Najczęstsze sprawy",
        title: "Sprawy rodzinne i rozwody",
        description:
          "Rozwody z orzekaniem o winie i bez orzekania, alimenty, ustalenie władzy rodzicielskiej, kontaktów z dziećmi oraz podział majątku wspólnego.",
      },
      {
        badge: "Obrona i reprezentacja",
        title: "Postępowania karne",
        description:
          "Obrona podejrzanych i oskarżonych na etapie postępowania przygotowawczego oraz sądowego, a także reprezentacja osób pokrzywdzonych.",
      },
      {
        badge: "Spory i umowy",
        title: "Prawo cywilne",
        description:
          "Dochodzenie roszczeń i odszkodowań, sporządzanie i opiniowanie umów, sprawy spadkowe, własnościowe oraz o zapłatę.",
      },
      {
        badge: "Rozwiązania polubowne",
        title: "Mediacje i doradztwo ogólne",
        description:
          "Prowadzenie mediacji pozwalających uniknąć długotrwałego procesu sądowego oraz bieżąca pomoc prawna w codziennych sytuacjach.",
      },
    ],
  },
  about: {
    heading: "Dlaczego warto powierzyć sprawę naszej kancelarii?",
    paragraphs: [
      "Kancelaria Adwokacka i Mediacyjna Adwokat Olgi Żylińskiej-Łazor w Dzierżoniowie stawia na konkretne rozwiązania, zrozumiały język i realną ocenę szans procesowych już na pierwszym spotkaniu.",
      "Połączenie praktyki adwokackiej z doświadczeniem mediacyjnym pozwala skutecznie chronić interesy klienta zarówno na sali sądowej, jak i podczas negocjacji ugodowych — oszczędzając czas, stres i koszty.",
    ],
    highlights: [
      "Indywidualna strategia procesowa dopasowana do sytuacji",
      "Przejrzyste warunki wynagrodzenia przed rozpoczęciem prac",
      "Stały kontakt telefoniczny i mailowy na każdym etapie sprawy",
      "Dogodna lokalizacja w centrum Dzierżoniowa (ul. Diorowska 26/3)",
    ],
  },
  faq: {
    heading: "Najczęstsze pytania przed pierwszą wizytą",
    items: [
      {
        question: "Jak przygotować się do pierwszego spotkania w kancelarii?",
        answer:
          "Wystarczy zabrać ze sobą dokumenty związane ze sprawą (np. pozew, wezwanie z sądu, umowy, akty stanu cywilnego lub korespondencję). Krótki opis sytuacji można też przesłać wcześniej przez formularz.",
      },
      {
        question: "Czy kancelaria prowadzi również mediacje przed sprawą sądową?",
        answer:
          "Tak. Jako Kancelaria Adwokacka i Mediacyjna pomagamy stronom wypracować porozumienie (np. w sprawach o alimenty, kontakty z dziećmi czy podział majątku), co często skraca czas rozwiązania sporu.",
      },
      {
        question: "Ile kosztuje pierwsza konsultacja prawna?",
        answer:
          "Koszt porady zależy od stopnia złożoności sprawy. Dokładną wycenę przedstawiamy przejrzyście przed umówieniem terminu spotkania lub na początku rozmowy telefonicznej.",
      },
    ],
  },
  contact: {
    heading: "Skontaktuj się z kancelarią",
    subheading:
      "Opisz krótko swoją sprawę w formularzu lub zadzwoń bezpośrednio. Odpowiadamy możliwie najszybciej w godzinach pracy kancelarii.",
    serviceOptions: [
      "Sprawy rodzinne (rozwód, alimenty, kontakty, majątek)",
      "Postępowanie karne",
      "Prawo cywilne",
      "Mediacje",
      "Inna usługa prawna",
    ],
    webhookUrl: "",
  },
  legal: {
    administratorName: "Kancelaria Adwokacka i Mediacyjna Adwokat Olga Żylińska-Łazor",
    rodoEmail: "olga.lazor@lazor-kancelaria.pl",
  },
};
