"use strict";
const assert = require("node:assert");
const SP = require("../js/core.js");
let pass = 0, fail = 0;
const test = (name, fn) => { try { fn(); pass++; console.log("ok", name); } catch (e) { fail++; console.log("FAIL", name, "-", e.message); } };

// data integrity
test("8 facts, bilingual + sourced", () => {
  assert.equal(SP.FACTS.length, 8);
  for (const f of SP.FACTS) { assert.ok(f.src && f.en.t && f.en.b && f.bn.t && f.bn.b, f.id); }
});
test("fact ids unique", () => assert.equal(new Set(SP.FACTS.map(f => f.id)).size, 8));
test("8 varieties bilingual", () => {
  assert.equal(SP.VARIETIES.length, 8);
  for (const v of SP.VARIETIES) assert.ok(v.en.n && v.en.d && v.bn.n && v.bn.d, v.id);
});
test("variety ids unique, groups valid", () => {
  assert.equal(new Set(SP.VARIETIES.map(v => v.id)).size, 8);
  for (const v of SP.VARIETIES) assert.ok(["bari", "bau", "local"].includes(v.group));
});
test("6 quality cards bilingual", () => {
  assert.equal(SP.QUALITY.length, 6);
  for (const c of SP.QUALITY) assert.ok(c.en.t && c.en.b && c.bn.t && c.bn.b, c.id);
});
test("8 quiz questions, 3 options each, valid answer", () => {
  assert.equal(SP.QUIZ.length, 8);
  for (const q of SP.QUIZ) {
    assert.equal(q.opts.en.length, 3); assert.equal(q.opts.bn.length, 3);
    assert.ok(q.a >= 0 && q.a < 3); assert.ok(q.q.en && q.q.bn && q.why.en && q.why.bn);
  }
});
test("key verified figures present in facts", () => {
  const all = SP.FACTS.map(f => f.en.b).join(" ");
  for (const s of ["39.88", "10.5", "302,073", "60 cm", "8,509", "709"]) assert.ok(all.includes(s), s);
});

// planner math
test("cuttings per ha from 60x30cm", () => assert.ok(Math.abs(SP.CUTTINGS_PER_HA - 55555.56) < 0.01));
test("33 decimal plan", () => {
  const r = SP.planField(33, null);
  assert.equal(r.cuttings, 7419);
  assert.ok(Math.abs(r.lowKg - 1402.24) < 0.1);
  assert.ok(Math.abs(r.highKg - 5325.83) < 0.1);
});
test("247.105 decimal = 1 ha yield band", () => {
  const r = SP.planField(247.105, null);
  assert.ok(Math.abs(r.ha - 1) < 1e-9);
  assert.ok(Math.abs(r.lowKg - 10500) < 0.01);
  assert.ok(Math.abs(r.highKg - 39880) < 0.01);
});
test("fertiliser scales with area (DAE per-ha)", () => {
  const r = SP.planField(247.105, null);
  assert.deepEqual(r.fert.urea, [160, 180]);
  assert.deepEqual(r.fert.dung, [8, 10]);
  assert.deepEqual(r.fert.mop, [180, 200]);
});
test("price adds value band", () => {
  const r = SP.planField(247.105, 40);
  assert.ok(Math.abs(r.lowTk - 420000) < 1);
  assert.ok(Math.abs(r.highTk - 1595200) < 1);
});
test("no price, no value", () => assert.equal(SP.planField(33, null).lowTk, undefined));
test("invalid areas rejected", () => {
  for (const a of [0, -5, NaN, Infinity, 100001, "x"]) assert.equal(SP.planField(a, null).error, "area", String(a));
});
test("invalid price rejected", () => {
  assert.equal(SP.planField(33, -1).error, "price");
  assert.equal(SP.planField(33, NaN).error, "price");
});
test("kitchen 4 servings", () => assert.deepEqual(SP.kitchen(4), { grams: 520, kcal: 447, vitA: 3687 }));
test("kitchen invalid rejected", () => {
  for (const s of [0, -1, 2.5, 10001, NaN]) assert.equal(SP.kitchen(s).error, "servings", String(s));
});

// search
test("search english", () => assert.equal(SP.searchVarieties("mistialu-12", "all").length, 1));
test("search bangla", () => assert.equal(SP.searchVarieties("কমলা সুন্দরী", "all").length, 1));
test("search flesh colour", () => assert.ok(SP.searchVarieties("purple", "all").some(v => v.id === "bau2")));
test("group filter bau", () => assert.equal(SP.searchVarieties("", "bau").length, 2));
test("group filter local", () => assert.equal(SP.searchVarieties("", "local").length, 1));
test("search no match empty", () => assert.equal(SP.searchVarieties("zzzz", "all").length, 0));
test("empty search all", () => assert.equal(SP.searchVarieties("", "all").length, 8));

// log validation
const today = "2026-12-25";
test("valid log entry", () => assert.equal(SP.validateLog({ date: "2026-12-20", variety: "Local variety", kg: 12.5, note: "" }, today), null));
test("future log rejected", () => assert.equal(SP.validateLog({ date: "2026-12-26", variety: "x", kg: 1, note: "" }, today), "future"));
test("bad kg rejected", () => {
  for (const kg of [0, -1, NaN]) assert.equal(SP.validateLog({ date: today, variety: "x", kg, note: "" }, today), "kg");
});
test("bad date rejected", () => assert.equal(SP.validateLog({ date: "25/12/2026", variety: "x", kg: 1, note: "" }, today), "date"));
test("oversized note rejected", () => assert.equal(SP.validateLog({ date: today, variety: "x", kg: 1, note: "a".repeat(201) }, today), "note"));

// import validation
test("valid import", () => assert.equal(SP.validateImport({ app: "sweet-potato-bd", log: [{ date: today, variety: "x", kg: 1, note: "" }], favs: ["bau2"] }, today), null));
test("wrong app rejected", () => assert.equal(SP.validateImport({ app: "taro-bd", log: [], favs: [] }, today), "app"));
test("unknown favourite rejected", () => assert.equal(SP.validateImport({ app: "sweet-potato-bd", log: [], favs: ["nope"] }, today), "favs"));
test("future entry in import rejected", () => assert.equal(SP.validateImport({ app: "sweet-potato-bd", log: [{ date: "2999-01-01", variety: "x", kg: 1, note: "" }], favs: [] }, today), "future"));
test("null import rejected", () => assert.equal(SP.validateImport(null, today), "app"));

// quiz
test("perfect quiz", () => {
  const r = SP.gradeQuiz(SP.QUIZ.map(q => q.a));
  assert.equal(r.score, 8); assert.equal(r.total, 8);
});
test("all wrong quiz", () => assert.equal(SP.gradeQuiz(SP.QUIZ.map(q => (q.a + 1) % 3)).score, 0));
test("unanswered quiz scores 0", () => assert.equal(SP.gradeQuiz(Array(8).fill(-1)).score, 0));
test("wrong-length answers rejected", () => assert.equal(SP.gradeQuiz([0, 1]).error, "answers"));

// digits
test("bengali digits", () => assert.equal(SP.bnNum("39.88"), "৩৯.৮৮"));
test("bnNum leaves text", () => assert.equal(SP.bnNum("Tk 40"), "Tk ৪০"));

console.log(`\n${pass}/${pass + fail} unit tests passed`);
process.exit(fail ? 1 : 0);
