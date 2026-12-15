export interface PhotoInfo {
  href: string;
  description: string;
  month: number;
  year: number;
  camera: string;
  film?: string;
  alt: string;
  width: number;
  height: number;
}

export const BASE = "https://portfoliodata.prestonsia.com";

export const photos: PhotoInfo[] = [
  {
    href: "psia_photography/psia_2019_SeattleWaterfront.JPG",
    description: "Seattle Waterfront",
    month: 2,
    year: 2024,
    camera: "Sony Cyber-Shot DSC-W800",
    alt: "Seattle waterfront overlooking Pier 57 and the Seattle Great Wheel",
    width: 1708,
    height: 960
  },
  {
    href: "psia_photography/PSia_20240511_SeahurstBeachSunset_202607_1.jpg",
    description: "Seahurst Beach at Sunset",
    month: 5,
    year: 2024,
    camera: "Google Pixel 3a",
    alt: "Seahurst Beach at sunset looking west across Puget Sound",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/PSia_20240930_InternationalFountain_105723_1.jpg",
    description: "International Fountain at Seattle Center",
    month: 9,
    year: 2024,
    camera: "Canon PowerShot SX620 HS",
    alt: "International Fountain spraying water at Seattle Center",
    width: 1440,
    height: 960
  },
  {
    href: "psia_photography/psia_202306_redtulips.jpg",
    description: "Red Tulips at Roozengaarde",
    month: 6,
    year: 2023,
    camera: "Canon AE-1",
    film: "Kodak Ultramax 400",
    alt: "Closeup photo of red tulips at Roozengaarde",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202306_yellowtulipfields.jpg",
    description: "Field of Yellow Tulips",
    month: 6,
    year: 2023,
    camera: "Canon AE-1",
    film: "Kodak Ultramax 400",
    alt: "Fields of yellow tulips reaching the mountains",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202409_pacific19th.jpg",
    description: "Pacific Avenue & S 19th Street, Tacoma",
    month: 9,
    year: 2024,
    camera: "Canon AE-1",
    film: "Fujifilm 400",
    alt: "Blocks on Pacific Avenue in Tacoma",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202604_emptyseat.jpg",
    description: "Empty office seat in the dark",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Empty office seat in the dark",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202604_cherryblossoms1.jpg",
    description: "Cherry Blossoms at the Quad near Miller Hall",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Cherry Blossoms at the Quad near Miller Hall",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202604_cherryblossoms2.jpg",
    description: "Cherry Blossoms and the crowds",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Cherry Blossoms and the crowds",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202604_cherryblossoms3.jpg",
    description: "Wide view of the UW Cherry Blossoms",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Wide view of the UW Cherry Blossoms",
    width: 1280,
    height: 960
  },
  {
    href: "psia_photography/psia_202604_urbancameramen.jpg",
    description: "Photographers in Downtown Seattle",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Photographers in Downtown Seattle",
    width: 960,
    height: 1280
  },
  {
    href: "psia_photography/psia_202604_spaceneedle.jpg",
    description: "Seattle Space Needle from below",
    month: 4,
    year: 2026,
    camera: "Canon AE-1",
    film: "Kodak Portra 400",
    alt: "Seattle Space Needle from below",
    width: 960,
    height: 1280
  },
]
