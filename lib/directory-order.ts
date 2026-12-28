/**
 * The order tools appear in on the homepage, kept apart from the catalogue.
 *
 * `lib/constants.ts` is arranged by hand and grows at the end, so its first
 * page is whatever happened to be added first. The homepage shows only the first
 * six (HOME_TOOL_COUNT) until a visitor searches or picks a category, so the
 * list leads with the tools for learning, reading and writing Uyghur. Category filters keep the
 * catalogue order; searches rank by relevance.
 *
 * Free of imports so the tests can load it directly.
 */

/**
 * The first page of the unfiltered directory, in display order: the Uyghur
 * language and AI tools people come for, then learning, culture and games.
 * Listing an id that is missing from the catalogue is harmless — it is skipped.
 */
export const FEATURED_PROJECT_IDS: readonly number[] = Object.freeze([
  31, // Learn Uyghur (Ogen)
  72, // Elipbe — alphabet
  49, // OCR Scanner
  85, // Imla — spell checker
  100, // Lughet Dictionary
  103, // Reading Room (Kitab)
  50, // Voice to Text
  27, // Translation Hub
  52, // Text to Speech
  36, // Uyghur Words for Kids
  92, // 12 Muqam
  63, // Oyun Idirak — games hub
]);

/** How many of them the homepage shows until a visitor searches or filters. */
export const HOME_TOOL_COUNT = 6;

/** The games hub, which always opens the games showcase. */
export const GAMES_HUB_ID = 63;

interface Orderable {
  id: number;
  isNew?: boolean;
}

/**
 * Newest first. Ids are handed out in the order tools are added, so a higher
 * id is a more recent addition.
 */
function newestFirst<T extends Orderable>(projects: readonly T[]) {
  return projects.filter((project) => project.isNew).sort((a, b) => b.id - a.id);
}

/** Featured tools, then new additions, then the rest in catalogue order. */
export function featuredDirectoryOrder<T extends Orderable>(
  projects: readonly T[],
  featuredIds: readonly number[] = FEATURED_PROJECT_IDS,
): T[] {
  const byId = new Map(projects.map((project) => [project.id, project]));
  const featured = featuredIds
    .map((id) => byId.get(id))
    .filter((project): project is T => Boolean(project));
  const placed = new Set(featured.map((project) => project.id));
  const fresh = newestFirst(projects.filter((project) => !placed.has(project.id)));
  for (const project of fresh) placed.add(project.id);

  return [
    ...featured,
    ...fresh,
    ...projects.filter((project) => !placed.has(project.id)),
  ];
}

/** The games hub, then new games, then the rest in catalogue order. */
export function gamesShowcaseOrder<T extends Orderable>(
  games: readonly T[],
  hubId: number = GAMES_HUB_ID,
): T[] {
  return featuredDirectoryOrder(games, [hubId]);
}
