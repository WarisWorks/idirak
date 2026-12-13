"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { downloadScript, matchingTakes } from "@/lib/awaz";
import { useLanguage } from "@/lib/i18n/context";
import published from "@/content/narrations.json";

const recordings: Record<string, string[]> = published;

export default function AwazReader({ title, text, source }: { title: string; text: string; source: string }) {
  const { language } = useLanguage();
  const uy = language === "uy";
  const [open, setOpen] = useState(false);
  const [clips, setClips] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const recording = recordings[source];
  const loading = useRef(false);
  const [busy, setBusy] = useState(false);
  const playlist = clips.length ? clips : (recording ?? []);
  useEffect(() => () => clips.forEach(url => URL.revokeObjectURL(url)), [clips]);

  async function load(file: File) {
    if (loading.current) return;
    loading.current = true;
    setBusy(true);
    try {
      if (file.size > 40 * 1024 * 1024) throw Error();
      const parts = matchingTakes(JSON.parse(await file.text()), text);
      if (!parts.length) throw Error();
      setClips(parts.map(blob => URL.createObjectURL(blob)));
      setFailed(false);
    } catch {
      setClips([]);
      setFailed(true);
    } finally {
      loading.current = false;
      setBusy(false);
    }
  }

  return <div className={open ? "w-full space-y-2 text-sm text-n-3" : ""}>
    <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-color-1 hover:underline"
      aria-expanded={open} onClick={() => setOpen(!open)}>
      <Volume2 className="size-4" aria-hidden="true" />
      {recording ? (uy ? "ئاۋازدا ئاڭلاش" : "Listen with Awaz") : (uy ? "ئاۋاز تۈرى" : "Awaz project")}
    </button>
    {open && <>
      {playlist.map((url, index) => <audio key={index + url} aria-label={uy ? `${index + 1}-قىسىم` : `Part ${index + 1}`}
        className="max-w-full" controls preload={clips.length ? "metadata" : "none"} src={url} onError={() => setFailed(true)} />)}
      <p>{uy ? "ئۇيغۇرچە تېكىستنى چۈشۈرۈپ، ئاۋازدا تۈر سۈپىتىدە ئەكىرىڭ. ئاۋاز ھاسىل قىلىش ئۈچۈن ستۇدىيەگە كىرىش كېرەك." :
        "Download the Uyghur script and import it in Awaz Projects. Generating a recording requires studio access."}</p>
      <div className="flex flex-wrap items-center gap-4">
        <button className="v2-secondary-button px-3 py-2" type="button" onClick={() => downloadScript(title, text)}>
          {uy ? "تۈرنى چۈشۈرۈش" : "Download project"}
        </button>
        <a className="text-color-1 underline" target="_blank" rel="noopener noreferrer" href="https://awaz.idirak.com/#projects">
          {uy ? "ئاۋازنى ئېچىش" : "Open Awaz"}
        </a>
      </div>
      <label className="block">{uy ? "ئاۋازلىق تۈر ھۆججىتىنى بۇ ئۈسكۈنىدە ئاڭلاش" : "Play a matching Awaz project with audio on this device"}
        <input disabled={busy} type="file" accept=".json,application/json" className="mt-2 block max-w-full text-xs"
          onChange={event => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void load(file);
          }} />
      </label>
      {failed && <p role="alert">{uy ? "ئاۋازنى قويغىلى بولمىدى. تېكىستكە ماس تولۇق ئاۋازلىق تۈر ھۆججىتىنى تاللاڭ." :
        "Audio unavailable. Select an Awaz export with a matching recording for every part."}</p>}
    </>}
  </div>;
}
