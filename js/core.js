"use strict";
/* Sweet Potato BD core: data + pure logic. UMD for browser + Node tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SP = api;
})(typeof self !== "undefined" ? self : this, function () {

  const FACTS = [
    { id:"not-potato", src:"Botany / BARI", en:{t:"Not a potato at all", b:"Sweet potato (Ipomoea batatas) is a morning-glory vine (family Convolvulaceae); the part eaten is a swollen storage root, grown from vine cuttings — not a tuber like the ordinary potato, and not a true yam."}, bn:{t:"আলুই নয় আসলে", b:"মিষ্টি আলু (Ipomoea batatas) কলমি জাতীয় লতা (Convolvulaceae পরিবার); খাওয়া হয় এর ফোলা সঞ্চয়-শিকড়, লতার কাটিং থেকে হয় — সাধারণ আলুর মতো কন্দ নয়, সত্যিকারের ইয়ামও নয়।"} },
    { id:"season", src:"DAE / BAMIS", en:{t:"A rabi crop: plant Kartik–Agrahayan", b:"In Bangladesh sweet potato is a rabi crop. DAE gives planting from mid-October to end-November (Kartik to mid-Agrahayan), mainly on riverbanks, char land and marginal highlands; roots are dug roughly four months later, with harvest typically March–May."}, bn:{t:"রবি ফসল: কার্তিক–অগ্রহায়ণে লাগান", b:"বাংলাদেশে মিষ্টি আলু রবি ফসল। কৃষি সম্প্রসারণ অধিদপ্তর (DAE) অনুযায়ী মধ্য-অক্টোবর থেকে নভেম্বরের শেষ (কার্তিক–মধ্য অগ্রহায়ণ) লাগাতে হয়, মূলত নদীর পাড়, চর ও প্রান্তিক উঁচু জমিতে; প্রায় চার মাসে তোলা হয়, সাধারণত মার্চ–মে মাসে।"} },
    { id:"cuttings", src:"DAE / BAMIS", en:{t:"Vine cuttings, 60 × 30 cm", b:"Plant 25–30 cm top cuttings (the growing tip gives the highest yield; avoid old hard vines), in lines 60 cm apart with 30 cm between vines, burying two or three nodes and bending the top upright. That spacing is about 55,556 cuttings per hectare."}, bn:{t:"লতার কাটিং, ৬০ × ৩০ সেমি", b:"২৫–৩০ সেমি আগার কাটিং লাগান (আগার কাটিংয়ে ফলন সবচেয়ে বেশি; পুরনো শক্ত লতা নয়), সারি থেকে সারি ৬০ সেমি ও গাছ থেকে গাছ ৩০ সেমি দূরে, দুই-তিনটি গিঁট মাটির নিচে রেখে আগা খাড়া করে দিন। এই দূরত্বে হেক্টরে প্রায় ৫৫,৫৫৬টি কাটিং লাগে।"} },
    { id:"yield-gap", src:"BARI / Heliyon 2023", en:{t:"The yield gap: ~10.5 vs up to ~40 t/ha", b:"Bangladesh's national average root yield is about 10.5 tonnes per hectare, while BARI trials reach far higher — BARI Mistialu-12 gave 39.88 t/ha marketable roots in 2021–22 trials across Gazipur, Bogura, Jamalpur, Jashore and Chattogram. Variety and feeding, not climate, explain most of the gap."}, bn:{t:"ফলনের ব্যবধান: ~১০.৫ বনাম ~৪০ টন/হেক্টর", b:"বাংলাদেশে জাতীয় গড় ফলন হেক্টরে প্রায় ১০.৫ টন, অথচ BARI-র পরীক্ষায় অনেক বেশি — ২০২১–২২ মৌসুমে গাজীপুর, বগুড়া, জামালপুর, যশোর ও চট্টগ্রামে BARI মিষ্টিআলু-১২ দিয়েছে ৩৯.৮৮ টন/হেক্টর বাজারজাতযোগ্য শিকড়। ব্যবধানের বড় কারণ জাত ও সার, আবহাওয়া নয়।"} },
    { id:"production", src:"FAOSTAT / BBS via BARI", en:{t:"About 300,000 tonnes a year", b:"Production rose from 262,702 tonnes (2016–17) to 279,801 tonnes on 26,528 ha (2020–21), and FAOSTAT puts 2024 output at 302,073 tonnes. Jamalpur is a heartland: about 1,140 ha planted there in the 2024 season, Sarishabari alone 580 ha."}, bn:{t:"বছরে প্রায় ৩ লাখ টন", b:"উৎপাদন ২০১৬–১৭ সালের ২,৬২,৭০২ টন থেকে বেড়ে ২০২০–২১ সালে ২৬,৫২৮ হেক্টরে ২,৭৯,৮০১ টন; FAOSTAT অনুযায়ী ২০২৪ সালে ৩,০২,০৭৩ টন। জামালপুর প্রধান এলাকা: ২০২৪ মৌসুমে সেখানে প্রায় ১,১৪০ হেক্টর, শুধু সরিষাবাড়িতেই ৫৮০ হেক্টর।"} },
    { id:"fertiliser", src:"DAE / BAMIS", en:{t:"Feed it properly (per hectare)", b:"DAE recommends per hectare: cow dung 8–10 t, urea 160–180 kg, TSP 150–170 kg and MOP (potash) 180–200 kg. All the cow dung and TSP plus half the urea and potash go in at the last ploughing. Most farmers apply too little — balanced feeding is where the yield gap closes."}, bn:{t:"ঠিকমতো সার দিন (প্রতি হেক্টরে)", b:"DAE-র সুপারিশ প্রতি হেক্টরে: গোবর ৮–১০ টন, ইউরিয়া ১৬০–১৮০ কেজি, TSP ১৫০–১৭০ কেজি ও MOP (পটাশ) ১৮০–২০০ কেজি। সব গোবর ও TSP এবং অর্ধেক ইউরিয়া-পটাশ শেষ চাষে মেশাতে হয়। বেশিরভাগ কৃষক কম সার দেন — সুষম সারেই ফলনের ব্যবধান কমে।"} },
    { id:"vitamin-a", src:"USDA FoodData Central FDC 168482", en:{t:"Orange flesh = vitamin A", b:"100 g raw orange-fleshed sweet potato has 86 kcal, 20.1 g carbohydrate, 3.0 g fibre and 8,509 µg beta-carotene — 709 µg vitamin A (RAE), most of an adult's daily need. White-fleshed types have very little beta-carotene; purple types stand out for anthocyanins instead."}, bn:{t:"কমলা শাঁস = ভিটামিন এ", b:"১০০ গ্রাম কাঁচা কমলা-শাঁসের মিষ্টি আলুতে ৮৬ কিলোক্যালরি, ২০.১ গ্রাম শর্করা, ৩.০ গ্রাম আঁশ ও ৮,৫০৯ মাইক্রোগ্রাম বিটা-ক্যারোটিন — ৭০৯ মাইক্রোগ্রাম ভিটামিন এ (RAE), প্রাপ্তবয়স্কের দৈনিক চাহিদার বেশিরভাগ। সাদা শাঁসে বিটা-ক্যারোটিন প্রায় নেই; বেগুনি জাত অ্যান্থোসায়ানিনে এগিয়ে।"} },
    { id:"food-security", src:"BARI / BAU research", en:{t:"Harvest in the lean months", b:"Sweet potato is typically harvested March–May, a period when rice shortages often occur, so it bridges a seasonal food gap — and it grows on chars, coastal plots and homestead edges where rice struggles. It was introduced to Bangladesh in the second half of the nineteenth century."}, bn:{t:"অভাবের মাসে ফসল", b:"মিষ্টি আলু সাধারণত মার্চ–মে মাসে তোলা হয়, যখন প্রায়ই চালের টান পড়ে — তাই এটি মৌসুমি খাদ্য-ঘাটতি পূরণ করে। চর, উপকূল ও বসতবাড়ির কিনারায়, যেখানে ধান কষ্টে হয়, সেখানেও এটি হয়। ঊনবিংশ শতাব্দীর দ্বিতীয়ার্ধে এটি বাংলাদেশে আসে।"} }
  ];

  const VARIETIES = [
    { id:"mistialu12", group:"bari", flesh:"trial", en:{n:"BARI Mistialu-12", d:"Highest marketable root yield in BARI's 2021–22 five-district trials: 39.88 t/ha, with the lowest non-marketable share (1.36 t/ha). In earlier on-farm trials it yielded 57.89% more than the local check."}, bn:{n:"BARI মিষ্টিআলু-১২", d:"BARI-র ২০২১–২২ সালের পাঁচ জেলার পরীক্ষায় সর্বোচ্চ বাজারজাতযোগ্য ফলন: ৩৯.৮৮ টন/হেক্টর, অবাজারজাত অংশ সবচেয়ে কম (১.৩৬ টন/হেক্টর)। আগের মাঠ-পরীক্ষায় স্থানীয় জাতের চেয়ে ৫৭.৮৯% বেশি ফলন।"} },
    { id:"mistialu15", group:"bari", flesh:"orange", en:{n:"BARI Mistialu-15", d:"Orange-fleshed, released 2017, matures in about 120–130 days. The vitamin-A choice among BARI lines, though the lowest root yielder of the four in 2018–19 on-farm trials (24.73 t/ha average)."}, bn:{n:"BARI মিষ্টিআলু-১৫", d:"কমলা শাঁসের, ২০১৭ সালে অবমুক্ত, প্রায় ১২০–১৩০ দিনে পাকে। BARI জাতগুলোর মধ্যে ভিটামিন-এ-র পছন্দ, যদিও ২০১৮–১৯ মাঠ-পরীক্ষায় চারটির মধ্যে ফলন সবচেয়ে কম (গড় ২৪.৭৩ টন/হেক্টর)।"} },
    { id:"mistialu9", group:"bari", flesh:"orange", en:{n:"BARI Mistialu-9", d:"Orange-fleshed BARI line, maturing in about 120–130 days; tested alongside Mistialu-10/12/15/17 in the 2021–22 five-district trials."}, bn:{n:"BARI মিষ্টিআলু-৯", d:"কমলা শাঁসের BARI জাত, প্রায় ১২০–১৩০ দিনে পাকে; ২০২১–২২ সালের পাঁচ জেলার পরীক্ষায় মিষ্টিআলু-১০/১২/১৫/১৭-এর সঙ্গে পরীক্ষিত।"} },
    { id:"kamalasundari", group:"bari", flesh:"named", en:{n:"Kamala Sundari", d:"One of BARI's older named releases (with Tripty and Daulatpuri). Banglapedia lists Kamala Sundari and Tripti at 40–50 t/ha under good management, against a national average near 10."}, bn:{n:"কমলা সুন্দরী", d:"BARI-র পুরনো নামী জাতগুলোর একটি (তৃপ্তি ও দৌলতপুরীর সঙ্গে)। বাংলাপিডিয়া অনুযায়ী ভালো পরিচর্যায় কমলা সুন্দরী ও তৃপ্তির ফলন ৪০–৫০ টন/হেক্টর, যেখানে জাতীয় গড় প্রায় ১০।"} },
    { id:"tripty", group:"bari", flesh:"named", en:{n:"Tripty (Tripti)", d:"Named BARI release still seen in Jamalpur fields alongside newer Mistialu lines and Japanese types such as Okinawa and Murasaki."}, bn:{n:"তৃপ্তি", d:"নামী BARI জাত, জামালপুরের মাঠে নতুন মিষ্টিআলু জাত ও ওকিনাওয়া-মুরাসাকির মতো জাপানি জাতের পাশাপাশি এখনো দেখা যায়।"} },
    { id:"bau1", group:"bau", flesh:"orange", en:{n:"BAU Sweet Potato-1", d:"Orange-fleshed variety released by Bangladesh Agricultural University, one of four BAU lines with distinct flesh colours."}, bn:{n:"BAU মিষ্টি আলু-১", d:"বাংলাদেশ কৃষি বিশ্ববিদ্যালয়ের অবমুক্ত কমলা-শাঁসের জাত; আলাদা শাঁসের রঙের চারটি BAU জাতের একটি।"} },
    { id:"bau2", group:"bau", flesh:"purple", en:{n:"BAU Sweet Potato-2", d:"Purple-fleshed BAU variety. At 60 × 30 cm spacing it gave the peak storage-root yield, 24.72 t/ha, in BAU's November 2021–April 2022 spacing trial at Mymensingh."}, bn:{n:"BAU মিষ্টি আলু-২", d:"বেগুনি শাঁসের BAU জাত। ৬০ × ৩০ সেমি দূরত্বে ময়মনসিংহে BAU-র নভেম্বর ২০২১–এপ্রিল ২০২২ দূরত্ব-পরীক্ষায় সর্বোচ্চ ফলন ২৪.৭২ টন/হেক্টর।"} },
    { id:"local", group:"local", flesh:"white", en:{n:"Local variety", d:"The unnamed local type still covers the most land in Jamalpur despite 14 improved varieties in its fields — most BARI releases are white-fleshed, like the local. Its vines are the planting-material bottleneck between seasons."}, bn:{n:"স্থানীয় জাত", d:"জামালপুরের মাঠে ১৪টি উন্নত জাত থাকলেও নামহীন স্থানীয় জাতই সবচেয়ে বেশি জমিতে — বেশিরভাগ BARI জাতও স্থানীয়ের মতো সাদা শাঁসের। মৌসুমের মাঝে এর লতা বাঁচিয়ে রাখাই রোপণ-উপকরণের বড় সমস্যা।"} }
  ];

  const QUALITY = [
    { id:"buy", en:{t:"Buying", b:"Choose firm, smooth roots with unbroken skin; avoid soft spots, cuts and sprouting eyes. Orange flesh means beta-carotene; white flesh is the familiar local taste."}, bn:{t:"কেনা", b:"শক্ত, মসৃণ ও অক্ষত খোসার আলু বেছে নিন; নরম দাগ, কাটা ও অঙ্কুর এড়িয়ে চলুন। কমলা শাঁস মানেই বিটা-ক্যারোটিন; সাদা শাঁস পরিচিত স্থানীয় স্বাদ।"} },
    { id:"cure", en:{t:"Curing after harvest", b:"Freshly dug roots bruise easily and keep poorly. Handle gently, shade-dry surface moisture, and let small wounds heal in warm, humid air before storing or selling."}, bn:{t:"তোলার পর যত্ন", b:"সদ্য তোলা আলু সহজে থেঁতলে যায় ও বেশিদিন থাকে না। সাবধানে ধরুন, ছায়ায় গায়ের পানি শুকান, সংরক্ষণ বা বিক্রির আগে ছোট ক্ষত গরম আর্দ্র বাতাসে শুকিয়ে নিন।"} },
    { id:"store", en:{t:"Storage", b:"Store cool, dry and ventilated, off the floor, away from direct sun. Do not refrigerate raw roots for long — cold injury darkens the flesh and spoils flavour."}, bn:{t:"সংরক্ষণ", b:"ঠান্ডা, শুকনো ও বাতাস চলাচল করে এমন জায়গায় মেঝে থেকে উঁচুতে রাখুন, সরাসরি রোদে নয়। কাঁচা আলু বেশিদিন ফ্রিজে রাখবেন না — ঠান্ডায় শাঁস কালো হয়ে স্বাদ নষ্ট হয়।"} },
    { id:"weevil", en:{t:"Sweet potato weevil", b:"The classic pest: larvae tunnel roots, leaving bitter, damaged flesh. Rotate fields, use clean top cuttings, hill soil over the base, and harvest on time instead of leaving roots in the ground."}, bn:{t:"মিষ্টি আলুর উইভিল পোকা", b:"চিরাচরিত পোকা: লার্ভা শিকড়ে সুড়ঙ্গ করে তেতো, নষ্ট শাঁস রেখে যায়। জমি বদলে চাষ করুন, পরিষ্কার আগার কাটিং ব্যবহার করুন, গোড়ায় মাটি তুলে দিন ও সময়মতো তুলুন — মাটিতে ফেলে রাখবেন না।"} },
    { id:"vines", en:{t:"Saving vines", b:"Planting material is the bottleneck: vines must stay alive between seasons. Keep a small nursery patch watered near the homestead so top cuttings are ready at Kartik."}, bn:{t:"লতা বাঁচিয়ে রাখা", b:"রোপণ-উপকরণই বড় বাধা: মৌসুমের মাঝে লতা বাঁচিয়ে রাখতে হয়। বসতবাড়ির কাছে ছোট নার্সারি জমিতে পানি দিয়ে রাখুন, যাতে কার্তিকে আগার কাটিং তৈরি থাকে।"} },
    { id:"cook", en:{t:"Cooking", b:"Boil, bake or roast whole in the skin to keep nutrients; a medium root is about 130 g. Leaves are also eaten as a leafy vegetable in many places — wash well and cook thoroughly."}, bn:{t:"রান্না", b:"পুষ্টি ধরে রাখতে খোসাসহ সেদ্ধ, বেক বা পোড়া করুন; মাঝারি আলু প্রায় ১৩০ গ্রাম। অনেক জায়গায় পাতাও শাক হিসেবে খাওয়া হয় — ভালো করে ধুয়ে পুরোপুরি রান্না করুন।"} }
  ];

  const QUIZ = [
    { q:{en:"Sweet potato belongs to which plant family?", bn:"মিষ্টি আলু কোন উদ্ভিদ পরিবারের?"}, opts:{en:["Morning glory (Convolvulaceae)","Nightshade (Solanaceae)","Grass (Poaceae)"], bn:["কলমি (Convolvulaceae)","সোলানেসি (Solanaceae)","ঘাস (Poaceae)"]}, a:0, why:{en:"Ipomoea batatas is a morning-glory vine; the ordinary potato is the nightshade.", bn:"Ipomoea batatas কলমি জাতীয় লতা; সাধারণ আলু সোলানেসি পরিবারের।"} },
    { q:{en:"When does DAE say to plant sweet potato in Bangladesh?", bn:"DAE অনুযায়ী বাংলাদেশে মিষ্টি আলু কখন লাগাতে হয়?"}, opts:{en:["Mid-October to end-November","March to April","July to August"], bn:["মধ্য-অক্টোবর থেকে নভেম্বরের শেষ","মার্চ থেকে এপ্রিল","জুলাই থেকে আগস্ট"]}, a:0, why:{en:"It is a rabi crop: Kartik to mid-Agrahayan, harvested around March–May.", bn:"এটি রবি ফসল: কার্তিক থেকে মধ্য অগ্রহায়ণ, তোলা হয় মার্চ–মে নাগাদ।"} },
    { q:{en:"What spacing do DAE and BAU trials use?", bn:"DAE ও BAU পরীক্ষায় কোন দূরত্ব ব্যবহার হয়?"}, opts:{en:["60 × 30 cm","30 × 30 cm","100 × 100 cm"], bn:["৬০ × ৩০ সেমি","৩০ × ৩০ সেমি","১০০ × ১০০ সেমি"]}, a:0, why:{en:"60 cm between lines, 30 cm between vines — about 55,556 cuttings per hectare.", bn:"সারিতে ৬০ সেমি, গাছে ৩০ সেমি — হেক্টরে প্রায় ৫৫,৫৫৬টি কাটিং।"} },
    { q:{en:"Which BARI variety topped the 2021–22 five-district trials?", bn:"২০২১–২২ সালের পাঁচ জেলার পরীক্ষায় কোন BARI জাত সেরা?"}, opts:{en:["BARI Mistialu-9","BARI Mistialu-12","BARI Mistialu-15"], bn:["BARI মিষ্টিআলু-৯","BARI মিষ্টিআলু-১২","BARI মিষ্টিআলু-১৫"]}, a:1, why:{en:"Mistialu-12 gave 39.88 t/ha marketable roots, the highest of the five tested.", bn:"মিষ্টিআলু-১২ দিয়েছে ৩৯.৮৮ টন/হেক্টর বাজারজাতযোগ্য শিকড়, পরীক্ষিত পাঁচটির মধ্যে সর্বোচ্চ।"} },
    { q:{en:"Bangladesh's national average sweet potato yield is about…", bn:"বাংলাদেশে মিষ্টি আলুর জাতীয় গড় ফলন প্রায়…"}, opts:{en:["10.5 t/ha","25 t/ha","40 t/ha"], bn:["১০.৫ টন/হেক্টর","২৫ টন/হেক্টর","৪০ টন/হেক্টর"]}, a:0, why:{en:"About 10.5 t/ha nationally, versus up to ~40 in trials — the yield gap.", bn:"জাতীয়ভাবে প্রায় ১০.৫ টন/হেক্টর, পরীক্ষায় ~৪০ পর্যন্ত — এটাই ফলনের ব্যবধান।"} },
    { q:{en:"Orange-fleshed sweet potato is rich in…", bn:"কমলা-শাঁসের মিষ্টি আলুতে বেশি থাকে…"}, opts:{en:["Vitamin D","Beta-carotene (vitamin A)","Vitamin B12"], bn:["ভিটামিন ডি","বিটা-ক্যারোটিন (ভিটামিন এ)","ভিটামিন বি১২"]}, a:1, why:{en:"8,509 µg beta-carotene per 100 g raw — 709 µg vitamin A RAE (USDA).", bn:"১০০ গ্রাম কাঁচায় ৮,৫০৯ মাইক্রোগ্রাম বিটা-ক্যারোটিন — ৭০৯ মাইক্রোগ্রাম ভিটামিন এ RAE (USDA)।"} },
    { q:{en:"How is sweet potato planted?", bn:"মিষ্টি আলু কীভাবে লাগানো হয়?"}, opts:{en:["True seed","Whole tubers","Vine cuttings"], bn:["সত্যিকারের বীজ","আস্ত কন্দ","লতার কাটিং"]}, a:2, why:{en:"25–30 cm top vine cuttings, two or three nodes buried.", bn:"২৫–৩০ সেমি আগার লতার কাটিং, দুই-তিনটি গিঁট মাটির নিচে।"} },
    { q:{en:"Why does the March–May harvest matter?", bn:"মার্চ–মে মাসের ফসল কেন গুরুত্বপূর্ণ?"}, opts:{en:["It bridges a lean rice-shortage period","It avoids all rain","Prices are fixed by law"], bn:["চালের টানের অভাবের সময় পূরণ করে","সব বৃষ্টি এড়ায়","আইনে দাম নির্দিষ্ট"]}, a:0, why:{en:"Harvest lands when rice shortages often occur, aiding seasonal food security.", bn:"ফসল ওঠে যখন প্রায়ই চালের টান পড়ে, মৌসুমি খাদ্য নিরাপত্তায় সাহায্য করে।"} }
  ];

  const DECIMAL_HA = 1 / 247.105;           // 1 decimal = 40.4686 m²
  const CUTTINGS_PER_HA = 10000 / (0.6 * 0.3); // 55,555.6
  const YIELD_LOW = 10.5, YIELD_HIGH = 39.88;  // t/ha national avg vs Mistialu-12 trial
  const FERT = { dung:[8,10], urea:[160,180], tsp:[150,170], mop:[180,200] }; // per ha, DAE
  const SERVING_G = 130;

  function planField(decimal, pricePerKg) {
    if (!Number.isFinite(decimal) || decimal <= 0 || decimal > 100000) return { error: "area" };
    if (pricePerKg !== null && pricePerKg !== undefined && pricePerKg !== "" &&
        (!Number.isFinite(pricePerKg) || pricePerKg < 0 || pricePerKg > 100000)) return { error: "price" };
    const ha = decimal * DECIMAL_HA;
    const lowKg = ha * YIELD_LOW * 1000, highKg = ha * YIELD_HIGH * 1000;
    const fert = {};
    for (const k in FERT) fert[k] = [FERT[k][0] * ha, FERT[k][1] * ha];
    const out = { ha, cuttings: Math.round(ha * CUTTINGS_PER_HA), lowKg, highKg, fert };
    if (pricePerKg) { out.lowTk = lowKg * pricePerKg; out.highTk = highKg * pricePerKg; }
    return out;
  }
  function kitchen(servings) {
    if (!Number.isInteger(servings) || servings < 1 || servings > 10000) return { error: "servings" };
    const grams = servings * SERVING_G;
    return { grams, kcal: Math.round(grams * 0.86), vitA: Math.round(grams * 7.09) };
  }
  function searchVarieties(q, group) {
    q = (q || "").trim().toLowerCase();
    return VARIETIES.filter(v =>
      (!group || group === "all" || v.group === group) &&
      (!q || v.en.n.toLowerCase().includes(q) || v.bn.n.includes(q) ||
       v.en.d.toLowerCase().includes(q) || v.bn.d.includes(q) || v.flesh.includes(q)));
  }
  function validateLog(e, today) {
    if (!e || typeof e !== "object") return "entry";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return "date";
    if (e.date > today) return "future";
    if (!Number.isFinite(e.kg) || e.kg <= 0 || e.kg > 1000000) return "kg";
    if (typeof e.variety !== "string" || e.variety.length > 60) return "variety";
    if (typeof e.note !== "string" || e.note.length > 200) return "note";
    return null;
  }
  function validateImport(obj, today) {
    if (!obj || typeof obj !== "object" || obj.app !== "sweet-potato-bd") return "app";
    if (!Array.isArray(obj.log) || obj.log.length > 5000) return "log";
    for (const e of obj.log) { const r = validateLog(e, today); if (r) return r; }
    if (!Array.isArray(obj.favs) || obj.favs.some(f => !VARIETIES.some(v => v.id === f))) return "favs";
    return null;
  }
  function gradeQuiz(answers) {
    if (!Array.isArray(answers) || answers.length !== QUIZ.length) return { error: "answers" };
    let score = 0;
    const marks = QUIZ.map((q, i) => { const ok = answers[i] === q.a; if (ok) score++; return ok; });
    return { score, total: QUIZ.length, marks };
  }
  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function bnNum(s) { return String(s).replace(/[0-9]/g, d => BN_DIGITS[+d]); }

  return { FACTS, VARIETIES, QUALITY, QUIZ, DECIMAL_HA, CUTTINGS_PER_HA,
           YIELD_LOW, YIELD_HIGH, FERT, SERVING_G,
           planField, kitchen, searchVarieties, validateLog, validateImport, gradeQuiz, bnNum };
});
