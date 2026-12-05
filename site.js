// ---- settings the owner must confirm ----
const WHATSAPP = "919028039660";

const MSG = {
  rice: "Hello Shree Devtara, please send today's rate for {item}.",
  byproduct: "Hello Shree Devtara, please send today's rate for {item}.",
  paddy: "Hello Shree Devtara, I have an enquiry about paddy / custom milling.",
  sell: "Hello Shree Devtara, I want to offer stock for sale: ",
};
const waUrl = text => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(text)}`;

document.querySelectorAll(".wa-link").forEach(a => {
  const item = a.dataset.item || "rice";
  a.href = waUrl((MSG[a.dataset.msg] || MSG.rice).replace("{item}", item));
  a.target = "_blank"; a.rel = "noopener";
});

// enquiry form -> WhatsApp (nothing stored)
document.getElementById("enq").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const t = `Enquiry from shreedevtara.in\nName: ${f.get("name")}\nMobile: ${f.get("mobile")}\nProduct: ${f.get("product")}\nQuantity: ${f.get("qty") || "-"} ${f.get("unit")}\nDelivery: ${f.get("city") || "-"}`;
  window.open(waUrl(t), "_blank", "noopener");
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
  const src = el.dataset.video, poster = el.dataset.poster;
  if (!src) return;
  const img = new Image();
  img.onload = () => { el.style.backgroundImage = `url(${poster})`; el.classList.add("has-media"); };
  img.src = poster;
  const small = matchMedia("(max-width:700px)").matches || (navigator.connection && navigator.connection.saveData);
  if (autoplay && small) return;
  fetch(src, { method: "HEAD" }).then(r => {
    if (!r.ok) return;
    const v = document.createElement("video");
    Object.assign(v, { src, poster, muted: true, loop: true, playsInline: true, preload: "none" });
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
  cta_quote:"दर विचारा", hero_eyebrow:"राईस मिल · करंजखेड फाटा, नाशिक",
  hero_h1:"सॉर्टेक्स स्वच्छ तांदूळ,<br>नाशिकमध्ये तयार.",
  hero_lead:"व्यापारी, घाऊक विक्रेते व निर्यात खरेदीदारांसाठी ब्रँडेड व बल्क तांदूळ, तुकडा, कोंडा आणि तूस ट्रकने.",
  cta_rate:"आजचा दर WhatsApp वर", cta_paddy:"धान व मिलिंग चौकशी",
  st_capacity:"IEC धारक, देश व परदेश", st_sortex:"रंगानुसार निवडलेला तांदूळ", st_lines:"विभाग: P2R, R2R, कस्टम मिलिंग", st_since:"स्थापना, करंजखेड",
  b_truck:"ट्रकने पाठवणी", prod_h:"आम्ही काय विकतो", prod_sub:"दर रोज बाजारानुसार बदलतात, म्हणून आम्ही WhatsApp वर दर सांगतो.",
  g_brand:"ब्रँडेड तांदूळ, बॅगमध्ये", g_bulk:"बल्क ग्रेड", g_by:"उप-उत्पादने",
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
