/**
 * Opens the site search from anywhere: GlobalSearch, rendered once by the
 * root layout, listens for this event. It lives apart from GlobalSearch so a
 * button that only opens the search does not import the search itself, with
 * the tool catalogue it carries.
 */
export const OPEN_SEARCH_EVENT = "idirak:open-search";

export function openGlobalSearch() {
  window.dispatchEvent(new CustomEvent(OPEN_SEARCH_EVENT));
}
