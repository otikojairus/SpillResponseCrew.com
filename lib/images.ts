import { serviceBaseSlug } from "./pages";

export type ImageKey =
  | "hero-home"
  | "hero-service"
  | "hero-local"
  | "emergency-spill"
  | "hazardous-waste"
  | "oil-spill"
  | "industrial-chemical"
  | "hazmat-waste"
  | "soil-remediation"
  | "fuel-spill"
  | "industrial-spill"
  | "chemical-spill"
  | "environmental"
  | "mercury-spill"
  | "hydraulic-oil"
  | "gasoline-spill"
  | "diesel-spill";

type Photo = { src: string; alt: string; caption: string; credit: string };

/** Paths must not include search params — Next.js 16 `images.localPatterns` blocks unknown `?v=` on `next/image`. */
function imageSrc(filename: string): string {
  return `/images/${filename}`;
}

const photos: Record<ImageKey, Photo> = {
  "hero-home": {
    src: imageSrc("spill-hero-home.webp"),
    alt: "Rainbow-coloured film on wet pavement",
    caption: "Report where the sheen is visible and whether it has reached a drain.",
    credit: "Pexels",
  },
  "hero-service": {
    src: imageSrc("spill-hero-service.webp"),
    alt: "People working along a shoreline",
    caption: "Tell the coordinator if a release has reached a shoreline.",
    credit: "Pexels",
  },
  "hero-local": {
    src: imageSrc("spill-hero-local.webp"),
    alt: "Rainbow-coloured sheen on pavement",
    caption: "Give the site address and describe any visible spread from a safe location.",
    credit: "Pexels",
  },
  "emergency-spill": {
    src: imageSrc("spill-emergency-spill.webp"),
    alt: "Two people in protective suits beside a container at night",
    caption: "Describe an active release from a safe location.",
    credit: "Pexels",
  },
  "hazardous-waste": {
    src: imageSrc("spill-hazardous-waste.webp"),
    alt: "Person wearing a protective suit near containers on a shelf",
    caption: "Describe the container and any markings you already know.",
    credit: "Pexels",
  },
  "oil-spill": {
    src: imageSrc("spill-hero-home.webp"),
    alt: "Iridescent film on wet pavement",
    caption: "Describe which surfaces the oil has reached.",
    credit: "Pexels",
  },
  "industrial-chemical": {
    src: imageSrc("spill-industrial-chemical.webp"),
    alt: "Workers beside an industrial area with a visible plume",
    caption: "Identify the facility contact who can coordinate access.",
    credit: "Pexels",
  },
  "hazmat-waste": {
    src: imageSrc("spill-hazmat-waste.webp"),
    alt: "Person in protective clothing working inside a building",
    caption: "Share any available material identification with the coordinator.",
    credit: "Pexels",
  },
  "soil-remediation": {
    src: imageSrc("spill-soil-remediation.webp"),
    alt: "Exposed layers of earth alongside a cleared track",
    caption: "Identify the affected ground and any existing site assessment.",
    credit: "Pexels",
  },
  "fuel-spill": {
    src: imageSrc("spill-fuel-spill.webp"),
    alt: "Pipes and tanks at an industrial site",
    caption: "Provide the location and the fuel type if known.",
    credit: "Pexels",
  },
  "industrial-spill": {
    src: imageSrc("spill-industrial-spill.webp"),
    alt: "Mechanic working on machinery in a workshop",
    caption: "Tell the coordinator which part of the facility is affected.",
    credit: "Pexels",
  },
  "chemical-spill": {
    src: imageSrc("spill-chemical-spill.webp"),
    alt: "Laboratory tubes containing blue liquid",
    caption: "Provide the product name or safety data sheet if already available.",
    credit: "Pexels",
  },
  environmental: {
    src: imageSrc("spill-environmental.webp"),
    alt: "Workboats moored beside a dock",
    caption: "Identify any nearby waterway or shoreline.",
    credit: "Pexels",
  },
  "mercury-spill": {
    src: imageSrc("spill-mercury-spill.webp"),
    alt: "Person wearing protective clothing working at a laboratory bench",
    caption: "Identify the item or material involved if known.",
    credit: "Pexels",
  },
  "hydraulic-oil": {
    src: imageSrc("spill-hydraulic-oil.webp"),
    alt: "Technician examining a wheel in a workshop",
    caption: "Identify the affected equipment and surface.",
    credit: "Pexels",
  },
  "gasoline-spill": {
    src: imageSrc("spill-hero-local.webp"),
    alt: "Rainbow-coloured sheen on pavement",
    caption: "Report the location of the visible release.",
    credit: "Pexels",
  },
  "diesel-spill": {
    src: imageSrc("spill-diesel-spill.webp"),
    alt: "Close-up of a truck chassis and wheel",
    caption: "Describe the vehicle or storage area involved.",
    credit: "Pexels",
  },
};

const NATIONAL_SLUG_IMAGE: Record<string, ImageKey> = {
  "emergency-spill-response": "emergency-spill",
  "chemical-spill-cleanup": "chemical-spill",
  "oil-spill-cleanup": "oil-spill",
  "hazmat-cleanup": "hazmat-waste",
  "soil-remediation-services": "soil-remediation",
  "contaminated-soil-removal": "soil-remediation",
  "hazardous-waste-cleanup": "hazardous-waste",
  "industrial-spill-cleanup": "industrial-spill",
  "industrial-chemical-spill-cleanup": "industrial-chemical",
  "environmental-spill-response": "hero-service",
  "fuel-spill-cleanup": "fuel-spill",
  "gasoline-spill-cleanup": "gasoline-spill",
  "diesel-spill-cleanup": "diesel-spill",
  "hydraulic-oil-spill-cleanup": "hydraulic-oil",
  "mercury-spill-cleanup": "mercury-spill",
};

export function imageForServiceSlug(slug: string): ImageKey {
  return NATIONAL_SLUG_IMAGE[serviceBaseSlug(slug)] ?? "hero-service";
}

export function getPhoto(key: ImageKey): Photo {
  return photos[key];
}

