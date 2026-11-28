/* app.js — wires the form to the carousel engine. Everything runs locally. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var last = null;
  var SAMPLE = "السوشيال ميديا في مصر اتغيرت خالص في ٢٠٢٦. الفيديوهات القصيرة بقت هي الملك، والمحتوى اللي بيعلّم حاجة بيكسب أكتر من اللي بيبيع على طول. البراندات اللي فاهمة الجمهور المصري بتتكلم بالعامية مش بالفصحى، وده مش استسهال ده احترام للي بيتفرج. وأهم حاجة: الاستمرارية أهم من الفيرال. بوست واحد ترند مش هيبني براند. لكن ٣ بوستات كل أسبوع لمدة ٦ شهور؟ ده اللي بيفرق فعلا. ابدأ بجدول بسيط والتزم بيه، والأرقام هتتكلم عن نفسها.";

  CarouselEngine.HOOK_STYLES.forEach(function (h) { $("hook").insertAdjacentHTML("beforeend", '<option value="' + h.id + '">' + h.label + "</option>"); });
  CarouselEngine.CTA_STYLES.forEach(function (c) { $("cta").insertAdjacentHTML("beforeend", '<option value="' + c.id + '">' + c.label + "</option>"); });

  function run() {
    var text = $("src").value.trim();
    var err = $("err");
    if (text.length < 40) { err.style.display = "block"; err.textContent = "النص قصير أوي — الصق ٤٠ حرف على الأقل."; return; }
    err.style.display = "none";
    var p = CarouselEngine.plan(text, { hook: $("hook").value, cta: $("cta").value, handle: $("handle").value.trim().replace(/^@/, "") });
    last = p;
    var box = $("slides");
    box.innerHTML = "";
    p.slides.forEach(function (s) {
      var div = document.createElement("div");
      div.className = "slide" + (s.over ? " over" : "");
      var badgeClass = s.kind === "هوك" ? "hook" : s.kind === "سي تي إيه" ? "cta" : "body";
      div.innerHTML = '<span class="badge ' + badgeClass + '"></span><div class="txt"></div>'
        + '<div class="meta"><span class="n">سلايد ' + s.n + "</span><span class=\"cc\"></span>"
        + '<button class="copybtn" type="button">انسخ</button></div>';
      div.querySelector(".badge").textContent = s.kind;
      div.querySelector(".txt").textContent = s.text;
      div.querySelector(".cc").textContent = s.chars + " حرف" + (s.over ? " ⚠" : "");
      div.querySelector(".copybtn").addEventListener("click", function () {
        var b = this; if (!navigator.clipboard) { b.textContent = "حدد وانسخ بإيدك"; return; }
        navigator.clipboard.writeText(s.text).then(function () { b.textContent = "اتنسخ ✓"; }, function () { b.textContent = "حدد وانسخ بإيدك"; });
        setTimeout(function () { b.textContent = "انسخ"; }, 1800);
      });
      box.appendChild(div);
    });
    var tw = $("trimWarn");
    if (p.trimmed) { tw.style.display = "block"; tw.textContent = "النص اتقص: إنستجرام بيسمح بـ ١٠ سلايدات بس، فاتشال " + p.dropped + " سلايد محتوى. اختصر النص أو قسّمه لكاروسيلين."; }
    else tw.style.display = "none";
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth" });
  }

  function download(filename, text) {
    var blob = new Blob(["﻿" + text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  $("go").addEventListener("click", run);
  $("sample").addEventListener("click", function () { $("src").value = SAMPLE; run(); });
  $("dlTxt").addEventListener("click", function () { if (last) download("carousel-plan.txt", CarouselEngine.asText(last)); });
})();

/* Dev/demo helper: open index.html#demo to auto-run the sample. */
window.addEventListener("load", function () {
  if (location.hash === "#demo") {
    var b = document.getElementById("sample");
    if (b) b.click();
  }
});
