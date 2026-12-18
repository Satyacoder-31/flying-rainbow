/**
 * Gallery — every image is an authentic asset downloaded from
 * https://www.flyingrainbow.in/ (see CONTENT.md §5 for provenance).
 * Categories with zero verified images (Paintings, Puppetry) are omitted
 * from the filter list by the Gallery component (spec: only show filters
 * with ≥ 1 image).
 */
export type GalleryCategory =
  | "Paintings"
  | "Drawing"
  | "Crafts"
  | "Workshops"
  | "Puppetry"
  | "Summer Camps"
  | "Competitions";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export const GALLERY: GalleryItem[] = [
  // — Summer Camps (verified: Kilpauk page, Summer Art Camp posts) —
  { id: "camp-01", src: "/images/camp-01.jpg", alt: "Child with a Summer Art Camp craft project", caption: "Summer Art Camp", category: "Summer Camps", width: 679, height: 960 },
  { id: "camp-02", src: "/images/camp-02.jpg", alt: "Kids exploring colours at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 800 },
  { id: "camp-03", src: "/images/camp-03.jpg", alt: "Children painting at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-04", src: "/images/camp-04.jpg", alt: "Craft work at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-05", src: "/images/camp-05.jpg", alt: "Young artists at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-06", src: "/images/camp-06.jpg", alt: "Colouring session at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-07", src: "/images/camp-07.jpg", alt: "Group art activity at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-08", src: "/images/camp-08.jpg", alt: "Creative moment at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 960 },
  { id: "camp-09", src: "/images/camp-09.jpg", alt: "Children crafting at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-10", src: "/images/camp-10.jpg", alt: "Painting activity at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-11", src: "/images/camp-11.jpg", alt: "Art teacher guiding children at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-12", src: "/images/camp-12.jpg", alt: "Finished artwork from Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-13", src: "/images/camp-13.jpg", alt: "Children having fun at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },
  { id: "camp-14", src: "/images/camp-14.jpg", alt: "Creative crafts at Summer Art Camp", caption: "Summer Art Camp", category: "Summer Camps", width: 960, height: 720 },

  // — Competitions / Awards (verified: Kilpauk page, "Flying Rainbow Awards Ceremony") —
  { id: "awards", src: "/images/awards.jpg", alt: "Flying Rainbow Awards Ceremony", caption: "Awards Ceremony", category: "Competitions", width: 720, height: 960 },

  // — Workshops (verified: Porur branch launch & free workshops) —
  { id: "porur-01", src: "/images/porur-01.jpg", alt: "Free Art Workshop at the Porur – Samayapuram branch launch", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-02", src: "/images/porur-02.jpg", alt: "Kids creating art at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-03", src: "/images/porur-03.jpg", alt: "Children painting at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-04", src: "/images/porur-04.jpg", alt: "Young artist at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 720, height: 960 },
  { id: "porur-05", src: "/images/porur-05.jpg", alt: "Group activity at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-06", src: "/images/porur-06.jpg", alt: "Colouring fun at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-07", src: "/images/porur-07.jpg", alt: "Craft session at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "porur-08", src: "/images/porur-08.jpg", alt: "Smiling kids at the Porur branch workshop", caption: "Free Art Workshop · Porur branch launch", category: "Workshops", width: 960, height: 720 },
  { id: "workshop-27", src: "/images/workshop-27.jpg", alt: "Free Art Workshop, 27 May 2018", caption: "Free Art Workshop · 27 May 2018", category: "Workshops", width: 300, height: 225 },
  { id: "workshop-28", src: "/images/workshop-28.jpg", alt: "Free Art Workshop, 28 May 2018", caption: "Free Art Workshop · 28 May 2018", category: "Workshops", width: 300, height: 225 },
  { id: "activity", src: "/images/hero-activity.jpg", alt: "Children in an art activity session", caption: "Art activity session", category: "Workshops", width: 800, height: 333 },

  // — Drawing (verified: gallery page) —
  { id: "coloring-girl", src: "/images/coloring-girl.jpg", alt: "Little girl drawing and coloring", caption: "Little girl drawing and coloring", category: "Drawing", width: 1030, height: 687 },
  { id: "drawing-crayons", src: "/images/drawing-crayons.jpg", alt: "Crayons and a coloring book", caption: "Crayons and coloring book", category: "Drawing", width: 1030, height: 681 },

  // — Crafts (verified: gallery page) —
  { id: "craft-flowers", src: "/images/craft-flowers.jpg", alt: "People making paper flowers — craft art work", caption: "Paper flower craft", category: "Crafts", width: 1200, height: 801 },
];

export const GALLERY_FILTERS: GalleryCategory[] = [
  "Summer Camps",
  "Workshops",
  "Drawing",
  "Crafts",
  "Competitions",
];
