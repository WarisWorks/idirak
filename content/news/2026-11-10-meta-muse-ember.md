---
title: "Meta ئەڭ كىچىك ۋە ئەڭ تېجەشلىك مودېلى Muse Ember نى ئېلان قىلدى"
titleEn: "Meta releases Muse Ember, its smallest and most efficient model for agent work"
date: 2026-11-10
category: models
summary: "Meta Superintelligence Labs 9-نويابىر كۈنى ۋاكالەتچىلەرنىڭ كۈندىلىك قايتىلىنىدىغان ئىشلىرى ئۈچۈن لايىھەلەنگەن ئەڭ كىچىك ۋە ئەڭ تېجەشلىك مودېلى Muse Ember نى ئېلان قىلدى. باھاسى ھەر بىر مىليون كىرگۈزۈش توكېنى ئۈچۈن 0.10 دوللار، مەزمۇن كۆزنىكى 1 مىليون توكېن."
summaryEn: "Meta Superintelligence Labs released Muse Ember on Nov 9, its smallest, most cost-efficient model for high-volume agent work, at $0.10 per million input tokens with a 1M-token context window."
sources:
  - https://research.meta.ai/blog/muse-ember
  - https://dev.meta.ai/docs/muse-ember
  - https://techcrunch.com/2026/11/09/meta-releases-muse-ember-a-new-lightweight-model-for-agent-execution/
---

**Meta Superintelligence Labs** 9-نويابىر كۈنى ئۆزىنىڭ ئەڭ كىچىك ۋە ئەڭ تېجەشلىك مودېلى **Muse Ember** نى ئېلان قىلدى. Meta نىڭ دېيىشىچە، بۇ مودېل سۈنئىي ئىدراك ۋاكالەتچىلىرى (AI agents) كۈن بويى قايتا-قايتا قىلىدىغان ئىشلار ئۈچۈن لايىھەلەنگەن: قورال چاقىرىش (tool calls)، كىچىك كود ۋەزىپىلىرى، تەلەپلەرنى توغرا يەرگە يۆتكەش (routing)، ئۇچۇر ئاجرىتىپ ئېلىش (extraction) ۋە ئۇزۇن ھۆججەتلەرنى تەھلىل قىلىش.

TechCrunch نىڭ خەۋىرىچە، Ember بولسا Muse ماركىسى ئاستىدا چىققان تۆتىنچى مودېل. ئۇنىڭدىن ئىلگىرى ئوتتۇرا ھەجىملىك Spark (ئاپرېل)، Spark نىڭ ئوچۇق كودلۇق قوشكېزىكى Glimmer (ئاۋغۇست) ۋە ئالدىنقى قاتاردىكى Wonder (ئۆكتەبىر) مودېللىرى ئېلان قىلىنغان.

## ئاساسلىق ئۇچۇرلار

- **مودېل ئىسمى:** `muse-ember-1.0`. ئۇ Meta Model API ۋە Muse Code تا ئىشلىتىلىدۇ؛ Responses، Chat Completions ۋە Messages ئۇچ نۇقتىلىرىنى (endpoints) قوللايدۇ.
- **باھاسى:** ھەر بىر مىليون كىرگۈزۈش توكېنى 0.10 دوللار، غەملەنگەن (cached) كىرگۈزۈش 0.004 دوللار، چىقىرىش 0.50 دوللار. 200 مىڭ توكېندىن ئۇزۇن تەلەپلەر ئۈچۈن باھا ئۈچ ھەسسە، يەنى 0.30، 0.012 ۋە 1.50 دوللار.
- **مەزمۇن كۆزنىكى (context window):** 1,048,576 توكېن (تەخمىنەن 1 مىليون)، ئەڭ كۆپ چىقىرىش 524,288 توكېن. شۇڭا بىر قېتىمدىلا پۈتۈن بىر كود ئامبىرى ياكى بىر يۈرۈش ھۆججەتنى ئوقۇيالايدۇ.
- **كۆپ ۋاسىتىلىك (multimodal):** تېكىست، رەسىم، ئاۋاز، سىن ۋە PDF نى كىرگۈزۈش سۈپىتىدە قوبۇل قىلىدۇ، تېكىست چىقىرىدۇ.
- **ئويلىنىش دەرىجىسى (reasoning effort):** `minimal` دىن `max` قىچە تەڭشىگىلى بولىدۇ، سۈكۈتتىكىسى `max`.

## سېلىشتۇرما نەتىجىلەر

Meta نىڭ دەۋاسىچە، Muse Ember ھەر بىر دوللارغا توغرا كېلىدىغان ئىقتىدار جەھەتتە Anthropic نىڭ Claude Haiku 5.5 ۋە OpenAI نىڭ GPT-6 Luna مودېللىرىدىن ئۈستۈن: Haiku نىڭ ئەڭ يۇقىرى نومۇرىغا تەخمىنەن ئۈچتىن بىر باھادا يېتىدۇ. Artificial Analysis ئىندېكسىدا Ember بىلەن Haiku 5.5 ئوخشاشلا 36 نومۇر، GPT-6 Luna بولسا 28 نومۇر ئالغان. ۋاكالەتچى سىنىقى AutomationBench-AA دا Ember 37.8%، Luna 20.2%، Haiku 13.9% نەتىجە قازانغان. Terminal-Bench 4.0 دا Ember 40.9%، Haiku 39.2%. ئەمما ھەممە سىناقتا ئالدىدا ئەمەس: كودنى بىرلەشتۈرۈشكە بولىدىغان-بولمايدىغانلىقىنى باھالايدىغان FrontierCode 2.0-AA دا Haiku 5.5 (34.9%) Ember (27.2%) دىن يۇقىرى. بۇ نەتىجىلەرنىڭ بىر قىسمى Meta نىڭ ئىچكى باھالىشى ئىكەنلىكىنىمۇ ئەستە تۇتۇش كېرەك.

Meta يەنە Ember نىڭ Artificial Analysis دىكى ھەر بىر ۋەزىپىسىنىڭ تەننەرخى تەخمىنەن 0.14 دوللار ئىكەنلىكىنى، ئۆزىنىڭ Muse Spark 1.3 مودېلىدا بۇ 2.39 دوللار ئىكەنلىكىنى كۆرسەتتى. Cloudflare نىڭ سىنىقىدا Ember سېلىشتۇرۇلغان مودېلدىن 30% كىچە تېز ئىشلىگەن.

## چوڭ مودېل پىلان تۈزىدۇ، Ember ئىجرا قىلىدۇ

Meta نىڭ تەۋسىيەسى بويىچە، Ember يالغۇز ئەمەس، چوڭراق مودېل بىلەن بىرگە ئىشلىتىلىدۇ: Muse Wonder ياكى Muse Spark ئاساسلىق ئايلانمىدا پىلان تۈزىدۇ، Ember بولسا قايتىلىنىدىغان كىچىك ۋەزىپىلەرنى كۆپ مىقداردا ئورۇندايدۇ. Meta نىڭ سۆزى بىلەن ئېيتقاندا: «Muse Wonder پىلان تۈزىدۇ، Muse Ember كۆپ ئىشنى ئۈستىگە ئالىدۇ.» Ember يەنە Muse Wonder Full ئارقىلىق تەربىيەلەنگەن تۇنجى مودېل.

بىخەتەرلىك جەھەتتە، Meta ئۆزىنىڭ دەرىجىدىن تاشقىرى سۈنئىي ئىدراك كېڭەيتىش رامكىسى (Meta Superintelligence Scaling Framework) بويىچە خىمىيىلىك-بىيولوگىيىلىك، تور بىخەتەرلىكى ۋە كونتروللۇقتىن چىقىش خەۋپلىرىنى باھالىغان، Ember بۇ ساھەلەردە «يۇقىرى خەۋپ» چېكىدىن تۆۋەن چىققان. Muse Ember، Muse Spark ۋە Muse Wonder ھازىر Google Cloud ۋە Oracle Cloud تىمۇ بار.
