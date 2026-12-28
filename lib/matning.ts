// A/B-test av rubriken. Så länge b är null visas bara dagens rubrik och inget lottas.
// Så startar du ett test: skriv den nya rubriken i b och byt namn. PostHog får då "test" och "version" på allt som mäts.
export const headlineTest: {
  name: string;
  b: { question: string; questionLead: string; questionMain: string } | null;
} = {
  name: "fraga-mot-pastaende",
  b: {
    question: "Jag gör fler besökare till kunder.",
    questionLead: "Jag gör fler",
    questionMain: "besökare till kunder.",
  },
};
