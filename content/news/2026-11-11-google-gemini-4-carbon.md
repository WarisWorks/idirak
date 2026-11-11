---
title: "Google ئەڭ كۈچلۈك مودېلى Gemini 4 Carbon نى ھەممەيلەنگە ئاچتى"
titleEn: "Google opens Gemini 4 Carbon, its strongest model, to developers and users"
date: 2026-11-11
category: models
summary: "Google 10-نويابىر كۈنى ئەڭ كۈچلۈك مودېلى Gemini 4 Carbon نى پروگرامما ئاچقۇچىلار، كارخانىلار ۋە Google AI Ultra مۇشتەرىلىرىگە ئاچتى. بۇ خەۋەردە يەنە Claude Meetings، ChatGPT دىكى Businesses، Gemini Robotics 2.5 ۋە Microsoft نىڭ نويابىر بىخەتەرلىك يېڭىلانمىسى قىسقىچە تونۇشتۇرۇلىدۇ."
summaryEn: "Google made Gemini 4 Carbon, its strongest model, available to developers, enterprises and AI Ultra subscribers on Nov 10. Also: Claude Meetings, Businesses in ChatGPT, Gemini Robotics 2.5 and Microsoft's November Patch Tuesday."
sources:
  - https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
  - https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/
  - https://www.androidauthority.com/google-gemini-4-carbon-rollout-3733702/
  - https://techcrunch.com/2026/11/10/anthropic-launches-claude-meetings-to-turn-workplace-discussions-into-plans-and-tasks/
  - https://claude.com/resources/articles/sheets-whiteboards-data
  - https://openai.com/index/introducing-businesses-chatgpt
  - https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/
  - https://www.securityweek.com/exploited-outlook-zero-day-among-1094-flaws-patched-by-microsoft/
  - https://msrc.microsoft.com/update-guide/advisory/CVE-2026-124194
---

**Google** 10-نويابىر كۈنى (توكيو ۋاقتى بويىچە 11-نويابىر) ئۆزىنىڭ ئەڭ كۈچلۈك مودېلى **Gemini 4 Carbon** نى پروگرامما ئاچقۇچىلار، كارخانىلار، ئالىملار ۋە ئاددىي ئىشلەتكۈچىلەرگە ئاچتى. ئىككى ھەپتە ئىلگىرى بۇ مودېل پەقەت Fairwind پروگراممىسىدىكى تور بىخەتەرلىكى مۇتەخەسسىسلىرىگىلا بېرىلگەن ئىدى.

Google نىڭ دېيىشىچە، Carbon مۇرەككەپ، كۆپ باسقۇچلۇق كود يېزىش ۋە خاتالىق تۈزىتىش، ئىلمىي تەتقىقات ۋە تور بىخەتەرلىكى ئۈچۈن لايىھەلەنگەن. ئۇ Gemini 4 Argon غا قارىغاندا كۆپرەك توكېن ئىشلىتىپ، مەسىلىنى چوڭقۇرراق ئويلىنىدۇ ۋە ئۆز ئىشىنى قايتا-قايتا تەكشۈرىدۇ. كۈندىلىك كود ۋە بىلىم خىزمەتلىرىنىڭ كۆپىنچىسى ئۈچۈن Google يەنىلا Argon نى تەۋسىيە قىلىدۇ.

## ئاساسلىق نۇقتىلار

- **باھاسى:** API دا ھەر بىر مىليون كىرگۈزۈش توكېنى 2 دوللار، چىقىرىش توكېنى 10 دوللار. بۇ تونۇشتۇرۇش باھاسى 30-نويابىرغىچە ئىناۋەتلىك، ئاندىن 4 ۋە 20 دوللارغا ئۆسىدۇ.
- **قەيەردە بار:** ھەقلىق Gemini API (Google AI Studio ۋە Android Studio)، Gemini for business، شۇنداقلا Google AI Ultra مۇشتەرىلىرى ئۈچۈن Gemini ئەپى، Search دىكى AI Mode ۋە Google Antigravity.
- **سىناق نەتىجىلىرى:** Google نىڭ دەۋاسىچە، Carbon CursorBench 4.0، Perplexity نىڭ WANDR ۋە Zapier نىڭ AutomationBench سىناقلىرىدا بىرىنچى ئورۇندا، ھەر بىر ۋەزىپىنىڭ تەننەرخى ئەڭ يېقىن رەقىبىدىن ئىككى ھەسسىدىن كۆپ تۆۋەن.
- **تور بىخەتەرلىكى:** Wiz شىركىتى Carbon ئارقىلىق ئىككى چوڭ SaaS مۇلازىمىتىدە ئىككى سائەتكە يەتمىگەن ۋاقىت ئىچىدە ئىلگىرى بىلىنمىگەن (0-day) ئاجىزلىقلارنى تاپقان. Google يەنە بىخەتەرلىك تەدبىرلىرىنىڭ قارشى ھۇجۇم سىنىقىدا ھۇجۇم يوللىرىنىڭ 99% ىنى توسقانلىقىنى ئېيتتى.
- **`/swarm` ئىقتىدارى:** Google Antigravity دا بىرلا بۇيرۇقنى بىر نەچچە سۈنئىي ئىدراك ۋاكالەتچىسى (agent) بىرلىكتە ئىشلەيدىغان تۈرگە ئايلاندۇرىدىغان `/swarm` نىڭ سىناق نەشرى تونۇشتۇرۇلدى.

ئىلىم ساھەسىدە، Google تەتقىقاتچىلىرى Carbon ۋە باشقا مودېللار ياردىمىدە Signal نىڭ شىفىرلاش كېلىشىمى كودىنىڭ مۇھىم بىخەتەرلىك خۇسۇسىيەتلىرىنى Lean تىلىدا ماتېماتىكىلىق ئىسپاتلىغان. ئالىملار ئۈچۈن Argon ۋە Carbon نى ئالتە ئاي ھەقسىز ئىشلىتىش ئىلتىماسىمۇ ئوچۇق.

## يېقىن كۈنلەردىكى باشقا يېڭىلىقلار

1. **Anthropic: Claude Meetings، Whiteboards ۋە Sheets.** Anthropic 10-نويابىر كۈنى Claude نى سىن يىغىنىغا قاتنىشىپ، سۆزلىشىۋاتقان ۋاقىتتىلا پىلان تۈزىدىغان، سوئاللارغا جاۋاب بېرىدىغان **Claude Meetings** نى ئېلان قىلدى. ھازىرچە ئۇ Team ۋە Enterprise پىلانلىرىدا سىناق (beta) ھالىتىدە، پەقەت Google Meet بىلەن ئىشلەيدۇ. بىرلىكتە پىكىر قىلىش تاختىسى **Claude Whiteboards** ۋە جەدۋەل ياسايدىغان **Claude Sheets** بارلىق ھەقلىق پىلانلاردا سىناق ھالىتىدە ئېچىلدى، **Claude Data** بولسا رەسمىي ئېلان قىلىندى.
2. **OpenAI: ChatGPT دا «Businesses».** OpenAI 10-نويابىر كۈنى شىركەتلەرنىڭ Business Hub ئارقىلىق ChatGPT دىكى ئۆز ئۇچۇرلىرىنى ئىگىلەپ، مەھسۇلات ۋە باھا ئۇچۇرلىرىنى يېڭىلىشىغا يول قويىدىغان **Businesses in ChatGPT** نى سىناق ھالىتىدە ئېلان قىلدى. ئامېرىكىدىكى بەزى توردا سېتىش ۋە تور مۇلازىمىتى شىركەتلىرى ئۆزىنىڭ **Business Agent** ىنى قۇرالايدۇ. OpenAI نىڭ ئېيتىشىچە، ChatGPT نى ھەر ھەپتىدە 1.2 مىليارد ئادەم ئىشلىتىدۇ.
3. **Google DeepMind: Gemini Robotics 2.5.** يېڭى كۆرۈش-تىل-ھەرىكەت (VLA) مودېلى 200 دىن ئارتۇق ۋەزىپىدە سىنالغان بولۇپ، ئىلگىرىكىگە قارىغاندا مۇۋەپپەقىيەت نىسبىتى ۋەزىپە تۈرىگە قاراپ 30% دىن 100% كىچە يۇقىرى، ۋەزىپىنى 20% دىن 30% كىچە تېز تاماملايدۇ. Mercedes-Benz زاۋۇتلىرىدا Apptronik نىڭ Apollo 2 ئادەمسىمان روبوتى ئاپتوموبىل زاپچاسلىرىنى 96% مۇۋەپپەقىيەت بىلەن رەتلىگەن. مودېل ھازىرچە پەقەت ھەمكارلاشقۇچى روبوت شىركەتلىرىگە بېرىلىۋاتىدۇ.
4. **Microsoft نىڭ نويابىر بىخەتەرلىك يېڭىلانمىسى.** Microsoft 10-نويابىر كۈنى (Patch Tuesday) مىڭدىن ئارتۇق ئاجىزلىقنى تۈزەتتى. بۇنىڭ ئىچىدە ھۇجۇمدا ئىشلىتىلىۋاتقان Outlook ئاجىزلىقى **CVE-2026-124194** بار: ئىشلەتكۈچى ھىيلىگەرلىك بىلەن ياسالغان ھۆججەتنى ئاچسا، Outlook ئاگاھلاندۇرماي ھۇجۇمچىنىڭ مۇلازىمېتىرىغا ئۇلىنىپ، NTLMv2 كىملىك ئۇچۇرىنى ئاشكارىلاپ قويۇشى مۇمكىن. Microsoft 365 Apps، Office LTSC 2021 ۋە 2024 ئىشلىتىدىغان قېرىنداشلار يېڭىلانمىنى دەرھال قاچىلىشى كېرەك.

ئومۇمەن، بۇ كۈنلەردىكى خەۋەرلەر چوڭ شىركەتلەرنىڭ ئەڭ كۈچلۈك مودېللىرىنى تېزلىكتە كەڭ ئاممىغا ئېچىۋاتقانلىقىنى ۋە سۈنئىي ئىدراكنىڭ ئىشخانا، سودا ۋە زاۋۇت خىزمەتلىرىگە چوڭقۇر سىڭىۋاتقانلىقىنى كۆرسىتىدۇ.
