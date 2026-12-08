import { absoluteUrl } from "@/lib/pages";

export const englishPath = "/oil-spill-cleanup";
export const frenchPath = "/fr/nettoyage-deversement-huile";
export const englishUrl = absoluteUrl(englishPath);
export const frenchUrl = absoluteUrl(frenchPath);

export const oilCopy = {
  "en-CA": {
    title: "Oil spill cleanup in Canada",
    description: "Request an assessment after an oil spill on pavement, gravel, soil or water.",
    link: "Français", action: "Call for an assessment",
    alt: "Iridescent film on wet pavement", observations: "What to tell the coordinator",
    detail: "Describe the surfaces affected and the source if known. Distinguish the amount documented in a record from the amount actually observed.",
    records: "Keep existing photographs, the equipment or tank identifier, and the time the spill was first seen.",
    question: "What if the oil has reached a drain?",
    answer: "Tell the coordinator which drain or waterway was observed and when. Stay away from the affected area. You do not need to measure the oil to request help.",
    dispatch: "Before a crew is sent, ask the coordinator to confirm availability, the proposed work and any applicable fees.",
  },
  "fr-CA": {
    title: "Nettoyage après un déversement d’huile au Canada",
    description: "Demandez une évaluation après un déversement d’huile sur une surface pavée, dans du gravier, dans le sol ou sur l’eau.",
    link: "English", action: "Appeler pour une évaluation",
    alt: "Reflets irisés sur une chaussée mouillée", observations: "Renseignements à transmettre",
    detail: "Décrivez les surfaces touchées et la source du déversement si elle est connue. Distinguez la quantité inscrite dans un registre de celle qui a réellement été observée.",
    records: "Conservez les photos déjà prises, le numéro de l’équipement ou du réservoir et l’heure à laquelle l’huile a été aperçue.",
    question: "Et si l’huile a atteint un drain?",
    answer: "Indiquez le drain ou le cours d’eau observé et l’heure de l’observation. Restez à distance. Il n’est pas nécessaire de mesurer la nappe d’huile pour demander de l’aide.",
    dispatch: "Avant un déplacement, demandez la confirmation de la disponibilité, des travaux proposés et des frais applicables.",
  },
} as const;

export function oilSchema(locale: keyof typeof oilCopy, name: string, telephone: string) {
  const copy = oilCopy[locale];
  return [
    { "@context": "https://schema.org", "@type": "Service", name: copy.title, description: copy.description,
      url: locale === "en-CA" ? englishUrl : frenchUrl, provider: { "@type": "Organization", name, telephone } },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale, mainEntity: [
      { "@type": "Question", name: copy.question, acceptedAnswer: { "@type": "Answer", text: copy.answer } },
    ] },
  ];
}
