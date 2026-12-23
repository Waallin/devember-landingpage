// Alla texter på startsidan. Ändra här, inte i komponenten.
// En läsbar kopia för godkännande finns i docs/startsida-texter.md.

export const EMAIL = "viktor@devember.se";
export const LINKEDIN = "https://www.linkedin.com/in/viktor-wallin-2aa173252/?skipRedirect=true";

/* Mejlet som öppnas, och som ritas i Kontakt. gap är luckan kunden fyller i. */
export const mail = {
  subject: "Hej från devember.se",
  greeting: "Hej Viktor!",
  lines: [
    { text: "Jag vill sälja", gap: "produkt, tjänst eller idé" },
    { text: "Det svåraste just nu är", gap: "vad som tar stopp" },
  ],
};

const mailBody = [mail.greeting, ...mail.lines.map((line) => `${line.text} [${line.gap}].`)].join("\n\n");

export const CONTACT_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mailBody)}`;

export const meta = {
  title: "Devember – byggt för att sälja",
  description:
    "Har du en idé som ska byggas, en hemsida som inte säljer eller kunder som inte kommer tillbaka? Webb, appar, säljpsykologi, growth, onboarding och mejlautomation.",
};

export const hero = {
  question: "Byggt för att sälja.",
  questionLead: "Byggt för",
  questionMain: "att sälja.",
  answer: "Har du en idé som ska byggas, en hemsida som inte säljer eller kunder som inte kommer tillbaka?",
  cta: "Hör av dig",
  secondary: "Så hjälper jag dig",
  name: "Viktor Wallin",
  role: "Devember AB",
  skillsLabel: "Jag hjälper dig att få",
  explain: "Se hur sidan säljer",
  explainOn: "Dölj anteckningarna",
  skills: [
    { outcome: "Fler som köper", label: "Säljpsykologi", href: "#saljpsykologi" },
    { outcome: "Färre som försvinner", label: "Growth", href: "#growth" },
    { outcome: "Kunder som återkommer", label: "Onboarding och mejl", href: "#onboarding" },
    { outcome: "En hemsida som säljer", label: "Webb", href: "#webb" },
    { outcome: "En app som blir av", label: "Appar", href: "#appar" },
  ],
};

export type Section = {
  id: string;
  label: string;
  /** Kortare namn i menyn */
  nav?: string;
  question: string;
  accent?: string;
  answer: string;
  points: string[];
};

/* Frågor att fundera på. En per område, i samma ordning som sektionerna under. */
export const reflect = {
  id: "tank-efter",
  question: "Kan du svara ja på alla fem?",
  questions: [
    { text: "Förstår en ny besökare direkt vad du säljer?", accent: "direkt" },
    { text: "Vet du hur många som nästan köper?", accent: "nästan" },
    { text: "Ber du om mejladressen i rätt läge?", accent: "rätt läge" },
    { text: "Är du stolt när du skickar länken till din hemsida?", accent: "stolt" },
    { text: "Är det lika enkelt att köpa i mobilen?", accent: "lika enkelt" },
  ],
  closing: "Ett enda nej är värt",
  closingText: "ett samtal.",
};

export const sections: Section[] = [
  {
    id: "saljpsykologi",
    label: "Säljpsykologi",
    question: "Varför tvekar kunden precis innan köpet?",
    accent: "tvekar",
    answer:
      "Folk köper inte det bästa. De köper det som känns tryggast. Jag hittar tvivlet och tar bort det.",
    points: ["Löftet förstås direkt", "Beviset kommer i tid", "Priset känns självklart", "Nästa steg är givet"],
  },
  {
    id: "growth",
    label: "Growth och konvertering",
    nav: "Growth",
    question: "Vart tar dina besökare vägen?",
    accent: "besökare",
    answer:
      "Trafik kostar. Att tappa den kostar mer. Jag mäter varje steg och lagar det som läcker.",
    points: ["Siffrorna går att lita på", "Annonserna når rätt folk", "Sidan leder vidare", "Inget steg i onödan"],
  },
  {
    id: "onboarding",
    label: "Onboarding och mejlautomation",
    nav: "Onboarding",
    question: "Kommer dina kunder tillbaka?",
    accent: "tillbaka?",
    answer:
      "Första köpet är dyrast. Vinsten kommer med nästa. Jag bygger välkomnandet och mejlen som tar kunden dit.",
    points: ["Värdet syns första minuten", "Mejlen skickar sig själva", "Tajmingen följer kunden", "Tysta kunder väcks igen"],
  },
  {
    id: "webb",
    label: "Webb",
    question: "Gör din hemsida dig rättvisa?",
    accent: "hemsida",
    answer:
      "Kunden dömer dig på din hemsida. Jag bygger en som är lika bra som du.",
    points: ["Snabb från första klicket", "Synlig när kunder söker", "Tydlig hela vägen till köp", "Enkel att hålla levande"],
  },
  {
    id: "appar",
    label: "Appar",
    question: "Har du en appidé som aldrig blir av?",
    accent: "appidé",
    answer:
      "Idén är den lätta delen. Jag tar den hela vägen ut, som jag gjort med mina egna.",
    points: ["Både iPhone och Android", "Redo att ta betalt", "Allt mäts från dag ett", "Lanseringen sköter jag"],
  },
];

export const apps = [
  { name: "Kudoo", text: "Gå ner i vikt utan att räkna kalorier." },
  { name: "Insynskollen", text: "Se vad insynspersonerna köper." },
];

export const process = {
  id: "sa-jobbar-jag",
  label: "Så jobbar jag",
  question: "Hur vet vi att det fungerar?",
  accent: "fungerar?",
  answer:
    "Vi låter kunderna svara. Jag är utvecklare och bygger med AI, så en första version är snabbt på plats.",
  steps: [
    { title: "Bygg", text: "Det viktigaste först." },
    { title: "Testa", text: "Två versioner, riktiga besökare." },
    { title: "Behåll det som säljer", text: "Sedan testar vi nästa sak." },
  ],
  closing: "AI ger farten. Jag står för koden.",
};

export const background = {
  label: "Bakgrund",
  title: "Varför just jag?",
  accent: "jag?",
  text: "De flesta kan koda eller sälja. Jag är utbildad i båda, och har byggt appar sedan 2022.",
  toolsLabel: "Verktyg",
  tools: ["Mixpanel", "PostHog", "Customer.io", "RevenueCat", "TikTok\u00a0Ads", "Figma", "React\u00a0Native", "Next.js"],
  steps: [
    {
      when: "Utbildning",
      title: "Frontendutvecklare",
      text: "React, TypeScript och tydliga gränssnitt.",
    },
    {
      when: "Sedan 2022",
      title: "Apputveckling",
      text: "React\u00a0Native och Expo, från skiss till butik.",
    },
    {
      when: "Utbildning",
      title: "Growth marketer",
      text: "Målgrupper, kanaler och mätning.",
    },
    {
      when: "I dag",
      title: "Kundresor och onboarding",
      text: "Där koden och säljet möts.",
    },
  ],
};

/* Samtalet är gratis, analysen är ett betalt uppdrag. Pris tas i samtalet, aldrig här. */
export const firstStep = {
  id: "forsta-steget",
  label: "Första steget",
  question: "Hur börjar vi?",
  accent: "börjar vi?",
  answer: "Vi börjar med ett samtal. Det kostar inget, och du binder dig inte till något.",
  steps: [
    { title: "Samtalet", text: "Vi ser om det finns något jag kan göra för dig. Annars säger jag det." },
    { title: "Analysen", text: "Första uppdraget. Du får en rapport om vad som bromsar köpet, och hur det kan bli bättre." },
    { title: "Förbättringen", text: "Du väljer vad vi gör först. Rapporten är din oavsett." },
  ],
  closing: "Har du bara en idé? Då börjar vi med en plan.",
};

export const contact = {
  question: "Ska vi prata?",
  text: "Skriv några rader om vad du säljer, eller vill bygga. Jag svarar själv.",
  cta: "Mejla mig",
  linkedin: "LinkedIn",
};

export const footer = {
  left: "Devember AB · Sverige",
  right: "© 2026",
};

/* "Se hur sidan säljer": anteckningar som visar varför sidan ser ut som den gör */
export const notes = {
  question: "Fyra ord först. Du ska förstå vad du får innan du hinner scrolla.",
  accent: "Ett enda ord i färg: det som allt på sidan handlar om.",
  cta: "Ett mål på hela sidan: att du hör av dig. Den orange knappen leder alltid dit.",
  photo: "Ett ansikte bygger förtroende snabbare än en logga.",
  tools: "Först vad du får, sedan vad det heter. Tryck på det du behöver, så hamnar du rätt.",
  sections: "Sektionerna börjar med din fråga, inte med vad jag gör.",
  visual: "Rörelsen visar vad som händer i stället för att påstå det.",
  background: "Vem jag är kommer efter vad du får. Först nyttan, sedan meritlistan.",
  contact: "Mejlet är redan påbörjat. Ju mindre du behöver skriva, desto lättare att skicka.",
};
