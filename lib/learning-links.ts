/** Verified public learning destinations; English keeps its established clean URLs. */
export function learningLaunchUrl(id: number, url: string, language: "uy" | "en") {
  if (id === 31 && language === "uy" && new URL(url).origin === "https://ogen.idirak.com") {
    return "https://ogen.idirak.com/ug";
  }
  if (id === 63 && language === "uy" && new URL(url).origin === "https://oyun.idirak.com") {
    return "https://oyun.idirak.com/ug/";
  }
  return url;
}

export function ogenPracticeLinks(language: "uy" | "en") {
  const prefix = language === "uy" ? "/ug" : "";
  return [
    {
      href: `https://ogen.idirak.com${prefix}/alphabet`,
      label: language === "uy" ? "ئۇيغۇر ئېلىپبەسى" : "Uyghur alphabet",
    },
    {
      href: `https://ogen.idirak.com${prefix}/phrases`,
      label: language === "uy" ? "ئۇيغۇرچە كۆپ قوللىنىلىدىغان ئىبارىلەر" : "Common Uyghur phrases",
    },
  ];
}
