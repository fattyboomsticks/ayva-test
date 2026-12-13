const base = import.meta.env.BASE_URL;

export type Landscape = {
  id: "desert" | "country" | "beach" | "west" | "salt";
  world: string;
  place: string;
  region: string;
  caption: string;
  coord: string;
  src: string;
  alt: string;
  photographer: string;
  license: "CC BY-SA 4.0";
  licenseUrl: string;
  sourceUrl: string;
  width: number;
  height: number;
};

export const landscapes: Landscape[] = [
  {
    id: "desert",
    world: "Desert",
    place: "Uluṟu",
    region: "Uluṟu-Kata Tjuṯa National Park, Northern Territory",
    caption: "Uluṟu · desert",
    coord: "25.3°S 131.0°E",
    src: `${base}images/desert-uluru.jpg`,
    alt: "Uluṟu glowing ochre at the sunset viewing area, with desert oaks and spinifex in the foreground.",
    photographer: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Petermann_Ranges_(AU),_Uluru-Kata_Tjuta_National_Park,_Uluru_--_2019_--_3688.jpg",
    width: 1920,
    height: 1280,
  },
  {
    id: "country",
    world: "Country",
    place: "Trawool",
    region: "Trawool, Victoria",
    caption: "Trawool · sheep paddock",
    coord: "37.1°S 145.2°E",
    src: `${base}images/country-trawool.jpg`,
    alt: "Sheep grazing a green paddock at Trawool, Victoria, with eucalypts and a low range behind.",
    photographer: "LBM1948",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Victoria_State_4.jpg",
    width: 1920,
    height: 1213,
  },
  {
    id: "beach",
    world: "Beach",
    place: "Twelve Apostles",
    region: "Port Campbell National Park, Victoria",
    caption: "Twelve Apostles · coast",
    coord: "38.6°S 143.0°E",
    src: `${base}images/beach-apostles.jpg`,
    alt: "Limestone stacks of the Twelve Apostles along the sandstone cliffs of the Great Ocean Road.",
    photographer: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Princetown_(AU),_Port_Campbell_National_Park,_Twelve_Apostles_--_2019_--_1043.jpg",
    width: 1920,
    height: 1280,
  },
  {
    id: "west",
    world: "Western Australia",
    place: "Dales Gorge",
    region: "Karijini National Park, Pilbara",
    caption: "Dales Gorge · Pilbara",
    coord: "22.5°S 118.4°E",
    src: `${base}images/wa-dales-gorge.jpg`,
    alt: "Red gorge walls at Dales Gorge in Karijini, with a white-barked gum in the foreground.",
    photographer: "Gypsy Denise",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Karijini_National_Park,_Pilbara_Region,_Western_Australia,_Dales_Gorge_02.jpg",
    width: 1920,
    height: 1440,
  },
  {
    id: "salt",
    world: "Salt lakes",
    place: "Lake Gairdner",
    region: "Lake Gairdner National Park, South Australia",
    caption: "Lake Gairdner · salt pan",
    coord: "31.4°S 136.0°E",
    src: `${base}images/salt-lake-gairdner.jpg`,
    alt: "Rust-red track beside the chalk-white salt crust of Lake Gairdner, South Australia.",
    photographer: "Sklewis51",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake_Gairdner,_SA.jpg",
    width: 1890,
    height: 1260,
  },
];

export function landscapeById(id: Landscape["id"]): Landscape {
  const found = landscapes.find((item) => item.id === id);
  if (!found) throw new Error(`Missing landscape ${id}`);
  return found;
}
