/* carousel-engine.js — long Arabic text -> IG carousel slide plan. Rules-based, browser + node. No APIs. */
(function (root) {
  "use strict";
  var SLIDE_SOFT = 110;   // comfortable chars per slide
  var SLIDE_MAX = 150;    // hard cap; flag above this
  var MAX_SLIDES = 10;    // IG carousel cap

  function splitSentences(text) {
    var parts = String(text).replace(/\s+/g, " ").trim().split(/(?<=[.!؟?…])\s+|(?<=[.!؟?…])/u);
    var out = [];
    parts.forEach(function (p) {
      p = p.trim();
      if (!p) return;
      if (p.length <= SLIDE_MAX) { out.push(p); return; }
      // long sentence: split on Arabic/Latin commas and semicolons
      var subs = p.split(/(?<=[،,؛;])\s*/u);
      var buf = "";
      subs.forEach(function (s) {
        if ((buf + s).length > SLIDE_MAX && buf) { out.push(buf.trim()); buf = ""; }
        if (s.length > SLIDE_MAX) {
          // last resort: hard wrap on words
          var words = s.split(" ");
          words.forEach(function (w) {
            if ((buf + " " + w).trim().length > SLIDE_MAX && buf) { out.push(buf.trim()); buf = ""; }
            buf = (buf + " " + w).trim();
          });
        } else buf = (buf + s);
      });
      if (buf.trim()) out.push(buf.trim());
    });
    return out;
  }

  function groupSlides(sentences) {
    var slides = [], buf = "";
    sentences.forEach(function (s) {
      if ((buf ? buf.length + 1 + s.length : s.length) > SLIDE_SOFT && buf) { slides.push(buf); buf = ""; }
      buf = buf ? buf + " " + s : s;
    });
    if (buf) slides.push(buf);
    return slides;
  }

  var HOOK_STYLES = [
    { id: "question", label: "سؤال", make: function (key) { return "عارف إن " + key + "؟ 👇"; } },
    { id: "bold", label: "جملة جريئة", make: function (key) { return "الحقيقة اللي محدش بيقولها عن " + key; } },
    { id: "list", label: "وعد بقايمة", make: function (key) { return key + " — كل اللي محتاج تعرفه في " + "كذا سلايد 👇"; } }
  ];
  var CTA_STYLES = [
    { id: "save", label: "احفظ + شارك", make: function (h) { return "لو الكلام عجبك: احفظ البوست وابعته لحد محتاجه 🔖" + (h ? "\n@" + h : ""); } },
    { id: "follow", label: "فولو", make: function (h) { return "تابعنا عشان الجاي أحلى 👆" + (h ? "\n@" + h : ""); } },
    { id: "comment", label: "كومنت", make: function (h) { return "إيه رأيك؟ اكتبلنا في الكومنتات 👇" + (h ? "\n@" + h : ""); } }
  ];

  function keyPhrase(text) {
    var s = splitSentences(text)[0] || String(text).slice(0, 60);
    s = s.replace(/[.!؟?…]+$/u, "").trim();
    return s.length > 50 ? s.slice(0, 47) + "…" : s;
  }

  function plan(text, opts) {
    opts = opts || {};
    var sentences = splitSentences(text);
    var firstKept = sentences[0] && sentences[0].length > 50; // long first sentence would be cut in the hook: keep it in the body
    var body = groupSlides(firstKept ? sentences : sentences.slice(1));
    var key = keyPhrase(text);
    var hookStyle = HOOK_STYLES.filter(function (h) { return h.id === opts.hook; })[0] || HOOK_STYLES[0];
    var ctaStyle = CTA_STYLES.filter(function (c) { return c.id === opts.cta; })[0] || CTA_STYLES[0];
    var slides = [{ n: 1, kind: "هوك", text: hookStyle.make(key) }];
    var room = MAX_SLIDES - 2; // hook + cta
    var trimmed = body.length > room;
    body.slice(0, room).forEach(function (t, i) { slides.push({ n: i + 2, kind: "محتوى", text: t }); });
    slides.push({ n: slides.length + 1, kind: "سي تي إيه", text: ctaStyle.make(opts.handle || "") });
    slides.forEach(function (s) {
      s.chars = s.text.length;
      s.over = s.chars > SLIDE_MAX;
    });
    return { slides: slides, trimmed: trimmed, dropped: Math.max(0, body.length - room), totalBody: body.length, softLimit: SLIDE_SOFT, hardLimit: SLIDE_MAX, keyPhrase: key };
  }

  function asText(p) {
    var lines = ["خطة كاروسيل إنستجرام (" + p.slides.length + " سلايد)", "حد النص المريح: " + p.softLimit + " حرف · الأقصى: " + p.hardLimit, ""];
    p.slides.forEach(function (s) {
      lines.push("── سلايد " + s.n + " (" + s.kind + ") — " + s.chars + " حرف" + (s.over ? " ⚠ فوق الحد" : "") + " ──");
      lines.push(s.text); lines.push("");
    });
    if (p.trimmed) lines.push("⚠ النص كان أطول من " + (p.slides.length - 2) + " سلايد محتوى — اتشال " + p.dropped + " سلايد زيادة. اختصر النص أو قسّمه لبوستين.");
    return lines.join("\n") + "\n";
  }

  var api = { plan: plan, asText: asText, splitSentences: splitSentences, HOOK_STYLES: HOOK_STYLES, CTA_STYLES: CTA_STYLES };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  else { root.CarouselEngine = api; }
})(typeof self !== "undefined" ? self : this);
