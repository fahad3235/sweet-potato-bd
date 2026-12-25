"use strict";
(function () {
  const SP = window.SP;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let lang = localStorage.getItem("sweet-potato-bd-lang") === "bn" ? "bn" : "en";
  let tab = "guide";
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch { return d; } };
  let favs = load("sweet-potato-bd-favs", []);
  let log = load("sweet-potato-bd-log", []);
  const today = () => new Date().toISOString().slice(0, 10);

  const T = {
    en: { tabs:{guide:"Guide",varieties:"Varieties",planner:"Planner",quality:"Quality & Safety",log:"Harvest Log",quiz:"Quiz",data:"Data"},
      search:"Search varieties…", all:"All", bari:"BARI", bau:"BAU", local:"Local",
      noVar:"No variety matches. Try another search.", fav:"Favourite",
      field:"Field planner", area:"Area (decimal)", price:"Your price (Tk/kg, optional)", calc:"Calculate",
      cuttings:"vine cuttings at 60 × 30 cm", yieldBand:"Expected roots", natAvg:"national average 10.5 t/ha",
      trialBest:"BARI Mistialu-12 trial 39.88 t/ha", value:"Value at your price", fert:"DAE fertiliser for this plot",
      dung:"Cow dung", urea:"Urea", tsp:"TSP", mop:"MOP (potash)", est:"Estimates only — actual yield depends on variety, soil and care.",
      badArea:"Enter an area above 0 decimal (max 100,000).", badPrice:"Price must be 0 or more.",
      kitchen:"Kitchen planner", servings:"Servings (1 medium root ≈ 130 g each)", kcal:"kcal (orange flesh)", vitA:"µg vitamin A RAE (orange flesh)",
      badServ:"Servings must be a whole number from 1 to 10,000.",
      logEmpty:"No harvests logged yet. Add your first below.", date:"Date", variety:"Variety", kg:"Roots (kg)", note:"Note (optional)", add:"Add entry",
      total:"Total logged", del:"Delete", badFuture:"Date cannot be in the future.", badKg:"Enter kg above 0.", badDate:"Pick a valid date.",
      quizBest:"Best score", submit:"Check answers", score:"You scored",
      dataT:"Your data", export:"Download JSON backup", import:"Import JSON backup", erase:"Erase all my data",
      eraseHint:'Type DELETE to confirm. This removes your log, favourites and quiz best from this browser.',
      imported:"Backup imported.", badImport:"That file is not a valid Sweet Potato BD backup.", erased:"All local data erased.",
      foot:"Sweet Potato BD — offline, no accounts, no tracking. Facts source-labelled; planner figures are estimates. Verify doses with your local DAE office." },
    bn: { tabs:{guide:"গাইড",varieties:"জাত",planner:"পরিকল্পনা",quality:"মান ও নিরাপত্তা",log:"ফসল খাতা",quiz:"কুইজ",data:"ডেটা"},
      search:"জাত খুঁজুন…", all:"সব", bari:"BARI", bau:"BAU", local:"স্থানীয়",
      noVar:"কোনো জাত মিলল না। অন্য কিছু খুঁজুন।", fav:"পছন্দ",
      field:"জমির পরিকল্পনা", area:"জমি (শতাংশ/ডেসিমাল)", price:"আপনার দাম (টাকা/কেজি, ঐচ্ছিক)", calc:"হিসাব করুন",
      cuttings:"লতার কাটিং (৬০ × ৩০ সেমি দূরত্বে)", yieldBand:"প্রত্যাশিত শিকড়", natAvg:"জাতীয় গড় ১০.৫ টন/হেক্টর",
      trialBest:"BARI মিষ্টিআলু-১২ পরীক্ষা ৩৯.৮৮ টন/হেক্টর", value:"আপনার দামে মূল্য", fert:"এই জমির জন্য DAE সার",
      dung:"গোবর", urea:"ইউরিয়া", tsp:"TSP", mop:"MOP (পটাশ)", est:"শুধুই অনুমান — আসল ফলন জাত, মাটি ও পরিচর্যার ওপর নির্ভর করে।",
      badArea:"০-এর বেশি জমি দিন (সর্বোচ্চ ১,০০,০০০ শতাংশ)।", badPrice:"দাম ০ বা তার বেশি হতে হবে।",
      kitchen:"রান্নাঘরের পরিকল্পনা", servings:"পরিবেশন (প্রতিটি মাঝারি আলু ≈ ১৩০ গ্রাম)", kcal:"কিলোক্যালরি (কমলা শাঁস)", vitA:"মাইক্রোগ্রাম ভিটামিন এ RAE (কমলা শাঁস)",
      badServ:"পরিবেশন ১ থেকে ১০,০০০-এর মধ্যে পূর্ণ সংখ্যা হতে হবে।",
      logEmpty:"এখনো কোনো ফসল লেখা হয়নি। নিচে প্রথমটি যোগ করুন।", date:"তারিখ", variety:"জাত", kg:"শিকড় (কেজি)", note:"নোট (ঐচ্ছিক)", add:"যোগ করুন",
      total:"মোট লেখা", del:"মুছুন", badFuture:"তারিখ ভবিষ্যতের হতে পারে না।", badKg:"০-এর বেশি কেজি দিন।", badDate:"সঠিক তারিখ বেছে নিন।",
      quizBest:"সেরা স্কোর", submit:"উত্তর দেখুন", score:"আপনার স্কোর",
      dataT:"আপনার ডেটা", export:"JSON ব্যাকআপ নামান", import:"JSON ব্যাকআপ আনুন", erase:"আমার সব ডেটা মুছুন",
      eraseHint:"নিশ্চিত করতে DELETE লিখুন। এতে এই ব্রাউজার থেকে খাতা, পছন্দ ও কুইজের সেরা স্কোর মুছে যাবে।",
      imported:"ব্যাকআপ আনা হয়েছে।", badImport:"এই ফাইলটি সঠিক Sweet Potato BD ব্যাকআপ নয়।", erased:"সব স্থানীয় ডেটা মোছা হয়েছে।",
      foot:"Sweet Potato BD — অফলাইন, অ্যাকাউন্ট নেই, ট্র্যাকিং নেই। তথ্যে উৎস দেওয়া; পরিকল্পনার হিসাব অনুমান। সারের মাত্রা স্থানীয় DAE অফিসে যাচাই করুন।" }
  };
  const t = () => T[lang];
  const num = (n, dec) => {
    const s = Number(n).toLocaleString("en-US", { maximumFractionDigits: dec === undefined ? 0 : dec, minimumFractionDigits: dec || 0 });
    return lang === "bn" ? SP.bnNum(s) : s;
  };

  function renderTabs() {
    $("tabs").innerHTML = Object.keys(t().tabs).map(k =>
      `<button type="button" data-tab="${k}" aria-selected="${tab === k}">${t().tabs[k]}</button>`).join("");
    document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    $("langBtn").textContent = lang === "en" ? "বাংলা" : "English";
    document.documentElement.lang = lang;
    $("title").textContent = lang === "en" ? "Sweet Potato BD" : "মিষ্টি আলু BD";
    $("subtitle").textContent = lang === "en" ? "মিষ্টি আলু · Ipomoea batatas" : "Sweet Potato · Ipomoea batatas";
    $("foot").textContent = t().foot;
  }

  function viewGuide() {
    $("app").innerHTML = `<div class="grid">${SP.FACTS.map(f =>
      `<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><span class="src">${esc(f.src)}</span></article>`).join("")}</div>`;
  }

  function viewVarieties() {
    $("app").innerHTML = `
      <div class="controls">
        <input type="search" id="q" placeholder="${t().search}" aria-label="${t().search}">
        <select id="grp" aria-label="Group">
          <option value="all">${t().all}</option><option value="bari">${t().bari}</option>
          <option value="bau">${t().bau}</option><option value="local">${t().local}</option>
        </select>
      </div><div id="vlist"></div>`;
    const draw = () => {
      const list = SP.searchVarieties($("q").value, $("grp").value);
      $("vlist").innerHTML = list.length ? `<div class="grid">${list.map(v => `
        <article class="card"><h3>${esc(v[lang].n)}<span class="tag">${t()[v.group]}</span><button type="button" class="fav ${favs.includes(v.id) ? "on" : ""}" data-fav="${v.id}" aria-label="${t().fav}">★</button></h3>
        <p>${esc(v[lang].d)}</p></article>`).join("")}</div>`
        : `<div class="empty">${t().noVar}</div>`;
      document.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => {
        favs = favs.includes(b.dataset.fav) ? favs.filter(f => f !== b.dataset.fav) : [...favs, b.dataset.fav];
        localStorage.setItem("sweet-potato-bd-favs", JSON.stringify(favs)); draw();
      });
    };
    $("q").oninput = draw; $("grp").onchange = draw; draw();
  }

  function viewPlanner() {
    $("app").innerHTML = `
      <section class="panel"><h3>${t().field}</h3>
        <label for="area">${t().area}</label><input id="area" type="number" min="0" step="any" value="33">
        <label for="price">${t().price}</label><input id="price" type="number" min="0" step="any" placeholder="40">
        <p><button type="button" class="act" id="calc">${t().calc}</button></p>
        <div id="planOut"></div>
      </section>
      <section class="panel"><h3>${t().kitchen}</h3>
        <label for="serv">${t().servings}</label><input id="serv" type="number" min="1" step="1" value="4">
        <p><button type="button" class="act" id="kcalc">${t().calc}</button></p>
        <div id="kitOut"></div>
      </section>`;
    $("calc").onclick = () => {
      const priceRaw = $("price").value;
      const r = SP.planField(parseFloat($("area").value), priceRaw === "" ? null : parseFloat(priceRaw));
      if (r.error) { $("planOut").innerHTML = `<p class="err">${r.error === "price" ? t().badPrice : t().badArea}</p>`; return; }
      const f = r.fert;
      $("planOut").innerHTML = `<div class="out">
        <p><span class="big">${num(r.cuttings)}</span> ${t().cuttings}</p>
        <p>${t().yieldBand}: <strong>${num(r.lowKg)}–${num(r.highKg)} kg</strong><br>
        <small>${t().natAvg} → ${t().trialBest}</small></p>
        ${r.lowTk !== undefined ? `<p>${t().value}: <strong>Tk ${num(r.lowTk)}–${num(r.highTk)}</strong></p>` : ""}
        <p>${t().fert}: ${t().dung} ${num(f.dung[0], 2)}–${num(f.dung[1], 2)} t · ${t().urea} ${num(f.urea[0], 1)}–${num(f.urea[1], 1)} kg · ${t().tsp} ${num(f.tsp[0], 1)}–${num(f.tsp[1], 1)} kg · ${t().mop} ${num(f.mop[0], 1)}–${num(f.mop[1], 1)} kg</p>
        <p><small>${t().est}</small></p></div>`;
    };
    $("kcalc").onclick = () => {
      const r = SP.kitchen(parseInt($("serv").value, 10));
      $("kitOut").innerHTML = r.error ? `<p class="err">${t().badServ}</p>`
        : `<div class="out"><p><span class="big">${num(r.grams)} g</span> · ${num(r.kcal)} ${t().kcal} · ${num(r.vitA)} ${t().vitA}</p></div>`;
    };
  }

  function viewQuality() {
    $("app").innerHTML = `<div class="grid">${SP.QUALITY.map(c =>
      `<article class="card"><h3>${esc(c[lang].t)}</h3><p>${esc(c[lang].b)}</p></article>`).join("")}</div>`;
  }

  function viewLog() {
    const total = log.reduce((s, e) => s + e.kg, 0);
    $("app").innerHTML = `
      ${log.length ? `<p><strong>${t().total}: ${num(total, 1)} kg</strong></p>
      <table><thead><tr><th>${t().date}</th><th>${t().variety}</th><th>${t().kg}</th><th>${t().note}</th><th></th></tr></thead>
      <tbody>${log.map((e, i) => `<tr><td>${lang === "bn" ? SP.bnNum(e.date) : e.date}</td><td>${esc(e.variety)}</td><td>${num(e.kg, 1)}</td><td>${esc(e.note)}</td><td><button type="button" class="ghost" data-del="${i}">${t().del}</button></td></tr>`).join("")}</tbody></table>`
      : `<div class="empty">${t().logEmpty}</div>`}
      <section class="panel" style="margin-top:14px">
        <label for="ld">${t().date}</label><input id="ld" type="date" value="${today()}">
        <label for="lvar">${t().variety}</label>
        <select id="lvar">${SP.VARIETIES.map(v => `<option value="${esc(v.en.n)}">${esc(v[lang].n)}</option>`).join("")}</select>
        <label for="lkg">${t().kg}</label><input id="lkg" type="number" min="0" step="any">
        <label for="lnote">${t().note}</label><input id="lnote" type="text" maxlength="200">
        <p><button type="button" class="act" id="ladd">${t().add}</button></p>
        <div id="lerr"></div>
      </section>`;
    document.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      log.splice(+b.dataset.del, 1);
      localStorage.setItem("sweet-potato-bd-log", JSON.stringify(log)); viewLog();
    });
    $("ladd").onclick = () => {
      const e = { date: $("ld").value, variety: $("lvar").value, kg: parseFloat($("lkg").value), note: $("lnote").value.trim() };
      const bad = SP.validateLog(e, today());
      if (bad) { $("lerr").innerHTML = `<p class="err">${bad === "future" ? t().badFuture : bad === "kg" ? t().badKg : t().badDate}</p>`; return; }
      log.push(e); log.sort((a, b) => a.date < b.date ? -1 : 1);
      localStorage.setItem("sweet-potato-bd-log", JSON.stringify(log)); viewLog();
    };
  }

  function viewQuiz() {
    const best = localStorage.getItem("sweet-potato-bd-quiz-best");
    $("app").innerHTML = `
      ${best !== null ? `<p><strong>${t().quizBest}: ${num(+best)}/${num(SP.QUIZ.length)}</strong></p>` : ""}
      <form id="qform">${SP.QUIZ.map((q, i) => `
        <fieldset><legend>${num(i + 1)}. ${esc(q.q[lang])}</legend>
        ${q.opts[lang].map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}
        <p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
      <button type="button" class="act" id="qsub">${t().submit}</button>
      <div id="qout"></div></form>`;
    $("qsub").onclick = () => {
      const answers = SP.QUIZ.map((_, i) => {
        const sel = document.querySelector(`input[name="q${i}"]:checked`);
        return sel ? +sel.value : -1;
      });
      const r = SP.gradeQuiz(answers);
      SP.QUIZ.forEach((q, i) => {
        const w = $("why" + i); w.hidden = false;
        w.innerHTML = `${r.marks[i] ? "✓" : "✗"} ${esc(q.why[lang])}`;
        w.className = "why " + (r.marks[i] ? "ok" : "err");
      });
      const prev = +(localStorage.getItem("sweet-potato-bd-quiz-best") || 0);
      if (r.score > prev) localStorage.setItem("sweet-potato-bd-quiz-best", String(r.score));
      $("qout").innerHTML = `<div class="out"><p class="big">${t().score}: ${num(r.score)}/${num(r.total)}</p></div>`;
    };
  }

  function viewData() {
    $("app").innerHTML = `<section class="panel"><h3>${t().dataT}</h3>
      <p><button type="button" class="act" id="exp">${t().export}</button></p>
      <label for="imp">${t().import}</label><input id="imp" type="file" accept="application/json">
      <label for="eraseTxt">${t().eraseHint}</label><input id="eraseTxt" type="text" autocomplete="off">
      <p><button type="button" class="ghost" id="erase">${t().erase}</button></p>
      <div id="dout"></div></section>`;
    $("exp").onclick = () => {
      const blob = new Blob([JSON.stringify({ app: "sweet-potato-bd", version: 1, log, favs }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "sweet-potato-bd-backup.json"; a.click();
      URL.revokeObjectURL(a.href);
    };
    $("imp").onchange = () => {
      const file = $("imp").files[0]; if (!file) return;
      file.text().then(txt => {
        let obj; try { obj = JSON.parse(txt); } catch { obj = null; }
        if (!obj || SP.validateImport(obj, today())) { $("dout").innerHTML = `<p class="err">${t().badImport}</p>`; return; }
        log = obj.log; favs = obj.favs;
        localStorage.setItem("sweet-potato-bd-log", JSON.stringify(log));
        localStorage.setItem("sweet-potato-bd-favs", JSON.stringify(favs));
        $("dout").innerHTML = `<p class="ok">${t().imported}</p>`;
      });
    };
    $("erase").onclick = () => {
      if ($("eraseTxt").value !== "DELETE") return;
      log = []; favs = [];
      ["sweet-potato-bd-log", "sweet-potato-bd-favs", "sweet-potato-bd-quiz-best"].forEach(k => localStorage.removeItem(k));
      $("dout").innerHTML = `<p class="ok">${t().erased}</p>`;
    };
  }

  const VIEWS = { guide: viewGuide, varieties: viewVarieties, planner: viewPlanner, quality: viewQuality, log: viewLog, quiz: viewQuiz, data: viewData };
  function render() { renderTabs(); VIEWS[tab](); }
  $("langBtn").onclick = () => {
    lang = lang === "en" ? "bn" : "en";
    localStorage.setItem("sweet-potato-bd-lang", lang); render();
  };
  render();
})();
