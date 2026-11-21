type Heading = { uy: string; en: string };

const headings: Partial<Record<number, Heading>> = {
  27: { uy: "ئۇيغۇرچە تور تەرجىمانى", en: "Uyghur Translator" },
  49: { uy: "رەسىمدىن ئۇيغۇرچە تېكىست ئېلىش", en: "Uyghur OCR Scanner" },
  50: { uy: "ئۇيغۇرچە ئاۋازنى تېكىستكە ئايلاندۇرۇش", en: "Uyghur Speech to Text" },
  52: { uy: "ئۇيغۇرچە تېكىستنى ئاۋازغا ئايلاندۇرۇش", en: "Uyghur Text to Speech" },
  68: { uy: "رەسىم ۋە PDF دىن تېكىست ئېلىش", en: "AI OCR for Images and PDFs" },
  72: { uy: "ئۇيغۇر ئېلىپبەسىنى ئۆگىنىش", en: "Elipbe Uyghur Alphabet" },
  85: { uy: "ئۇيغۇرچە ئىملا تەكشۈرۈش", en: "Imla Uyghur Spell Checker" },
  87: { uy: "ئۇيغۇرچە ئىسىملارنىڭ مەنىسى", en: "Uyghur Names Dictionary" },
  100: { uy: "ئۇيغۇرچە ۋە چاغاتايچە لۇغەت", en: "Lughet Dictionary" },
  103: { uy: "ئۇيغۇرچە كىتاب ئوقۇش", en: "Uyghur Reading Room" },
};

export function projectHeading(tool: { id: number; name: Heading }): Heading {
  return headings[tool.id] ?? tool.name;
}
