/** Screenshot language is separate from application health and directory UI language. */
export function previewLanguage({ slug, lang = "", heading = "", text = "" }) {
  const arabic = (value) => (value.match(/[\u0600-\u06ff]/g) ?? []).length;
  if (arabic(heading) >= 8) return "ug";
  // This site's translated hero is a separate visible run from its English h1.
  if (slug === "model" && /^ug|^uy/.test(lang) && arabic(text) >= 30) return "ug";
  if (/[a-z]{3}/i.test(heading)) return "en";
  const latin = (text.match(/[a-z]/gi) ?? []).length;
  return arabic(text) >= 30 && arabic(text) > latin ? "ug" : "en";
}

/** Only operate public display-language controls; never edit page text or invoke AI. */
export async function selectUyghurPreview(page, slug) {
  const click = async (role, name) => page.getByRole(role, { name, exact: true }).click({ timeout: 2500 });
  switch (slug) {
    case "yezam": {
      const route = new URL(page.url());
      route.searchParams.set("lang", "ug");
      if (page.url() !== route.href) await page.goto(route.href, { waitUntil: "load", timeout: 15000 });
      break;
    }
    case "rocket": {
      // Its SVG anatomy guide renders even when the launch page has no WebGL.
      const route = new URL(page.url());
      route.pathname = "/learn";
      route.search = "";
      route.hash = "anatomy";
      if (page.url() !== route.href) await page.goto(route.href, { waitUntil: "load", timeout: 15000 });
      break;
    }
    case "voice":
    case "ogen":
    case "oyun": {
      const route = new URL(page.url());
      route.pathname = "/ug";
      route.search = "";
      route.hash = "";
      if (page.url() !== route.href) await page.goto(route.href, { waitUntil: "load", timeout: 15000 });
      break;
    }
    case "terjime": await click("button", "Switch interface to Uyghur"); break;
    case "aiocr":
      await click("combobox", "Interface language");
      await page.getByText("ئۇيغۇرچە UG", { exact: true }).click({ timeout: 2500 });
      await page.keyboard.press("Escape");
      break;
    case "doors":
      await click("button", "Language");
      await page.getByText("ئۇيغۇرچە", { exact: true }).click({ timeout: 2500 });
      break;
    // Haraktir: its Uyghur option translates the navigation; the hero copy stays English.
    case "characters":
      await page.getByRole("combobox", { name: "Interface language", exact: true }).selectOption("ug", { timeout: 2500 });
      break;
    case "fashion": await page.locator("#languageSelect").selectOption({ label: "ئۇيغۇرچە" }, { timeout: 2500 }); break;
    case "isim": await page.getByText("ئۇيغۇرچە", { exact: true }).click({ timeout: 2500 }); break;
    case "model":
    case "neqish": await click("button", "ئۇيغۇرچە"); break;
    case "qr":
      await click("button", "English");
      await click("button", "ئۇيغۇرچە Uyghur");
      break;
    case "teglik": await click("button", "Toggle language"); break;
    case "write": await page.getByRole("combobox", { name: "Language", exact: true }).selectOption({ label: "ئۇيغۇرچە" }, { timeout: 2500 }); break;
  }
}
