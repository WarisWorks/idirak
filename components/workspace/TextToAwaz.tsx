"use client";

import { useState } from "react";
import { downloadScript } from "@/lib/awaz";

export default function TextToAwaz({ file, uy }: { file: File; uy: boolean }) {
  const [failed, setFailed] = useState(false);
  async function convert() {
    try {
      if (file.size > 512 * 1024) throw Error();
      const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
      if (!text.trim() || text.includes("\0")) throw Error();
      downloadScript(file.name.replace(/\.txt$/i, ""), text);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  return <div className="space-y-2 text-sm">
    <button type="button" onClick={convert} className="v2-secondary-button px-3 py-2">
      {uy ? "ئاۋاز تۈرىنى چۈشۈرۈش" : "Download Awaz project"}
    </button>
    {failed ? <p role="alert">{uy ? "512 KB دىن ئاشمىغان UTF-8 تېكىست ھۆججىتىنى تاللاڭ." : "Choose a non-empty UTF-8 text file up to 512 KB."}</p> :
      <a href="https://awaz.idirak.com/#projects" target="_blank" rel="noopener noreferrer" className="block text-color-1 underline">
        {uy ? "ئۇيغۇرچە تېكىستنى ئاۋازنىڭ تۈرلەر بېتىدە ئەكىرىڭ." : "Import the Uyghur script in Awaz → Projects."}
      </a>}
  </div>;
}
