import type { Tool } from "./constants";
import { projectRegistry, type ProjectRecord } from "./project-registry";

export type CategoryLabel = Tool["category"]["label"];

export interface CategoryRecord {
  /** The `category.key` carried by every tool in this group. */
  key: string;
  /** URL segment. Identical to `key`, but validated as a slug. */
  slug: string;
  label: CategoryLabel;
  /** Landing page path, e.g. `/tools/category/games`. */
  path: string;
  count: number;
  /**
   * Hand-written opening paragraph for the landing page. Optional: a category
   * without one falls back to a generated summary. Uyghur copy here is worth
   * writing by hand — it is the text search engines and AI models quote.
   */
  intro?: CategoryLabel;
}

/** The directory index listing every tool on a single page. */
export const TOOLS_INDEX_PATH = "/tools";
export const CATEGORY_BASE_PATH = `${TOOLS_INDEX_PATH}/category`;

/**
 * A category's label is stored per tool, so the same key can carry conflicting
 * labels. `ai` does: ten tools say `AI / AI`, four say `سۈنئىي ئەقىل / AI`, and
 * one says `تەرجىمان / AI Site` (its Uyghur reads "translator", which looks like
 * a copy/paste slip). A landing page needs one name, so the canonical label is
 * pinned here and every conflicting copy defers to it.
 */
const CATEGORY_LABEL_OVERRIDES: Readonly<Record<string, CategoryLabel>> =
  Object.freeze({
    ai: { uy: "سۈنئىي ئەقىل", en: "AI" },
  });

/**
 * Optional hand-written intros, keyed by category. Add entries here as the
 * copy gets written; anything missing falls back to `describeCategory` below.
 */
const CATEGORY_INTROS: Readonly<Record<string, CategoryLabel>> = Object.freeze(
  {
    ai: {
      uy: "ئۇيغۇرچە AI پاراڭ، تەرجىمە، ئاۋاز تونۇش، تېكىستنى ئاۋازغا ئايلاندۇرۇش ۋە رەسىمدىن تېكىست ئاجرىتىش قوراللىرىنى بايقاڭ.",
      en: "Find Uyghur AI tools for chat, translation, speech recognition, text to speech, and extracting text from images.",
    },
    education: {
      uy: "بالىلار كىتابلىرى، ئۇيغۇرچە خەت بېسىش مەشىقى، ئاناتومىيە، مېمارچىلىق ۋە ئىلىم-پەن قوراللىرى ئارقىلىق ئۆگىنىڭ.",
      en: "Learn with Uyghur children's books, typing practice, and interactive resources covering anatomy, architecture, and science.",
    },
    games: {
      uy: "ئۇيغۇرچە سۆز ئويۇنلىرى، ماشىنا مۇسابىقىلىرى، رەڭلىك سىياھ جەڭلىرى ۋە ئۈچ ئۆلچەملىك سەيلە ئويۇنلىرىنى بايقاڭ.",
      en: "Discover Uyghur word games, racing games, colorful ink battles, and 3D exploration. Read each game's details and open it in your browser.",
    },
    language: {
      uy: "ئۇيغۇرچە لۇغەت، تەرجىمە، ئىملا تەكشۈرۈش ۋە ئىسىملارنىڭ مەنىسىنى ئىزدەش قوراللىرىنى بىر جايدىن تېپىڭ.",
      en: "Find Uyghur dictionaries, translation, spelling tools, and name meanings in one place.",
    },
    culture: {
      uy: "ئۇيغۇر ئون ئىككى مۇقامى، يازغۇچىلار، ئالىملار، قەھرىمانلار، ئەنئەنىۋى ئىشىكلەر ۋە يېزا ھاياتى ئارقىلىق ئۇيغۇر مەدەنىيىتىنى بايقاڭ.",
      en: "Explore Uyghur culture through the Twelve Muqam, writers and scholars, heroes, traditional doors, and village life.",
    },
    productivity: {
      uy: "ئۇيغۇرچە خاتىرە، ھۆججەت، ۋەزىپە تىزىملىكى، كالېندار ۋە دۇنيا سائىتى: كۈندىلىك ئىشلىرىڭىزنى ئانا تىلىڭىزدا رەتلەڭ.",
      en: "Uyghur notes, documents, to-do lists, a calendar, and a world clock: organise your day in your own language.",
    },
    design: {
      uy: "تەبرىك كارتىسى، رەسىم بىر تەرەپ قىلىش، بوياش، تەگلىكلەر، ئەنئەنىۋى نەقىش ۋە مودا: ئۇيغۇرچە لايىھە ۋە سەنئەت قوراللىرى.",
      en: "Greeting cards, image tools, colouring pages, wallpapers, traditional motifs, and fashion: Uyghur design and art tools.",
    },
    tools: {
      uy: "خەرىتە، QR كود، تور تېزلىكى سىنىقى ۋە كىرىپتو بازار: كۈندىلىك ئىشلىتىدىغان ئاددىي قوراللار.",
      en: "Maps, QR codes, an internet speed test, and a crypto market tracker: simple tools for every day.",
    },
    lifestyle: {
      uy: "ئۇيغۇر تائاملىرى، ساغلاملىق بىلىملىرى ۋە كىرىم-چىقىم باشقۇرۇش: كۈندىلىك تۇرمۇش ئۈچۈن ئۇيغۇرچە قوراللار.",
      en: "Uyghur recipes, health knowledge, and budgeting: Uyghur tools for everyday life.",
    },
    faith: {
      uy: "قۇرئان كەرىم ئۇيغۇرچە تەرجىمىسى بىلەن، رامىزان ياردەمچىسى ۋە ئىسلامىي بىلىملەر.",
      en: "The Quran with Uyghur translation, a Ramadan assistant, and Islamic knowledge.",
    },
  },
);

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function buildCategories(
  projects: readonly ProjectRecord[],
): readonly CategoryRecord[] {
  const grouped = new Map<string, { label: CategoryLabel; count: number }>();

  for (const project of projects) {
    const { key, label } = project.category;
    const existing = grouped.get(key);

    if (existing) {
      existing.count += 1;
      continue;
    }

    grouped.set(key, {
      label: CATEGORY_LABEL_OVERRIDES[key] ?? label,
      count: 1,
    });
  }

  return Object.freeze(
    [...grouped.entries()]
      .map(([key, { label, count }]) =>
        Object.freeze({
          key,
          slug: key,
          label,
          path: `${CATEGORY_BASE_PATH}/${key}`,
          count,
          intro: CATEGORY_INTROS[key],
        }),
      )
      .sort(
        (a, b) => b.count - a.count || a.label.en.localeCompare(b.label.en),
      ),
  );
}

export function validateCategoryRegistry(
  categories: readonly CategoryRecord[],
) {
  const slugs = new Set<string>();

  for (const category of categories) {
    if (!SLUG_PATTERN.test(category.slug)) {
      throw new Error(`Invalid category slug: ${category.slug}`);
    }
    if (slugs.has(category.slug)) {
      throw new Error(`Duplicate category slug: ${category.slug}`);
    }
    slugs.add(category.slug);

    if (!category.label.uy.trim() || !category.label.en.trim()) {
      throw new Error(`Category ${category.slug} is missing a label`);
    }
    if (category.count < 1) {
      throw new Error(`Category ${category.slug} has no projects`);
    }
    if (category.path !== `${CATEGORY_BASE_PATH}/${category.slug}`) {
      throw new Error(`Category ${category.slug} has a mismatched path`);
    }
  }

  // `/tools/category` must never collide with a tool's own `/tools/[id]` page.
  if (slugs.has("category")) {
    throw new Error('"category" is reserved and cannot be a category slug');
  }
}

export const categoryRegistry = buildCategories(projectRegistry);

validateCategoryRegistry(categoryRegistry);

const categoriesBySlug = new Map(
  categoryRegistry.map((category) => [category.slug, category]),
);

export function getCategory(slug: string): CategoryRecord | undefined {
  return categoriesBySlug.get(slug);
}

/** Projects in a category, in registry order. */
export function getCategoryProjects(slug: string): readonly ProjectRecord[] {
  return projectRegistry.filter((project) => project.category.key === slug);
}

/**
 * The canonical label for a tool's category, so a card, a filter chip and a
 * landing page never disagree about what the category is called.
 */
export function getCategoryLabel(key: string, fallback: CategoryLabel) {
  return getCategory(key)?.label ?? fallback;
}

/**
 * How many tools the category holds, as a phrase. "1 tool" reads wrong, and
 * the social card and its alt text have to agree on the wording.
 */
export function categoryToolCount(category: CategoryRecord) {
  return `${category.count} ${category.count === 1 ? "tool" : "tools"}`;
}

/**
 * Alt text for a category's social card, describing what the picture actually
 * shows: the Uyghur name, the English name, and the size of the group. Built
 * from the same record the card draws from, so the two cannot drift, and
 * distinct per category — one shared string across all of them tells a screen
 * reader working through a feed of shared links nothing at all.
 */
export function describeCategoryCard(category: CategoryRecord) {
  return `${category.label.uy} — ${category.label.en} tools on Idirak, ${categoryToolCount(category)}`;
}

/** Fallback description used wherever a category has no hand-written intro. */
export function describeCategory(
  category: CategoryRecord,
  language: "uy" | "en",
) {
  if (category.intro) return category.intro[language];

  return language === "uy"
    ? `ئىدراكتىكى بارلىق ${category.label.uy} قوراللىرى — جەمئىي ${category.count} قورال، ھەممىسى ھەقسىز.`
    : `Every ${category.label.en} tool on Idirak — ${category.count} in total, all free to use.`;
}
