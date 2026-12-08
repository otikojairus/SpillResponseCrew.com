/** Observations a caller can report from a safe location, grouped by service. */
type ServiceBrief = {
  lead: string;
  question: string;
  answer: string;
  records: string;
};

export const serviceBriefs: Record<string, ServiceBrief> = {
  "emergency-spill-response": {
    lead: "An active release and a stain found after the event need different responses.",
    question: "What if the release is still in progress?",
    answer: "Tell dispatch what someone has already seen, when the release was discovered and whether emergency services are on scene. An uncertain quantity can be recorded as unknown.",
    records: "Record the time of discovery, the last known condition and the name of the person coordinating access.",
  },
  "chemical-spill-cleanup": {
    lead: "A product name or a safety data sheet already on file can distinguish a known chemical release from an unidentified one.",
    question: "What if the chemical has no readable label?",
    answer: "Describe it as unknown. Do not approach the container, smell it or try to identify it yourself. A purchasing record or inventory list may help the responding team.",
    records: "Keep any existing safety data sheet, inventory entry or incident reference available for the assessment.",
  },
  "oil-spill-cleanup": {
    lead: "Oil on a loading dock, in gravel and on water presents different recovery and documentation needs.",
    question: "What if the oil has reached a drain?",
    answer: "Tell dispatch which drain or waterway was seen from a safe location and when. Describe any visible sheen without estimating its depth or entering the affected area.",
    records: "Keep existing photographs, the equipment or tank identifier and notes about affected surfaces with the incident file.",
  },
  "hazmat-cleanup": {
    lead: "An unidentified substance, a damaged package or a posted hazard sign helps dispatch distinguish a hazardous-materials request from routine cleaning.",
    question: "Do I need to identify an unknown substance?",
    answer: "No. Give the location and any information already available to you. Do not open the package or collect a sample for the call.",
    records: "Keep any available shipping document or site emergency contact details with the incident reference.",
  },
  "soil-remediation-services": {
    lead: "Planning work on affected soil starts with the land use, the suspected source and any environmental assessments already completed.",
    question: "Can I request an assessment before excavation?",
    answer: "Yes. Explain what has been observed and whether an environmental consultant is already involved. The assessor can identify what information is missing before a scope is agreed.",
    records: "Existing sampling reports, site plans and the consultant’s contact details can help define the assessment.",
  },
  "contaminated-soil-removal": {
    lead: "Soil already stockpiled and soil still in the ground require different access, characterization and disposal arrangements.",
    question: "Should I give an exact tonnage?",
    answer: "Share a documented quantity if available and label estimates clearly. Identify whether the soil is loose, contained or still in place.",
    records: "Keep available soil characterization, stockpile references and receiving-facility information together.",
  },
  "hazardous-waste-cleanup": {
    lead: "An intact waste container awaiting collection is a different request from a leaking or damaged container.",
    question: "Can I request collection for more than one waste stream?",
    answer: "List each stream separately using existing records. Flag unknown contents and any damaged packaging. Leave containers in place for the assessment.",
    records: "Prepare existing waste profiles, pickup records and the site contact responsible for the material.",
  },
  "industrial-spill-cleanup": {
    lead: "An industrial spill may affect a production line, a loading bay or access shared with other site operations.",
    question: "Who should coordinate access to the site?",
    answer: "Identify the facility contact who can explain entry rules, affected equipment and restrictions on work. Tell dispatch if the area has already been isolated by site personnel.",
    records: "Keep the incident number, access point and affected production area in the same record.",
  },
  "industrial-chemical-spill-cleanup": {
    lead: "For a process chemical release, the equipment identifier and process inventory can help the site team describe the incident.",
    question: "What if several process chemicals may be involved?",
    answer: "Name the products identified in existing process records and flag uncertainty. The site’s environmental or safety lead can provide relevant records directly to responders.",
    records: "Keep the relevant process sheet, safety data sheets and on-site safety contact available.",
  },
  "environmental-spill-response": {
    lead: "A release that has reached soil, a storm drain or a waterway needs a clear account of where it began and what was observed downstream.",
    question: "Does calling a cleanup coordinator report the incident to the authorities?",
    answer: "A service request and an environmental report are separate. Use the official reporting contact for the province or territory where the incident occurred. Share a report number if one has already been issued.",
    records: "Note the affected property, the nearest known drain or waterway and the time each observation was made.",
  },
  "fuel-spill-cleanup": {
    lead: "A fuel release may originate at a tank, transfer hose, delivery point or vehicle.",
    question: "What if I cannot tell which fuel was released?",
    answer: "Give the source location and say the fuel type is unknown. A delivery ticket or equipment record may identify it without anyone approaching the spill.",
    records: "Keep the delivery ticket, tank reference and any existing incident photographs.",
  },
  "gasoline-spill-cleanup": {
    lead: "A gasoline release at a forecourt or in a parking area can affect people well beyond the vehicle or dispenser involved.",
    question: "What should the site contact tell dispatch?",
    answer: "From a safe location, identify the station or property, the affected access point and any emergency response already underway. Never enter the area to gather more information.",
    records: "Keep the pump or vehicle reference, time of discovery and the contact for the property operator.",
  },
  "diesel-spill-cleanup": {
    lead: "A diesel release during refuelling needs a record of the delivery point and whether pavement, gravel or nearby drainage was affected.",
    question: "Can a fleet supervisor call from another location?",
    answer: "Yes. Give the incident address and the name of a person reachable at a safe meeting point. Distinguish your own observations from the driver’s report.",
    records: "Keep the unit number, delivery reference and any known quantity from fleet records.",
  },
  "hydraulic-oil-spill-cleanup": {
    lead: "A hydraulic line failure can leave a trail beyond the equipment’s final stopping point.",
    question: "Which address should I give if the equipment moved?",
    answer: "Give the equipment’s current location and the known start and end of the affected route. Identify any separate properties involved from existing observations.",
    records: "Keep the equipment reference, fluid specification if known and site contact for each affected property.",
  },
  "mercury-spill-cleanup": {
    lead: "A broken instrument and a release involving industrial equipment require different information for a mercury assessment.",
    question: "Do I need to gather the mercury before calling?",
    answer: "No. Stay clear of the area and do not touch the material or use a vacuum. Describe the item involved using information you already have.",
    records: "Keep the instrument type, room location and any existing manufacturer’s information available.",
  },
};
