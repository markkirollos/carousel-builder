# محوّل الكاروسيل — Carousel Builder

**النسخة الشغالة أونلاين:** [markkirollos.github.io/carousel-builder](https://markkirollos.github.io/carousel-builder/) — نفس الأداة في المتصفح من غير تنزيل.


أداة أوفلاين 100% بتحوّل أي نص طويل (مقال، بوست مدونة، ثريد) لخطة كاروسيل إنستجرام جاهزة:

- **سلايد هوك** متولّد من أول جملة، بـ ٣ ستايلات (سؤال / جملة جريئة / وعد بقايمة).
- **سلايدات محتوى** بتجمّع الجمل بذكاء جوّه حد مريح ١١٠ حرف، وأي سلايد يعدّي ١٥٠ حرف بيتعلّم بالأحمر.
- **سلايد سي تي إيه** بـ ٣ ستايلات (احفظ + شارك / فولو / كومنت) مع هاندل حسابك.
- **حد أقصى ١٠ سلايدات** زي إنستجرام بالظبط — لو النص أطول، الأداة بتقص وبتقولك بصراحة قد إيه اتشال.
- زرار **انسخ** لكل سلايد + تنزيل الخطة كلها TXT.

> **بصدق:** تقسيم الجمل قواعد محلية (علامات ترقيم وفواصل) مش ذكاء اصطناعي — راجع انسياب الجمل بعينك قبل التصميم. أول جملة بتتحول لهوك فمش بتتكرر في المحتوى.

## التشغيل (من غير أي برامج)

- **ويندوز:** دوس دبل-كليك على `start-windows.bat`
- **ماك:** دوس دبل-كليك على `start-mac.command` (أو كليك يمين ← Open أول مرة)
- **أي متصفح:** افتح ملف `index.html` على طول

مفيش تثبيت، مفيش تيرمنال، مفيش حسابات. شغال من غير إنترنت. يُفضَّل كروم أو إيدج أو فايرفوكس حديث.

## خطوات بالصور

| الخطوة ١ | الخطوة ٢ | الخطوة ٣ |
|---|---|---|
| ![خطوة ١](guide/step1.png) | ![خطوة ٢](guide/step2.png) | ![خطوة ٣](guide/step3.png) |

## تجربة سريعة

1. افتح الأداة ودوس «جرّب مثال جاهز» — هيتملى بمقال قصير من `sample/article.txt`.
2. الناتج الفعلي موجود في `demo-output/carousel-plan.txt`.

![الأداة شغالة](screenshots/demo.png)

## إيه اللي ديمو وإيه اللي حقيقي؟

| الجزء | الحالة |
|---|---|
| تقسيم الجمل والتجميع | قواعد محلية — شغالة كويس مع الترقيم العربي، وراجع الانسياب بعينك |
| الهوك والسي تي إيه | قوالب ثابتة قابلة للتعديل في `carousel-engine.js` — مش مولّدة بذكاء اصطناعي |
| حدود النص | حقيقية — ١١٠ مريح / ١٥٠ أقصى / ١٠ سلايدات |
| التصدير TXT | حقيقي |

## الترخيص

MIT — شوف ملف `LICENSE`.

---

# Carousel Builder (English)

A fully offline tool that turns long text (article, blog post, thread) into a ready Instagram carousel plan: a hook slide generated from the first sentence (3 styles), body slides that group sentences within a 110-char comfort limit (anything over 150 is flagged red), a CTA slide (3 styles) with your handle, and a hard 10-slide cap matching Instagram's limit — with an honest notice of how much got trimmed. Per-slide copy buttons and a full TXT export.

**Honest limits:** sentence splitting is local punctuation-based rules, not AI — review flow by eye before designing. The first sentence becomes the hook and isn't repeated in the body.

**Run it:** double-click `start-windows.bat` (Windows) or `start-mac.command` (Mac), or open `index.html`. No install, no terminal, works offline. Best in a recent Chrome, Edge or Firefox.

License: MIT (see `LICENSE`).
