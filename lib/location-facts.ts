/** The location in the approved URL inventory. A service address does not imply a staffed local office. */
const provinces: Record<string, string> = {
  Abbotsford: "British Columbia", "Surrey BC": "British Columbia", Vancouver: "British Columbia",
  Calgary: "Alberta", Edmonton: "Alberta", Winnipeg: "Manitoba", Regina: "Saskatchewan",
  Montreal: "Quebec", Laval: "Quebec", Halifax: "Nova Scotia",
  Barrie: "Ontario", Etobicoke: "Ontario", Hamilton: "Ontario", "London Ontario": "Ontario",
  Markham: "Ontario", Mississauga: "Ontario", "North York": "Ontario", Ottawa: "Ontario",
  "St Catharines": "Ontario", Thornhill: "Ontario", Toronto: "Ontario", Vaughan: "Ontario", Woodbridge: "Ontario",
};

export function provinceFor(area: string) {
  return provinces[area];
}
