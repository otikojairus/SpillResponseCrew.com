import { absoluteUrl } from "./pages";

export const frenchServices = [
  {
    english: "environmental-spill-response", slug: "intervention-deversement-environnemental",
    name: "Intervention en cas de déversement dans l’environnement",
    description: "Demandez une évaluation après un déversement qui touche le sol, un égout pluvial ou un cours d’eau au Canada.",
    observations: "Indiquez le lieu où le produit a été aperçu pour la première fois et l’heure de l’observation. Si un drain, un fossé ou un cours d’eau est touché, précisez lequel à partir de ce que vous savez déjà.",
    records: "Si un signalement a déjà été fait, gardez le numéro de dossier et les coordonnées de la personne responsable sur place.",
    question: "Est-ce que mon appel tient lieu de signalement aux autorités?",
    answer: "La demande de service et le signalement environnemental sont deux démarches distinctes. Consultez les coordonnées officielles de la province ou du territoire où le déversement a eu lieu.",
    imageAlt: "Équipe portant des vêtements de protection sur le rivage",
  },
  {
    english: "chemical-spill-cleanup", slug: "nettoyage-deversement-produits-chimiques",
    name: "Nettoyage après un déversement de produits chimiques",
    description: "Communiquez les renseignements déjà disponibles sur le produit et le lieu du déversement pour demander une évaluation au Canada.",
    observations: "Donnez le nom du produit s’il figure déjà dans vos dossiers. Précisez si le déversement a été découvert dans un atelier, une aire de stockage ou un lieu accessible au public.",
    records: "Une fiche de données de sécurité, un bon de commande ou un inventaire existant peut aider la personne qui évalue la demande.",
    question: "Que faire si le produit est inconnu?",
    answer: "Dites que le produit est inconnu. Ne vous approchez pas du contenant pour le sentir, lire l’étiquette ou prélever un échantillon.",
    imageAlt: "Éprouvettes et contenants de produits chimiques en laboratoire",
  },
  {
    english: "oil-spill-cleanup", slug: "nettoyage-deversement-huile",
    name: "Nettoyage après un déversement d’huile",
    description: "Demandez une évaluation après un déversement d’huile sur une surface pavée, dans du gravier, dans le sol ou sur l’eau au Canada.",
    observations: "Décrivez les surfaces touchées et la source du déversement si elle est connue. Distinguez la quantité inscrite dans un registre de celle qui a réellement été observée.",
    records: "Conservez le numéro de l’équipement, les photos déjà prises et l’heure à laquelle l’huile a été aperçue.",
    question: "Et si l’huile a atteint un drain?",
    answer: "Indiquez le drain ou le cours d’eau observé et l’heure de l’observation. Restez à distance. Il n’est pas nécessaire de mesurer la nappe d’huile pour demander de l’aide.",
    imageAlt: "Reflets d’huile à la surface de l’eau",
  },
];

export function languageAlternates(english: string, french: string) {
  return { "en-CA": absoluteUrl(english), "fr-CA": absoluteUrl(`fr/${french}`) };
}
