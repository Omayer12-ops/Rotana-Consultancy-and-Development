/* ===== EDIT HERE: contact details and welcome message ===== */
const CONFIG = {
  main: "+880 1XXX-XXXXXX",       // Main Office number
  hotline: "+880 1XXX-XXXXXX",    // Hotline number
  whatsapp: "8801XXXXXXXXX",      // digits only, with country code
  email: "info@example.com",
  welcome: {
    en: "What does your project need today? Tell us, and we'll take care of the rest.",
    bn: "আপনার প্রজেক্টে আজ কী প্রয়োজন? আমাদের বলুন, বাকিটা আমাদের দায়িত্ব।"
  }
};

/* ===== Bangla text (English text lives in index.html) ===== */
const BN = {
  n1: "সেবাসমূহ", n2: "আমাদের সম্পর্কে", n3: "কীভাবে কাজ করি", n4: "যোগাযোগ",
  callbtn: "কল করুন", cab: "এই সেবার জন্য কল করুন",
  hh: "যা কিছু বানাবেন, কিনবেন বা মাপবেন, সবই এক ছাদের নিচে।",
  hp: "পরামর্শ, জমি জরিপ, নির্মাণ, নির্মাণসামগ্রী ও প্রপার্টি। একটি বিশ্বস্ত টিম, একটি ফোনকলেই।",
  hb2: "আমাদের সেবা",
  at: "এক ছাদ। এক টিম। এক কল।",
  ap: "রোটানা কনসালটেন্সি অ্যান্ড ডেভেলপমেন্ট নির্মাণ, সম্পত্তি ও উন্নয়ন-সংক্রান্ত সব পরামর্শ ও বাস্তব সমাধান এক জায়গায় এনেছে: জমি মাপ থেকে নির্মাণ, ইন্টেরিয়র ডিজাইন, খাঁটি নির্মাণসামগ্রী এবং ফ্ল্যাট কেনাবেচা পর্যন্ত।",
  v1t: "দক্ষ বিশেষজ্ঞ দল", v1p: "অভিজ্ঞ সিভিল ইঞ্জিনিয়ার, আর্কিটেক্ট ও ল্যান্ড সার্ভেয়ার একসাথে কাজ করেন।",
  v2t: "এক কলেই সঠিক বিশেষজ্ঞ", v2p: "আমাদের প্রধান অফিস বা হটলাইনে যোগাযোগ করুন; আপনার প্রজেক্ট অনুযায়ী সবচেয়ে উপযুক্ত বিশেষজ্ঞ নিয়োগ দিই।",
  v3t: "স্বচ্ছ ও বিশ্বস্ত", v3p: "দেশে ও প্রবাসে থাকা ক্লায়েন্টদের জন্য খাঁটি সামগ্রী ও সঠিক কারিগরি কাজ নিশ্চিত করি।",
  st: "আমাদের সেবাসমূহ", ss: "ছয়টি সেবা, সবই এক জায়গায়।",
  s1t: "সব ধরনের পরামর্শ সেবা", s1p: "স্থাপত্য নকশা, সিভিল ও স্ট্রাকচারাল ইঞ্জিনিয়ারিং পরামর্শ, কক্ষের নকশা, আধুনিক ইন্টেরিয়র ডিজাইন এবং সিটি কর্পোরেশন/পৌরসভা/রাজউক নকশা অনুমোদনে সহায়তা।",
  s2t: "ভূমি মানচিত্র ও জরিপ", s2p: "নির্ভুল জমি পরিমাপ, সীমানা চিহ্নিতকরণ, ডিজিটাল ভূমি জরিপ (যেমন টোটাল স্টেশন) এবং মাটি পরীক্ষার সমন্বয়।",
  s3t: "এ-টু-জেড নির্মাণ সেবা", s3p: "আবাসিক ও বাণিজ্যিক ভবনের সম্পূর্ণ টার্নকি নির্মাণ, ভিত্তি থেকে ফিনিশিং ও চূড়ান্ত হস্তান্তর পর্যন্ত।",
  s4t: "বিশ্বস্ত মান যাচাই ও তদারকি", s4p: "প্রবাসী ক্লায়েন্টদের জন্য: নির্মাণসামগ্রীর মান ও খাঁটিত্ব যাচাই এবং সাইটের কাজ, অগ্রগতি ও অবস্থা তদারকি, ছবি, ভিডিও ও রিপোর্টের মাধ্যমে স্বচ্ছ আপডেটসহ।",
  s5t: "নির্মাণসামগ্রী সরবরাহ", s5p: "যাচাইকৃত, খাঁটি নির্মাণসামগ্রী সরাসরি সরবরাহ: ইট, বালু, সিমেন্ট, রড ও অন্যান্য প্রয়োজনীয় উপকরণ।",
  s6t: "ফ্ল্যাট ও প্রপার্টি সংযোগ", s6p: "ফ্ল্যাট, অ্যাপার্টমেন্ট, জমি ও সম্পত্তির প্রকৃত ক্রেতা-বিক্রেতাকে স্বচ্ছ যাচাই-সহায়তাসহ সংযুক্ত করি।",
  ht: "কীভাবে কাজ করি",
  w1t: "যোগাযোগ করুন", w1p: "প্রধান অফিস বা হটলাইনে কল করে আপনার প্রয়োজন জানান।",
  w2t: "বিশেষজ্ঞ নিয়োগ", w2p: "আপনার প্রজেক্টের জন্য সবচেয়ে উপযুক্ত বিশেষজ্ঞ ঠিক করি।",
  w3t: "কাজ হস্তান্তর", w3p: "মানসম্মত কাজ ও খাঁটি সামগ্রী, সাথে স্পষ্ট আপডেট।",
  ct: "আপনার প্রজেক্ট নিয়ে কথা বলুন", cp: "কল করুন, মেসেজ দিন বা অফিসে আসুন। আমরা সহায়তায় প্রস্তুত।",
  lbm: "প্রধান অফিস", lbh: "হটলাইন", wa: "হোয়াটসঅ্যাপে চ্যাট করুন",
  ad: "অফিসের ঠিকানা: বাড়ি ০০, রোড ০০, ঢাকা (প্লেসহোল্ডার)",
  ft: "সর্বস্বত্ব সংরক্ষিত।"
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const digits = n => n.replace(/[^+\d]/g, "");

/* ----- phone, WhatsApp, email buttons ----- */
$$("[data-call]").forEach(a => {
  const n = CONFIG[a.dataset.call];
  a.href = "tel:" + digits(n);
  const num = $(".num", a);
  if (num) num.textContent = n;
});
$("#wa").href = "https://wa.me/" + CONFIG.whatsapp;
$("#em").href = "mailto:" + CONFIG.email;
$("#em .num").textContent = CONFIG.email;

/* ----- language toggle (English is the default) ----- */
let lang = "en";
try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.body.classList.toggle("bn", l === "bn");
  $$("[data-i18n]").forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.textContent;
    const k = el.dataset.i18n;
    el.textContent = l === "bn" ? BN[k] : el.dataset.en;
  });
  $("#wm").textContent = CONFIG.welcome[l];
  try { localStorage.setItem("lang", l); } catch (e) {}
}
$("#lang").addEventListener("click", () => applyLang(lang === "en" ? "bn" : "en"));
applyLang(lang);

/* ----- welcome screen ----- */
(function () {
  const w = $("#welcome");
  if (document.documentElement.classList.contains("seen")) return w.remove();
  const start = Date.now();
  let done = false;
  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem("welcomed", "1"); } catch (e) {}
    const bar = $(".bar i", w);
    bar.style.animation = "none";
    bar.style.width = "100%";
    setTimeout(() => {
      w.classList.add("out");
      setTimeout(() => {
        document.documentElement.classList.add("seen"); // unlocks scrolling
        w.remove();
      }, 950);
    }, 250);
  }
  const loaded = new Promise(r => (document.readyState === "complete" ? r() : addEventListener("load", r)));
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  const ready = Promise.all([loaded, fonts]);
  const minWait = new Promise(r => setTimeout(r, 2200));
  Promise.all([ready, minWait]).then(finish);
  setTimeout(finish, 4000);          // never wait longer than 4 seconds
  w.addEventListener("click", finish); // tap anywhere to skip
})();
