// Alla texter på startsidan. Ändra här, inte i komponenten.
// En läsbar kopia för godkännande finns i docs/startsida-texter.md.

export const EMAIL = "viktor@devember.se";
export const LINKEDIN = "https://www.linkedin.com/in/viktor-wallin-2aa173252/?skipRedirect=true";

/* Mejlet som öppnas, och som ritas i Kontakt. gap är luckan kunden fyller i. */
export const mail = {
  subject: "Hej från devember.se",
  greeting: "Hej Viktor!",
  lines: [
    { text: "Jag fastnade på frågan om", gap: "till exempel varukorgen" },
    { text: "Vår hemsida är", gap: "adress" },
    { text: "Du når mig på", gap: "telefonnummer" },
  ],
};

const mailBody = [mail.greeting, ...mail.lines.map((line) => `${line.text} [${line.gap}].`)].join("\n\n");

export const CONTACT_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mailBody)}`;

export const meta = {
  title: "Viktor Wallin – konvertering, hemsidor och appar | Devember",
  description:
    "Jag hjälper företag att förstå sina kunder och sälja mer. Jag hittar vad som stoppar köpet och bygger det som behövs: hemsida, app eller mejl.",
  image: "https://devember.se/delning.png",
  imageAlt: "Varför blir inte fler besökare kunder? Viktor Wallin, sälj, konvertering och utveckling.",
};

export const hero = {
  question: "Varför blir inte fler besökare kunder?",
  questionLead: "Varför blir inte",
  questionMain: "fler besökare kunder?",
  answer: "Jag hjälper företag att sälja mer utan att gissa. Jag mäter var kunderna tvekar, tar reda på varför och testar fram det som säljer bättre.",
  cta: "Ta ett samtal",
  secondary: "Så hjälper jag dig",
  name: "Viktor Wallin",
  role: "Devember AB",
  skillsLabel: "Det här kan jag",
  skills: [
    { label: "Konvertering", href: "#growth" },
    { label: "Säljpsykologi", href: "#saljpsykologi" },
    { label: "Hemsidor", href: "#webb" },
    { label: "Mejl", href: "#onboarding" },
    { label: "Appar", href: "#appar" },
  ],
};

export type Section = {
  id: string;
  question: string;
  accent?: string;
  answer: string;
  /** Ett vardagligt exempel som alla förstår */
  example: string;
  /** Raden ovanför exemplet. Utan den står det "Till exempel". */
  exampleLabel?: string;
};

/* Frågor om det egna företaget som få kan svara på direkt. Avslutningen gör det okej att inte kunna. */
export const reflect = {
  id: "tank-efter",
  question: "Hur bra koll har du egentligen?",
  questions: [
    { text: "Hur många lade något i varukorgen i går, men köpte aldrig?", accent: "Hur många" },
    { text: "Fick du fler eller färre kunder efter senaste ändringen på hemsidan?", accent: "fler eller färre" },
    { text: "Vilken annons gav dig senaste kunden?", accent: "Vilken" },
    { text: "Hur många av dina kunder har köpt mer än en gång?", accent: "mer än en gång" },
    { text: "Vad kostar det dig att få en ny kund?", accent: "kostar" },
  ],
  closing: "Få kan svara på alla.",
  closingText: "Vi tar det i ett samtal.",
};

export const sections: Section[] = [
  {
    id: "growth",
    question: "Vart tar dina besökare vägen?",
    accent: "besökare",
    answer:
      "De flesta lämnar utan att köpa. Jag mäter var de försvinner, så att du vet vad som ska göras om först.",
    exampleLabel: "Känner du igen det här?",
    example: "Många besökare, men få som köper eller hör av sig? Lämnar de flesta just på mobilen? Där har vi en ledtråd.",
  },
  {
    id: "saljpsykologi",
    question: "Varför tvekar kunden precis innan köpet?",
    accent: "tvekar",
    answer:
      "Ofta är det en enda sak som inte känns rätt. Kunden säger inget, utan lämnar sidan. Jag hittar vad det är och rättar till det.",
    exampleLabel: "Tänk dig en vanlig butik",
    example: "Om en kund vände i kassan hade du sett det, och frågat varför. På din hemsida händer det utan att du märker det.",
  },
  {
    id: "webb",
    question: "Gör din hemsida dig rättvisa?",
    accent: "hemsida",
    // Tio sekunder: Nielsen Norman Group 2011, nngroup.com/articles/how-long-do-users-stay-on-web-pages
    answer:
      "De första tio sekunderna avgör ofta om besökaren stannar. Jag bygger sidan så att det viktigaste kommer först.",
    exampleLabel: "Var står dina omdömen?",
    example: "Längst ner? Då lämnar många sidan innan de ser att andra är nöjda.",
  },
  {
    id: "onboarding",
    question: "Kommer dina kunder tillbaka?",
    accent: "tillbaka?",
    answer:
      "Du har redan betalat för att hitta dina kunder. Mejlen får dem att komma tillbaka, utan att du betalar igen.",
    exampleLabel: "Tänk på din senaste kund",
    example: "Först kom ett kvitto. Vad hände sedan? Om svaret är ”ingenting” kan mejlen sköta det åt dig.",
  },
  {
    id: "appar",
    question: "Har du en appidé som aldrig blir av?",
    accent: "appidé",
    answer:
      "Börja mindre än du tror. Jag bygger en första version som riktiga användare får testa, innan du satsar på resten.",
    exampleLabel: "Var ligger idén just nu?",
    example: "Kvar i telefonens anteckningar? Där får du aldrig veta om någon vill ha den.",
  },
];

export const appsLabel = "Egna projekt, från första idé till färdig app";

export const apps = [
  { name: "Kudoo", text: "Gå ner i vikt utan att räkna kalorier." },
  { name: "Insynskollen", text: "Se vad insynspersonerna köper." },
];

export const process = {
  id: "sa-jobbar-jag",
  question: "Hur vet vi att det fungerar?",
  accent: "fungerar?",
  answer:
    "Vi låter kunderna avgöra. Hälften ser den gamla versionen, hälften den nya. Den som säljer bäst får vara kvar.",
  exampleLabel: "Hur valde ni senast?",
  example: "Den som lät säkrast fick rätt? Kunderna kanske hade valt något annat.",
  steps: [
    { title: "Bygg", text: "Med AI är en första version snabbt på plats." },
    { title: "Testa", text: "Riktiga besökare, inte vår magkänsla. Har du få frågar vi dem direkt." },
    { title: "Behåll det som säljer", text: "Sedan testar vi nästa sak." },
  ],
  closing: "AI ger farten. Jag är utvecklare och står för koden.",
};

export const background = {
  title: "Varför just jag?",
  accent: "jag?",
  text: "Oftast behövs två personer: en som förstår kunden och en som kan bygga. Jag är utbildad i båda, och har byggt appar sedan 2022.",
  exampleLabel: "Känns det bekant?",
  example: "Den ena vet vad som borde ändras. Den andra har inte tid. Så blir det aldrig gjort.",
  steps: [
    {
      when: "Utbildning",
      title: "Frontendutvecklare",
      text: "Hemsidor som är lätta att använda.",
    },
    {
      when: "Sedan 2022",
      title: "Apputveckling",
      text: "Från skiss till App\u00a0Store.",
    },
    {
      when: "Utbildning",
      title: "Growth marketer",
      text: "Så att rätt personer hittar dig.",
    },
    {
      when: "I dag",
      title: "Kundresor och onboarding",
      text: "Så att de köper, och kommer tillbaka.",
    },
  ],
};

/* Samtalet är gratis, analysen är ett betalt uppdrag. Pris tas i samtalet, aldrig här. */
export const firstStep = {
  id: "forsta-steget",
  question: "Hur börjar vi?",
  accent: "börjar vi?",
  answer: "Med ett samtal. Du berättar var det tar stopp, och jag säger om jag kan göra något åt det. Det kostar inget.",
  exampleLabel: "Vet du inte vad du ska säga?",
  example: "”Vi borde sälja mer” räcker. Resten frågar jag om.",
  steps: [
    { title: "Samtalet", text: "Kan jag inte hjälpa dig, så säger jag det." },
    { title: "Analysen", text: "Det första du betalar för. Du får en rapport om vad som stoppar köpen, och vad du bör göra först." },
    { title: "Förbättringen", text: "Jag bygger den, eller så gör någon annan det. Rapporten är din." },
  ],
  closing: "Har du bara en idé? Då börjar vi med en plan.",
};

export const contact = {
  question: "Vilken fråga fastnade du på?",
  accent: "fastnade",
  text: "Mejla den till mig, så bokar vi ett samtal. Det kostar inget. Har du en idé i stället? Berätta om den.",
  cta: "Mejla mig",
  linkedin: "LinkedIn",
};

/* Bolagsnamn, org.nr och säte måste synas (ABL 28 kap. 5 §). Orten är sätet. */
export const footer = {
  company: ["Devember AB", "Org.nr\u00a0559537-3274", "Gävle"],
  right: "© 2026",
};
