/* dev/generate-demo.js — regenerates demo-output from the sample article. Node only, no APIs. */
"use strict";
const fs = require("fs"), path = require("path");
const C = require(path.join("..", "carousel-engine.js"));
const text = fs.readFileSync(path.join(__dirname, "..", "sample", "article.txt"), "utf8");
const p = C.plan(text, { hook: "question", cta: "save", handle: "demo.studio" });
fs.mkdirSync(path.join(__dirname, "..", "demo-output"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "carousel-plan.txt"), "بيانات تجريبية — أمثلة وهمية للعرض فقط\n\n" + C.asText(p));
console.log("demo-output written:", p.slides.length, "slides, trimmed:", p.trimmed);
