// ---- settings the owner must confirm ----
const WHATSAPP = "919028039660";

const MSG = {
  rice: "Hello Shree Devtara, please send today's rate for {item}.",
  byproduct: "Hello Shree Devtara, please send today's rate for {item}.",
  paddy: "Hello Shree Devtara, I have an enquiry about paddy / custom milling.",
  hello: "Hello Shree Devtara, ",
  sell: "Hello Shree Devtara, I want to offer stock for sale: ",
};
const waUrl = text => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(text)}`;

document.querySelectorAll(".wa-link").forEach(a => {
  const item = a.dataset.item || "rice";
  a.href = waUrl((MSG[a.dataset.msg] || MSG.rice).replace("{item}", item));
  a.target = "_blank"; a.rel = "noopener";
});

// menu
const burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  burger.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

// video: desktop plays the drone clip if it exists, phones get the still
function mountVideo(el, autoplay) {
  const phone = matchMedia("(max-width:700px)").matches;   // phones get the portrait cut, if there is one
  const pick = k => (phone && el.dataset[k + "M"]) || el.dataset[k];
  const src = pick("video"), poster = pick("poster");
  if (!src) return;
  const img = new Image();
  img.onload = () => { el.style.backgroundImage = `url(${poster})`; el.classList.add("has-media"); };
  img.src = poster;
  if (autoplay && navigator.connection && navigator.connection.saveData) return;   // data saver: the still only
  fetch(src, { method: "HEAD" }).then(r => {
    if (!r.ok) return;
    const v = document.createElement("video");
    const end = pick("end");                          // plays once, then fades into this still and stays on it
    Object.assign(v, { src, poster, muted: true, loop: !(autoplay && end), playsInline: true, preload: "none" });
    if (autoplay && end) {
      new Image().src = end;
      const finish = () => { el.style.backgroundImage = `url(${end})`; el.classList.add("ended"); };
      v.addEventListener("timeupdate", () => { if (v.duration && v.currentTime > v.duration - 1.4) finish(); });
      v.addEventListener("ended", finish);
    }
    if (autoplay) v.autoplay = true; else v.controls = true;
    el.appendChild(v); el.classList.add("has-media");
    if (autoplay) v.play().catch(() => {});
  }).catch(() => {});
}
mountVideo(document.getElementById("heroMedia"), true);
mountVideo(document.getElementById("filmFrame"), false);

// language toggle (headings and buttons; body text stays English for now)
const MR = {
  nav_products:"उत्पादने", nav_process:"आमची मिल", nav_services:"मिलिंग", nav_faq:"व्यापाऱ्यांसाठी", nav_contact:"संपर्क",
  cta_quote:"दर विचारा", hero_eyebrow:"दररोज 200 मेट्रिक टन मिलिंग क्षमता",
  hero_h1:"राईस मिल<br>नाशिक, महाराष्ट्र",
  hero_lead:"पूर्ण तांदूळ · तुकडा · रिजेक्शन · कोंडा · तूस", hero_loc:"न्हावा शेवा (JNPT) व हजीरा बंदरांच्या मधोमध, मोक्याच्या ठिकाणी.", proc_cap:"दररोज 200 मेट्रिक टन मिलिंग क्षमता.",
  cta_rate:"आजचा दर WhatsApp वर", cta_paddy:"धान व मिलिंग चौकशी",
  st_capacity:"IEC धारक, देश व परदेश", st_sortex:"रंगानुसार निवडलेला तांदूळ", st_lines:"विभाग: P2R, R2R, कस्टम मिलिंग", st_since:"स्थापना, करंजखेड",
  b_truck:"ट्रकने पाठवणी", prod_h:"आम्ही काय विकतो", prod_sub:"दर रोज बाजारानुसार बदलतात, म्हणून आम्ही WhatsApp वर दर सांगतो.",
  g_brand:"देवतारा ब्रँड", g_rice:"तांदूळ", p_full:"पूर्ण तांदूळ", p_full_d:"अखंड दाणा, सॉर्टेक्स स्वच्छ.", p_broken:"तुकडा तांदूळ", p_broken_d:"5% ते 25% तुकडा, तुमच्या गरजेनुसार, आमच्या स्वयंचलित मिक्सरवर मिसळून.", p_rej:"रिजेक्शन तांदूळ", p_rej_d:"कमी दर्जा, पशुखाद्य, स्टार्च व डिस्टिलरीसाठी.", p_bran:"कोंडा", p_bran_d:"पांढरा व तपकिरी, सॉल्व्हंट एक्सट्रॅक्शन व पशुखाद्यासाठी.", p_husk:"तूस", p_husk_d:"बॉयलर इंधन व वीटभट्टी.", dm_1:"30 किलो बॅग, सॉर्टेक्स स्वच्छ", dm_2:"महाराष्ट्र व गुजरात", dm_3:"ट्रकने, किमान 25 टन", dm_cta:"आजचा दर विचारा", sv_h:"नमुन्यांसाठी स्वतंत्र सर्व्हे रूम", sv_p:"प्रत्येक बॅचचा नमुना आमच्या सर्व्हे रूममध्ये खरेदीदाराने निवडलेल्या स्वतंत्र सर्व्हेयरकडून घेतला व तपासला जातो, उदा. SGS, Bureau Veritas, Intertek व Cotecna.", st_exp:"निर्यात", st_exp_p:"व्हाइट-लेबलिंग: तुमचा ब्रँड, आमच्या मिलमध्ये पॅक", st_dom:"देशांतर्गत", st_dom_p:"देवतारा ब्रँड तांदूळ: देवतारा डेली व तुकडा किंग", ct_h2:"WhatsApp वर थेट बोला", ct_p:"दर, नमुने, व्हाइट-लेबल पॅकिंग किंवा मिलला भेट: थेट मेसेज करा, आम्ही WhatsApp वर उत्तर देतो.", ct_wa:"WhatsApp वर बोला", ct_call:"फोन करा +91 90280 39660", g_brand_sub:"आमच्या देवतारा नावाने भरलेले दोन तांदूळ: पूर्ण तांदूळ व तुकडा, 30 किलो बॅगमध्ये.", g_wl:"व्हाइट-लेबलिंग", wl_h:"तुमच्या गरजेनुसार पॅकिंग", wl_p:"तुमचा ब्रँड, तुमची बॅग, तुमचे वजन. आम्ही तांदूळ मिल करून, सॉर्टेक्स करून तुमच्या लेबलखाली आमच्या स्वयंचलित पॅकिंग मशीनवर निर्यातीसाठी तयार भरतो.", wl_1:"तुमच्या छापील बॅग, तुम्ही पुरवलेल्या", wl_2:"25, 30 किंवा 50 किलो पॅक, मशीनवर वजन करून", wl_3:"पूर्ण किंवा तुकडा, सॉर्टेक्स स्वच्छ", wl_4:"IEC नोंदणीकृत निर्यातदार", wl_cta:"व्हाइट-लेबल पॅकिंगबद्दल बोला", loc_open:"Google Maps मध्ये उघडा", loc_copy:"लोकेशन कॉपी करा", silo_h:"आमची स्वतःची सायलो साठवण", silo_p:"धान स्वच्छ करून, वाळवून आमच्या स्टील सायलोमध्ये साठवले जाते आणि मिलिंगपूर्वी तिथेच मुरवले जाते, त्यामुळे पोत व शिजण्याचा दर्जा चांगला येतो.", g_bulk:"बल्क ग्रेड", g_by:"उप-उत्पादने",
  proc_h:"धानापासून बॅगपर्यंत, एकाच ठिकाणी", film_k:"मिल पहा", film_h:"स्वतः येऊन पहा.",
  film_note:"व्यापारी आणि दलालांचे मिलवर स्वागत आहे.", svc_h:"तीन मिलिंग विभाग",
  sell_h:"धान किंवा कच्चा तांदूळ विकायचा आहे?", sell_p:"आम्ही शेतकरी, मिल व व्यापाऱ्यांकडून धान, कच्चा तांदूळ व तुकडा खरेदी करतो.",
  cta_sell:"तुमचा माल सांगा", faq_h:"व्यापारी विचारतात ते प्रश्न", ct_h:"दर विचारा",
};
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => { EN[el.dataset.i18n] ??= el.innerHTML; });
let lang = localStorage.getItem("lang") || "en";
const langBtn = document.getElementById("lang");
function applyLang() {
  const d = lang === "mr" ? MR : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = d[el.dataset.i18n]; if (v) el.innerHTML = v; });
  document.documentElement.lang = lang;
  langBtn.textContent = lang === "mr" ? "English" : "मराठी";
}
langBtn.addEventListener("click", () => { lang = lang === "mr" ? "en" : "mr"; localStorage.setItem("lang", lang); applyLang(); });
applyLang();
document.getElementById("yr").textContent = new Date().getFullYear();

// copy the factory's Google Maps link
const copyBtn = document.getElementById("copyLoc");
if (copyBtn) copyBtn.addEventListener("click", async () => {
  const link = copyBtn.dataset.link, note = document.getElementById("copyNote");
  let ok = false;
  try { await navigator.clipboard.writeText(link); ok = true; } catch (e) {
    const t = Object.assign(document.createElement("textarea"), { value: link });
    t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select();
    try { ok = document.execCommand("copy"); } catch (e2) {} t.remove();
  }
  const mr = document.documentElement.lang === "mr";
  note.textContent = ok ? (mr ? "लोकेशन कॉपी झाले. WhatsApp किंवा Maps मध्ये पेस्ट करा." : "Location copied. Paste it in WhatsApp or Google Maps.")
                        : (mr ? "कॉपी झाले नाही. हा दुवा वापरा: " : "Could not copy. Use this link: ") + (ok ? "" : link);
  copyBtn.classList.toggle("done", ok);
  setTimeout(() => { note.textContent = ""; copyBtn.classList.remove("done"); }, 6000);
});

// header: see-through over the hero, solid once the page is scrolled
const head = document.querySelector(".site-head");
const setHead = () => head.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", setHead, { passive: true }); setHead();
