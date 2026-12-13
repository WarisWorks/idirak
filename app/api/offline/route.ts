import { tools } from "@/lib/constants";
import { FAVORITES_KEY } from "@/lib/workspace";

export const dynamic = "force-static";

// An install-time copy of the public catalogue. No account data or saved
// choices are in this response. It runs without the Next.js client bundle.
export function GET() {
  const catalogue = tools.map(({ id, name, url }) => ({ id, name, url }));
  const data = JSON.stringify(catalogue).replaceAll("<", "\\u003c");
  return new Response(`<!doctype html>
<html lang="ug" dir="rtl">
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Idirak · Offline</title>
<style>
:root{color-scheme:light dark;font:1rem/1.8 system-ui,sans-serif}
body{max-width:42rem;margin:5vh auto;padding:1.5rem}
a{color:inherit}li{margin-block:.65rem}button{padding:.5rem 1rem;border-radius:1rem;cursor:pointer}
</style>
<h1>Idirak</h1>
<button id="toggle" type="button">English</button>
<h2 id="heading"></h2><p id="note"></p><ul id="saved"></ul>
<button id="retry" type="button"></button>
<script>
const catalogue = ${data};
const get = id => document.getElementById(id);
let en = location.pathname.startsWith('/en') || document.cookie.split('; ').includes('lang=en');
function render() {
  document.documentElement.lang = en ? 'en' : 'ug';
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  get('toggle').textContent = en ? 'ئۇيغۇرچە' : 'English';
  get('heading').textContent = en ? 'Saved tools · Offline' : 'ساقلانغان قوراللار · تور يوق';
  get('retry').textContent = en ? 'Try again' : 'قايتا سىناش';
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem('${FAVORITES_KEY}')); } catch {}
  const list = get('saved');
  list.replaceChildren();
  for (const id of new Set(Array.isArray(ids) ? ids : [])) {
    const tool = catalogue.find(item => item.id === id);
    if (!tool) continue;
    const link = document.createElement('a');
    link.href = tool.url;
    link.textContent = tool.name[en ? 'en' : 'uy'];
    const row = document.createElement('li');
    row.append(link);
    list.append(row);
  }
  get('note').textContent = list.children.length
    ? (en ? 'Reconnect to open these tools.' : 'قوراللارنى ئېچىش ئۈچۈن تورغا ئۇلىنىڭ.')
    : (en ? 'Save tools in Workspace when online to see them here.' : 'تورغا ئۇلانغاندا خىزمەت بوشلۇقىدا قوراللارنى ساقلاڭ.');
}
get('toggle').onclick = () => { en = !en; render(); };
get('retry').onclick = () => location.reload();
render();
</script></html>`, { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "X-Robots-Tag": "noindex",
  } });
}
