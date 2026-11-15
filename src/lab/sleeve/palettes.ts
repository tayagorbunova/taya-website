export type BookmarkColour = { fill: string; ink: string };

type Palette = {
  envelope: string;
  bookmarks: [about: BookmarkColour, resume: BookmarkColour, projects: BookmarkColour];
};

const YELLOW = { fill: "#ffc93c", ink: "#3d2f00" };
const PINK = { fill: "#ff85b3", ink: "#4a1027" };
const GREEN = { fill: "#22b26b", ink: "#fffefa" };
const COBALT = { fill: "#3a5fe0", ink: "#fffefa" };
const LILAC = { fill: "#a98bf5", ink: "#2a1660" };
const SKY = { fill: "#4cb8f0", ink: "#0b2a3d" };

// From the owner's reference swatches, with crimson as the ink on the light colours
const CRIMSON_INK = "#8b162b";
const CRIMSON = { fill: CRIMSON_INK, ink: "#f6f3cf" };
const DUSTY_ROSE = { fill: "#f9b6b8", ink: CRIMSON_INK };
const NEON_PEAR = { fill: "#c6b63b", ink: CRIMSON_INK };
const ARCTIC_BLUE = { fill: "#bad2e8", ink: CRIMSON_INK };

export const PALETTE_NAMES = [
  "crimson",
  "rose",
  "olive",
  "arctic",
  "pool",
  "candy",
  "garden",
  "berry",
  "coral",
] as const;

// Bright, playful colours without orange; coral is the earlier scheme, kept for comparison
export const PALETTES: Record<(typeof PALETTE_NAMES)[number], Palette> = {
  crimson: { envelope: CRIMSON.fill, bookmarks: [DUSTY_ROSE, NEON_PEAR, ARCTIC_BLUE] },
  rose: { envelope: DUSTY_ROSE.fill, bookmarks: [CRIMSON, NEON_PEAR, ARCTIC_BLUE] },
  olive: { envelope: NEON_PEAR.fill, bookmarks: [CRIMSON, DUSTY_ROSE, ARCTIC_BLUE] },
  arctic: { envelope: ARCTIC_BLUE.fill, bookmarks: [CRIMSON, DUSTY_ROSE, NEON_PEAR] },
  pool: { envelope: COBALT.fill, bookmarks: [YELLOW, PINK, GREEN] },
  candy: { envelope: PINK.fill, bookmarks: [COBALT, YELLOW, GREEN] },
  garden: { envelope: GREEN.fill, bookmarks: [LILAC, YELLOW, PINK] },
  berry: { envelope: "#d6336c", bookmarks: [YELLOW, SKY, GREEN] },
  coral: {
    envelope: "#ff5a2c",
    bookmarks: [
      { fill: "#2e8a7c", ink: "#fffefa" },
      { fill: "#56699c", ink: "#fffefa" },
      { fill: "#f2735a", ink: "#fffefa" },
    ],
  },
};
