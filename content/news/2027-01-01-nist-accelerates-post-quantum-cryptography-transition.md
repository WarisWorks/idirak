---
title: "NIST سۈنئىي ئىدراك ۋە كۋانت كومپيۇتېرىدىكى ئىلگىرىلەش سەۋەبلىك يېڭى شىفىرلاشقا ئۆتۈشنى تېزلەتتى"
titleEn: "NIST accelerates post-quantum cryptography transition after AI cryptanalysis advances"
date: 2027-01-01
category: security
summary: "NIST 2026-يىلى 30-دېكابىر شىفىرلاش ئالگورىزملىرىنى يۆتكەش جەدۋىلىنى يېڭىلىدى. 2027-يىلى 31-دېكابىردىن كېيىن P-256 ۋە Ed25519 قاتارلىق 384 بىتتىن كىچىك ئېللىپىس ئەگرى سىزىقلىرى، بەزى مەۋجۇت ئىشلىتىشلەرنى ھېسابقا ئالمىغاندا، چەكلىنىدۇ. بۇ خەۋەردە يەنە Anthropic، New York شتاتى، Google، FCC ۋە جەنۇبىي كورېيەنىڭ يېڭىلىقلىرى بار."
summaryEn: "NIST moved up its post-quantum cryptography transition schedule on December 30, 2026, citing quantum computing progress and new cryptanalysis by US AI labs. Plus news from Anthropic, New York, Google, the FCC and South Korea."
sources:
  - https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition
  - https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html
  - https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
  - https://the-decoder.com/anthropic-discloses-a-second-claude-data-leak-involving-fraud-detection-vendor-sift/
  - https://www.governor.ny.gov/news/governor-hochul-announces-new-policies-taking-effect-2027-protect-new-yorkers-against-online
  - https://ai.google.dev/gemini-api/docs/pricing
  - https://www.fcc.gov/document/fcc-authorizes-starcloud-data-centers-space
  - https://www.engadget.com/2361524/fcc-grants-second-approval-orbital-ai-data-center/
  - https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/
---

ئامېرىكا مىللىي ئۆلچەم ۋە تېخنىكا ئىنستىتۇتى (NIST) 2026-يىلى 30-دېكابىر [شىفىرلاش ئالگورىزملىرىنى يۆتكەش جەدۋىلىنى يېڭىلىدى](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition). NIST نىڭ چۈشەندۈرۈشىچە، شىفىر بۇزالايدىغان كۋانت كومپيۇتېرى تەتقىقاتىنىڭ ئىلگىرىلىشى ۋە ئامېرىكادىكى ئالدىنقى قاتار سۈنئىي ئىدراك تەتقىقات ئورگانلىرى يېقىندا ئاشكارىلىغان شىفىر تەھلىلى (cryptanalysis) نەتىجىلىرى بۇ يۆتكىلىشنى تېخىمۇ جىددىي قىلىپ قويدى. بۇ نەتىجىلەر ئەنئەنىۋى ئوچۇق ئاچقۇچلۇق شىفىرلاش ئالگورىزملىرىغا تەسىر كۆرسىتىدۇ.

بۇ ئۆزگىرىش ODNI، ONCD، NSA، CISA ۋە NIST دىن ئىبارەت بەش ئامېرىكا ئورگىنىنىڭ بىرلەشمە باياناتى بىلەن بىر ۋاقىتتا ئېلان قىلىندى. NIST كەڭ قوللىنىلىۋاتقان RSA ۋە ئېللىپىس ئەگرى سىزىقلىق شىفىرلاش (elliptic-curve cryptography) قاتارلىق كۋانت كومپيۇتېرىغا چىدامسىز ئالگورىزملاردىن كۋانتتىن كېيىنكى شىفىرلاش (post-quantum cryptography) ئۆلچەملىرىگە تېزرەك ئۆتۈشنى تەلەپ قىلدى.

## يېڭى يۆتكىلىش جەدۋىلى

- **ھازىردىن باشلاپ:** P-256 ۋە Ed25519 نى ئۆز ئىچىگە ئالغان، 384 بىتتىن كىچىك ئېللىپىس ئەگرى سىزىقلىرى كونىرىغان دەپ بەلگىلەندى. NIST بۇلاردىن ھازىرلا باشقا ئالگورىزملارغا ئۆتۈشنى تەۋسىيە قىلىدۇ.
- **2027-يىلى 31-دېكابىردىن كېيىن:** يۇقىرىدىكى ئېللىپىس ئەگرى سىزىقلىرىنى ئىشلىتىش چەكلىنىدۇ. مەۋجۇت ئىمزالارنى تەكشۈرۈش ۋە بۇرۇن قوغدالغان ئۇچۇرلارنىڭ ئاچقۇچىنى قايتا ھېسابلاش بۇنىڭ سىرتىدا.
- **2028-يىلى 31-دېكابىردىن كېيىن:** RSA ۋە P-384 قاتارلىق باشقا كۋانت كومپيۇتېرىغا چىدامسىز ئوچۇق ئاچقۇچلۇق ئالگورىزملار كونىرىغان دەپ بەلگىلىنىدۇ.
- **2032-يىلى 31-دېكابىردىن كېيىن:** كۋانت كومپيۇتېرىغا چىدامسىز ئوچۇق ئاچقۇچلۇق ئالگورىزملارنى ئومۇميۈزلۈك چەكلەش پىلانلانغان.

[The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html) نىڭ خەۋىرىگە قارىغاندا، بىرلەشمە باياناتتا DSA، كونىرىغان Diffie-Hellman گۇرۇپپىلىرى ۋە ئېللىپىس ئەگرى سىزىقلىرىنى جۈپلەشكە (pairing) ئاساسلانغان شىفىرلاش ئۈچۈن دەرھال قوغدىنىش تەدبىرى كۆرۈش تەلەپ قىلىنغان. NIST يېڭى تەتقىقاتلارنى باھالىغاندىن كېيىن ئۆزىنىڭ كۋانتتىن كېيىنكى ئۆلچەملىرى ML-KEM، ML-DSA ۋە SLH-DSA نىڭ بىخەتەرلىكىگە يەنىلا ئىشىنىدىغانلىقىنى بىلدۈردى.

## يېقىنقى باشقا سۈنئىي ئىدراك ۋە تېخنىكا خەۋەرلىرى

1. **Anthropic شىركىتى Claude ئىشلەتكۈچىلىرىنىڭ بەزى ئۇچۇرلىرىنى Sift شىركىتىگە خاتالىق بىلەن ئەۋەتكەنلىكىنى ئېلان قىلدى.** [The Decoder نىڭ 1-يانۋاردىكى خەۋىرى](https://the-decoder.com/anthropic-discloses-a-second-claude-data-leak-involving-fraud-detection-vendor-sift/) ۋە [Claude نىڭ رەسمىي چۈشەندۈرۈشىگە](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) قارىغاندا، ئالدامچىلىقنى ئېنىقلايدىغان Sift شىركىتىگە سۆھبەت، تۈر ۋە artifact لارنىڭ ماۋزۇلىرى ھەمدە بەت ئادرېسلىرى ئەۋەتىلگەن؛ ئاز ساندىكى ئەھۋالدا تېلېفوننىڭ ئورۇن ئۇچۇرىمۇ يىغىلغان بولۇشى مۇمكىن. Claude تور بېتى بىلەن Claude Desktop نىڭ بارلىق خىزمەت تۈرلىرى 2024-يىلى ئىيۇندىن 2026-يىلى دېكابىرغىچە بۇ ئىشنىڭ دائىرىسىدە بولغان. شىركەت سۆھبەتلەرنىڭ تولۇق مەزمۇنىنىڭ ئەۋەتىلمىگەنلىكىنى، مەسىلىنى تۈزىتىۋاتقانلىقىنى ۋە Sift بىلەن بىرلىكتە ئالاقىدار ئۇچۇرلارنى ئۆچۈرۈۋاتقانلىقىنى بىلدۈردى.
2. **New York شتاتىنىڭ سۈنئىي ئىدراك بىخەتەرلىكى قانۇنى RAISE Act كۈچكە ئىگە بولدى.** [شتات ۋالىيسىنىڭ 31-دېكابىردىكى ئېلانىغا](https://www.governor.ny.gov/news/governor-hochul-announces-new-policies-taking-effect-2027-protect-new-yorkers-against-online) قارىغاندا، 2027-يىلى 1-يانۋاردىن باشلاپ ئالدىنقى قاتاردىكى سۈنئىي ئىدراكنى تەرەققىي قىلدۇرىدىغان چوڭ شىركەتلەر شتاتتا تىزىملىتىشى ۋە بىخەتەرلىك رامكىسىنى ئېلان قىلىشى كېرەك. ئالدىنقى قاتاردىكى سۈنئىي ئىدراكنى تەرەققىي قىلدۇرىدىغان بارلىق شىركەتلەر مۇھىم بىخەتەرلىك ۋەقەلىرىنى مەلۇم قىلىدۇ ۋە مودېل ئاشكارىلىقى (transparency) دوكلاتلىرىنى ئېلان قىلىدۇ.
3. **Google نىڭ Gemini 3.8 Flash ۋە Gemini 3.6 Flash API باھاسى بۇرۇنقىسىنىڭ ئىككى ھەسسىسىگە چىقتى.** [Google نىڭ باھا ھۆججىتىگە](https://ai.google.dev/gemini-api/docs/pricing) قارىغاندا، 2027-يىلى 1-يانۋاردىن باشلاپ بۇ ئىككى مودېلنىڭ ئۆلچەملىك ھەقلىق باھاسى ئۆستى: ھەر بىر مىليون كىرگۈزۈش token نىڭ باھاسى 0.75 دوللاردىن **1.50 دوللار**غا، ھەر بىر مىليون چىقىرىش token نىڭ باھاسى 3.75 دوللاردىن **7.50 دوللار**غا ئۆستى. ھۆججەتكە قارىغاندا، ھەقسىز خىزمەت دەرىجىسىدە بۇ ئىككى مودېل يەنىلا ھەقسىز.
4. **FCC Starcloud نىڭ كائىناتتا سۈنئىي ئىدراك مەلۇمات مەركىزى قۇرۇشىنى تەستىقلىدى.** [ئامېرىكا فېدېراتسىيەلىك ئالاقە كومىتېتى (FCC) نىڭ 31-دېكابىردىكى قارارىغا](https://www.fcc.gov/document/fcc-authorizes-starcloud-data-centers-space) قارىغاندا، Starcloud كائىناتتا 88,000 سۈنئىي ھەمراھ ئارقىلىق مەلۇمات مەركىزى تورى قۇرۇش ھوقۇقىغا ئېرىشتى. [Engadget](https://www.engadget.com/2361524/fcc-grants-second-approval-orbital-ai-data-center/) نىڭ خەۋىرىچە، بۇ FCC تەستىقلىغان ئىككىنچى كائىنات سۈنئىي ئىدراك مەلۇمات مەركىزى بولۇپ، شىركەت سۈنئىي ھەمراھلارنى 2040-يىلى 30-دېكابىرغىچە تولۇق ئورۇنلاشتۇرۇپ بولۇشى كېرەك.
5. **جەنۇبىي كورېيە ھۆكۈمەت خادىملىرىنىڭ سۈنئىي ئىدراك ۋاكالەتچىلىرىدىن كەلگەن تېلېفوننى ئۆزۈۋېتىشىگە رۇخسەت بەردى.** [The Decoder نىڭ 30-دېكابىردىكى خەۋىرىگە](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/) قارىغاندا، جىددىي يوليورۇق بويىچە خادىملار قايتا-قايتا تېلېفون قىلغان، لىنىيەنى بەك ئۇزۇن ئىگىلىگەن، ھاقارەت قىلغان ياكى ئۆزىنىڭ سۈنئىي ئىدراك ئىكەنلىكىنى بىلدۈرمىگەن ۋاكالەتچىلەرنىڭ تېلېفونىنى ئۆزۈۋېتەلەيدۇ. ئادەمنىڭ ھاياتى ياكى بىخەتەرلىكى خەۋپكە ئۇچرىغاندا خادىملار تېلېفوننى دەرھال قوبۇل قىلىپ، ئالاقىدار ئورۇنغا ئۇلايدۇ.
