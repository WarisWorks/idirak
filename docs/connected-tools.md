# Connected tools

The homepage, global search and Workspace share local task matching. Add new task phrases to `lib/tool-search.ts` and test both languages. Saved tool IDs take priority over recently opened IDs in Quick start. Persona selections remain independent. Offline Workspace lists saved links only. Opening an external tool requires connectivity.

## Awaz

Download a script from the Awaz project control on a word, article or tool detail page. Workspace can also convert a local UTF-8 .txt file. In Awaz Projects, import the downloaded JSON. Long texts are split into numbered scripts at the studio limit. Generate the takes with studio access, then export all the parts together. The original page can play the returned file locally. It checks the recorded text of every part before playback.

Public narration is opt-in. Review each recording for accuracy and publication rights. Keep the private project outside the repository. For example, from the repository root run

```sh
node scripts/stage-narration.mjs tool/68 /path/to/approved.awaz-project.json
```

Other keys include `article/vpn-virtual-private-network` and `word/<glossary-slug>`. The script prepares the newest matching takes in reading order. Only the audio files under `public/narrations/` and the mapping in `content/narrations.json` belong in the release. Review the audio including any metadata before committing. Remove or replace outdated recordings when editing the source text.

## Impact

The About section uses a dated production snapshot from Vercel Web Analytics for the main Idirak project. Refresh both counts together for the same UTC period in `content/impact.json`. The end date is exclusive. Visitors are the analytics provider's count. No identities, individual paths or search phrases belong in this file.
