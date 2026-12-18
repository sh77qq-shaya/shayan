import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  sendPasswordResetEmail, sendEmailVerification, updateProfile, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, onSnapshot, query, where,
  connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { firebaseConfig, ADMIN_EMAILS, EMAILJS } from "./config.js?v=2";
import { T as T0 } from "./i18n.js?v=5";
import { SHOW_DEMO, DEMO } from "./demo.js?v=2";
const DEMOS = new Map((SHOW_DEMO ? DEMO : []).map(l => [l.id, { uname: "شايان للتسويق العقاري", ...l }]));

/* ---------- Firebase ---------- */
const EMU = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("emu");
const cfg = EMU ? { apiKey: "demo", authDomain: "demo-shayan.firebaseapp.com", projectId: "demo-shayan", appId: "demo" } : firebaseConfig;
const ADMINS = (EMU ? ["admin@test.com"] : ADMIN_EMAILS).map(e => e.toLowerCase());
const app = initializeApp(cfg);
const auth = getAuth(app);
const fs = getFirestore(app);
if (EMU) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(fs, "127.0.0.1", 8080); }

/* ---------- i18n ---------- */
const T = { ar: { ...T0.ar }, en: { ...T0.en } };
Object.assign(T.ar, {
  login: "دخول", register: "حساب جديد", f_pass: "كلمة المرور", f_pass2: "تأكيد كلمة المرور", forgot: "نسيت كلمة المرور؟", logout: "تسجيل الخروج",
  reset_h: "استعادة كلمة المرور", reset_p: "اكتب بريدك وسنرسل لك رابطاً لتعيين كلمة مرور جديدة.", send_link: "إرسال الرابط", back_login: "رجوع لتسجيل الدخول",
  reset_sent: "أرسلنا رابط تعيين كلمة المرور إلى بريدك. تحقق من صندوق الوارد أو الرسائل غير المرغوبة.", agree: "بإنشاء الحساب فإنك توافق على", privacy: "سياسة الخصوصية وشروط الاستخدام",
  need_login: "سجّل الدخول أو أنشئ حساباً جديداً لاستخدام هذه الخدمة.", pass_mismatch: "كلمتا المرور غير متطابقتين.", welcome: "أهلاً بك! تم إنشاء حسابك.",
  e_email: "البريد الإلكتروني غير صحيح.", e_inuse: "هذا البريد مسجّل مسبقاً، سجّل الدخول بدلاً من ذلك.", e_weak: "كلمة المرور ضعيفة، استخدم 6 أحرف على الأقل.",
  e_cred: "البريد أو كلمة المرور غير صحيحة.", e_many: "محاولات كثيرة، حاول بعد قليل.", e_net: "تحقق من اتصال الإنترنت.",
  lock_h: "أهلاً بك في شايان للتسويق العقاري", lock_p: "سجّل الدخول أو أنشئ حساباً جديداً لتتصفح العقارات وتستخدم التطبيق.",
  verify: "لم يتم تأكيد بريدك بعد. افتح الرسالة التي أرسلناها لك واضغط رابط التأكيد.", resend: "إعادة إرسال رسالة التأكيد", resent: "أرسلنا رسالة التأكيد مرة أخرى.", hi: "مرحباً",
  demo_b: "مثال", demo_note: "هذا إعلان مثال لتوضيح شكل التطبيق فقط، وليس عقاراً حقيقياً معروضاً للبيع."
});
Object.assign(T.en, {
  login: "Sign in", register: "New account", f_pass: "Password", f_pass2: "Confirm password", forgot: "Forgot password?", logout: "Sign out",
  reset_h: "Reset your password", reset_p: "Enter your email and we will send you a link to set a new password.", send_link: "Send link", back_login: "Back to sign in",
  reset_sent: "We sent a password reset link to your email. Check your inbox or spam folder.", agree: "By creating an account you agree to the", privacy: "Privacy policy and terms of use",
  need_login: "Sign in or create a new account to use this service.", pass_mismatch: "Passwords do not match.", welcome: "Welcome! Your account was created.",
  e_email: "The email address is not valid.", e_inuse: "This email is already registered. Sign in instead.", e_weak: "Password is too weak, use at least 6 characters.",
  e_cred: "Wrong email or password.", e_many: "Too many attempts, try again shortly.", e_net: "Check your internet connection.",
  lock_h: "Welcome to SHAYAN REAL ESTATE", lock_p: "Sign in or create a new account to browse properties and use the app.",
  verify: "Your email is not confirmed yet. Open the message we sent you and tap the confirmation link.", resend: "Resend confirmation email", resent: "Confirmation email sent again.", hi: "Hello",
  demo_b: "Sample", demo_note: "This is a sample listing that shows how the app looks. It is not a real property for sale."
});

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = u => /^https:\/\//i.test(String(u || "")) ? String(u) : "";
let lang = "ar"; try { lang = localStorage.getItem("shy_lang") || "ar"; } catch (e) {}
const t = k => T[lang][k] ?? T.ar[k] ?? k;
const SVCS = ["plumb", "elec", "ac", "paint", "carp", "clean", "pest", "other"];
const CITIES = { ar: ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "الظهران", "الأحساء", "القطيف", "الطائف", "أبها", "خميس مشيط", "تبوك", "بريدة", "عنيزة", "حائل", "جازان", "نجران", "الباحة", "ينبع", "الجبيل", "بيشة", "سكاكا", "عرعر"],
  en: ["Riyadh", "Jeddah", "Makkah", "Madinah", "Dammam", "Khobar", "Dhahran", "Al-Ahsa", "Qatif", "Taif", "Abha", "Khamis Mushait", "Tabuk", "Buraydah", "Unaizah", "Hail", "Jazan", "Najran", "Al-Baha", "Yanbu", "Jubail", "Bisha", "Sakaka", "Arar"] };

const S = { user: null, uid: null, admin: false, authReady: false, ready: false, profile: null,
  pub: new Map(), mine: new Map(), all: new Map(), myMaint: new Map(), allMaint: new Map(), myFb: new Map(), allFb: new Map(), users: new Map(),
  filters: { cat: "", type: "", city: "", min: "", max: "", q: "" }, adTab: "pending", pics: [], svc: "plumb", view: "home" };
const listing = id => S.all.get(id) || S.mine.get(id) || S.pub.get(id) || DEMOS.get(id);
const imgOk = u => typeof u === "string" && (u.startsWith("data:image/") || /^demo\/[\w-]+\.jpg$/.test(u));

/* ---------- ui helpers ---------- */
function applyLang() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $$("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
  $$("[data-ip]").forEach(e => e.placeholder = t(e.dataset.ip));
  $("#langBtn").textContent = lang === "ar" ? "English" : "العربية";
  $("#cities").innerHTML = CITIES[lang].concat(CITIES[lang === "ar" ? "en" : "ar"]).map(c => `<option value="${esc(c)}">`).join("");
  $("#mSvc").innerHTML = SVCS.map(s => `<option value="${s}">${esc(t("sv_" + s))}</option>`).join(""); $("#mSvc").value = S.svc;
  renderSvc(); renderAll();
}
$("#langBtn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("shy_lang", lang); } catch (e) {} applyLang(); });
let toastT; function toast(m) { const e = $("#toast"); e.textContent = m; e.style.display = "block"; clearTimeout(toastT); toastT = setTimeout(() => e.style.display = "none", 4200); }
const fmt = n => Number(n || 0).toLocaleString(lang === "ar" ? "ar-SA" : "en-US");
const fdate = ms => ms ? new Date(ms).toLocaleDateString(lang === "ar" ? "ar-SA" : "en-GB", { year: "numeric", month: "short", day: "numeric" }) : "";
const pill = s => `<span class="pill p-${esc(s === "banned" ? "rejected" : s)}">${esc(t("st_" + s))}</span>`;
const priceTxt = l => `${fmt(l.price)} ${t("sar")}${l.cat === "rent" ? " " + t(l.per === "month" ? "mo" : "yr") : ""}`;
function errMsg(e) {
  const c = e?.code || "";
  if (c.includes("invalid-email")) return t("e_email");
  if (c.includes("email-already-in-use")) return t("e_inuse");
  if (c.includes("weak-password")) return t("e_weak");
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return t("e_cred");
  if (c.includes("too-many-requests")) return t("e_many");
  if (c.includes("network") || c === "unavailable") return t("e_net");
  if (c === "resource-exhausted") return t("full");
  if (c === "permission-denied" && S.admin) return t("e_rules");
  console.error(e); return t("err");
}
function ask(html, actions) {
  const sh = $("#sheet");
  sh.innerHTML = `<button class="x" aria-label="close">×</button><div class="in">${html}<div class="row" style="margin-top:14px">${actions.map((a, i) => `<button class="btn ${a.cls || ""}" data-k="${i}">${esc(a.label)}</button>`).join("")}</div></div>`;
  openModal();
  sh.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", async () => { const a = actions[+b.dataset.k]; if (a.run) { b.disabled = true; await a.run(sh); } closeModal(); }));
}
function openModal() { $("#modal").classList.add("on"); document.body.style.overflow = "hidden"; $("#sheet .x")?.addEventListener("click", closeModal); }
function closeModal() { $("#modal").classList.remove("on"); document.body.style.overflow = ""; }
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- routing ---------- */
const VIEWS = ["home", "add", "maint", "account", "feedback", "about", "admin"];
function route() {
  let v = location.hash.slice(1); if (!VIEWS.includes(v)) v = "home"; if (v === "admin" && !S.admin) v = "home";
  const locked = !S.uid; if (locked) v = "account";
  document.body.classList.toggle("locked", locked);
  const ln = $("#lockNote"); if (ln) ln.hidden = !locked || !S.authReady;
  VIEWS.forEach(x => $("#v-" + x).classList.toggle("on", x === v));
  $$("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.v === v));
  $("#hero").style.display = v === "home" ? "" : "none";
  S.view = v;
  replyAlerts();
}
addEventListener("hashchange", () => { route(); scrollTo(0, 0); });
$("#accBtn").addEventListener("click", () => location.hash = "account");
$("#cats").addEventListener("click", e => {
  const b = e.target.closest(".cat"); if (!b) return;
  if (b.dataset.go) { location.hash = b.dataset.go; return; }
  S.filters.cat = S.filters.cat === b.dataset.c ? "" : b.dataset.c; $("#sCat").value = S.filters.cat; renderHome();
  $("#v-home").scrollIntoView({ behavior: "smooth" });
});

/* ---------- cards & home ---------- */
const fIds = { sCat: "cat", sType: "type", sCity: "city", sMin: "min", sMax: "max", sQ: "q" };
Object.keys(fIds).forEach(id => $("#" + id).addEventListener("input", e => { S.filters[fIds[id]] = e.target.value.trim(); renderHome(); }));
function card(l, mine) {
  return `<button class="card" data-open="${esc(l.id)}"><div class="ph">${imgOk(l.cover) ? `<img src="${esc(l.cover)}" alt="" loading="lazy">` : `<svg width="54" height="54" viewBox="0 0 40 40"><path d="M8 21 20 10l12 11v11H8z" fill="none" stroke="currentColor" stroke-width="2"/></svg>`}<span class="badge">${esc(t("c_" + l.cat))}</span>${l.demo ? `<span class="badge demo">${esc(t("demo_b"))}</span>` : ""}</div>
  <div class="bd"><span class="price">${esc(priceTxt(l))}</span><span class="ti">${esc(l.title)}</span>
  <span class="meta">${esc(t("ty_" + l.type))} · ${esc(fmt(l.area))} ${esc(t("m2"))} · ${esc(l.city)}${l.dist ? " – " + esc(l.dist) : ""}</span>
  ${mine ? `<span>${pill(l.status || "pending")}</span>${l.status === "rejected" && l.note ? `<span class="meta">${esc(t("note_adm"))}: ${esc(l.note)}</span>` : ""}` : ""}</div></button>`;
}
function renderHome() {
  const f = S.filters, g = $("#homeGrid");
  $("#cats").querySelectorAll(".cat[data-c]").forEach(b => b.classList.toggle("on", b.dataset.c === f.cat));
  const pub = [...S.pub.values(), ...DEMOS.values()], q = f.q.toLowerCase(), c = f.city.toLowerCase();
  const res = pub.filter(l => (!f.cat || l.cat === f.cat) && (!f.type || l.type === f.type) && (!c || String(l.city).toLowerCase().includes(c))
    && (!f.min || +l.price >= +f.min) && (!f.max || +l.price <= +f.max) && (!q || (l.title + " " + (l.dist || "") + " " + (l.desc || "")).toLowerCase().includes(q)))
    .sort((a, b) => (a.demo ? 1 : 0) - (b.demo ? 1 : 0) || (b.createdAt || 0) - (a.createdAt || 0));
  $("#homeTitle").textContent = f.cat ? t("c_" + f.cat) : t("latest");
  $("#homeCount").textContent = res.length ? `${fmt(res.length)} ${t("listings_n")}` : "";
  g.innerHTML = res.length ? res.map(l => card(l)).join("") : `<div class="empty" style="grid-column:1/-1">${esc(S.ready ? (pub.length ? t("no_match") : t("no_ads")) : t("loading"))}</div>`;
}
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openListing(b.dataset.open); });

/* ---------- listing detail ---------- */
async function openListing(id) {
  const l = listing(id); if (!l) return;
  const mine = l.uid === S.uid, st = l.status || "pending";
  const tel = String(l.phone || "").replace(/[^\d+]/g, ""), wa = tel.replace(/^\+/, "").replace(/^00/, "").replace(/^0/, "966");
  const loc = safeUrl(l.loc), n = (l.imgs || []).length;
  $("#sheet").innerHTML = `<button class="x" aria-label="close">×</button>
  <div class="gal" id="gal">${(l.imgs || []).map(() => `<div><span class="mute">${esc(t("loading"))}</span></div>`).join("") || `<div><span class="mute">—</span></div>`}</div>
  ${n > 1 ? `<div class="galnav"><button class="btn alt" id="gPrev">${esc(t("prev"))}</button><button class="btn alt" id="gNext">${esc(t("next"))}</button></div>` : ""}
  <div class="in">
   <div class="row" style="justify-content:space-between"><span class="price" style="font-size:26px">${esc(priceTxt(l))}</span>${(mine || S.admin) ? pill(st) : ""}</div>
   <h2 style="margin-top:6px">${esc(l.title)}</h2>
   <div class="dl">
    <div><small>${esc(t("f_cat"))}</small><b>${esc(t("c_" + l.cat))}</b></div><div><small>${esc(t("f_type"))}</small><b>${esc(t("ty_" + l.type))}</b></div>
    <div><small>${esc(t("f_area"))}</small><b>${esc(fmt(l.area))}</b></div><div><small>${esc(t("f_city"))}</small><b>${esc(l.city)}${l.dist ? " – " + esc(l.dist) : ""}</b></div>
    ${l.rooms ? `<div><small>${esc(t("f_rooms"))}</small><b>${esc(fmt(l.rooms))}</b></div>` : ""}
    <div><small>${esc(t("posted_by"))}</small><b>${esc(l.uname || t("no_profile_name"))}</b></div><div><small>${esc(t("date"))}</small><b>${esc(fdate(l.createdAt))}</b></div>
   </div>
   <p class="desc">${esc(l.desc)}</p>
   ${l.demo ? `<div class="note">${esc(t("demo_note"))}</div>` : `<div class="row">
    <a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="tel:${esc(tel)}">${esc(t("call"))}: <span dir="ltr" style="margin-inline-start:6px">${esc(l.phone)}</span></a>
    ${l.wa && wa ? `<a class="btn alt" style="display:inline-flex;align-items:center;text-decoration:none" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(t("wa"))}</a>` : ""}
    ${loc ? `<a class="btn alt" style="display:inline-flex;align-items:center;text-decoration:none" href="${esc(loc)}" target="_blank" rel="noopener">${esc(t("map"))}</a>` : ""}
   </div>`}
   ${l.demo ? "" : `<div class="row" style="margin-top:16px">
    ${!mine ? `<button class="btn alt" id="dReport">${esc(t("report"))}</button>` : ""}
    ${mine || S.admin ? `<button class="btn red" id="dDel">${esc(t("del"))}</button>` : ""}
    ${S.admin && st !== "approved" ? `<button class="btn ok" id="dAppr">${esc(t("approve"))}</button>` : ""}
    ${S.admin && st !== "rejected" ? `<button class="btn alt" id="dRej">${esc(t("reject"))}</button>` : ""}
   </div>`}
  </div>`;
  openModal();
  const gal = $("#gal"), dir = lang === "ar" ? -1 : 1;
  $("#gPrev")?.addEventListener("click", () => gal.scrollBy({ left: -gal.clientWidth * dir, behavior: "smooth" }));
  $("#gNext")?.addEventListener("click", () => gal.scrollBy({ left: gal.clientWidth * dir, behavior: "smooth" }));
  $("#dDel")?.addEventListener("click", () => delListing(l));
  $("#dAppr")?.addEventListener("click", () => setStatus(l.id, "approved"));
  $("#dRej")?.addEventListener("click", () => rejectDlg(l.id));
  $("#dReport")?.addEventListener("click", () => S.uid ? reportDlg(l) : (closeModal(), location.hash = "account", toast(t("need_login"))));
  if (l.demo) { l.imgs.forEach((u, i) => { const im = new Image(); im.alt = ""; im.src = u; gal.children[i]?.replaceChildren(im); }); return; }
  (l.imgs || []).forEach(async (iid, i) => {
    try {
      const s = await getDoc(doc(fs, "imgs", iid)); const d = s.exists() && s.data().data; const slot = gal.children[i];
      if (slot && typeof d === "string" && d.startsWith("data:image/")) { const im = new Image(); im.alt = ""; im.src = d; slot.replaceChildren(im); }
    } catch (e) {}
  });
}
function delListing(l) {
  ask(`<h3>${esc(t("confirm_del"))}</h3><p>${esc(l.title)}</p>`, [{ label: t("del"), cls: "red", run: async () => {
    try { await deleteDoc(doc(fs, "listings", l.id)); for (const i of l.imgs || []) await deleteDoc(doc(fs, "imgs", i)).catch(() => {}); toast(t("saved")); }
    catch (e) { toast(errMsg(e)); }
  } }, { label: t("cancel"), cls: "alt" }]);
}
async function setStatus(id, status, note = "") {
  try { await updateDoc(doc(fs, "listings", id), { status, note, reviewedAt: Date.now() }); toast(t("saved")); closeModal(); } catch (e) { toast(errMsg(e)); }
}
function rejectDlg(id) {
  ask(`<h3>${esc(t("reject"))}</h3><label>${esc(t("reject_note"))}<textarea id="rjNote" maxlength="300"></textarea></label>`,
    [{ label: t("reject"), cls: "red", run: async sh => { await setStatus(id, "rejected", sh.querySelector("#rjNote").value.trim()); } }, { label: t("cancel"), cls: "alt" }]);
}
function reportDlg(l) {
  ask(`<h3>${esc(t("report"))}</h3><p class="mute">${esc(l.title)}</p><label>${esc(t("report_ph"))}<textarea id="rpText" maxlength="1000"></textarea></label>`,
    [{ label: t("send"), run: async sh => { const x = sh.querySelector("#rpText").value.trim(); if (x) await addFb("report", x, l.id); } }, { label: t("cancel"), cls: "alt" }]);
}

/* ---------- gates ---------- */
function gate() {
  if (!S.authReady) return t("loading");
  if (!S.uid) return "login";
  if (S.profile?.banned) return t("banned");
  return "";
}
function renderGates() {
  const g = gate();
  for (const [box, form] of [["#addGate", "#addForm"], ["#mGate", "#mForm"], ["#fGate", "#fForm"]]) {
    $(box).innerHTML = g === "login" ? `<div class="note">${esc(t("need_login"))} <a href="#account">${esc(t("login"))}</a></div>` : g ? `<div class="note">${esc(g)}</div>` : "";
    $(form).hidden = g === "login";
    $(form).querySelectorAll("input,select,textarea,button").forEach(e => e.disabled = !!g);
  }
  $("#authBox").hidden = !!S.uid || !S.authReady; $("#profBox").hidden = !S.uid;
  $("#accBtn").textContent = S.uid ? (S.profile?.name?.split(" ")[0] || t("myacc")) : t("login");
  const vn = $("#verifyNote");
  vn.innerHTML = S.user && !S.user.emailVerified ? `<div class="note">${esc(t("verify"))} <button class="linkbtn" id="resendV">${esc(t("resend"))}</button></div>` : "";
  $("#resendV")?.addEventListener("click", async () => { try { await sendEmailVerification(S.user); toast(t("resent")); } catch (e) { toast(errMsg(e)); } });
}

/* ---------- auth forms ---------- */
function showAuth(which) {
  $("#loginForm").hidden = which !== "login"; $("#regForm").hidden = which !== "register"; $("#resetForm").hidden = which !== "reset";
  $$(".authtabs button").forEach(b => b.classList.toggle("on", b.dataset.at === which));
}
$$(".authtabs button").forEach(b => b.addEventListener("click", () => showAuth(b.dataset.at)));
$("#forgotBtn").addEventListener("click", () => { $("#xEmail").value = $("#lEmail").value; showAuth("reset"); });
$("#backLogin").addEventListener("click", () => showAuth("login"));
auth.languageCode = "ar";
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault(); $("#lErr").textContent = ""; const b = e.submitter; if (b) b.disabled = true;
  try { await signInWithEmailAndPassword(auth, $("#lEmail").value.trim(), $("#lPass").value); $("#loginForm").reset(); location.hash = "home"; }
  catch (err) { $("#lErr").textContent = errMsg(err); }
  if (b) b.disabled = false;
});
$("#regForm").addEventListener("submit", async e => {
  e.preventDefault(); $("#rErr").textContent = "";
  if ($("#rPass").value !== $("#rPass2").value) { $("#rErr").textContent = t("pass_mismatch"); return; }
  const b = e.submitter; if (b) b.disabled = true;
  try {
    auth.languageCode = lang;
    const name = $("#rName").value.trim(), email = $("#rEmail").value.trim();
    const cred = await createUserWithEmailAndPassword(auth, email, $("#rPass").value);
    await updateProfile(cred.user, { displayName: name });
    await setDoc(doc(fs, "users", cred.user.uid), { name, email: email.toLowerCase(), phone: $("#rPhone").value.trim(), city: $("#rCity").value.trim(), createdAt: Date.now() });
    sendEmailVerification(cred.user).catch(() => {});
    S.profile = { name, email, phone: $("#rPhone").value.trim(), city: $("#rCity").value.trim() };
    $("#regForm").reset(); toast(t("welcome")); location.hash = "home"; renderAll();
  } catch (err) { $("#rErr").textContent = errMsg(err); }
  if (b) b.disabled = false;
});
$("#resetForm").addEventListener("submit", async e => {
  e.preventDefault(); $("#xErr").textContent = "";
  try { auth.languageCode = lang; await sendPasswordResetEmail(auth, $("#xEmail").value.trim()); toast(t("reset_sent")); showAuth("login"); }
  catch (err) { $("#xErr").textContent = errMsg(err); }
});
$("#logoutBtn").addEventListener("click", async () => { await signOut(auth); location.hash = "home"; });

/* ---------- add listing ---------- */
const perToggle = () => { $("#aPer").closest("label").style.display = $("#aCat").value === "rent" ? "" : "none"; if ($("#aCat").value === "land") $("#aType").value = "land"; };
$("#aCat").addEventListener("change", perToggle);
async function shrink(file, max, limit) {
  let src; try { src = await createImageBitmap(file); } catch (e) { src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); }); }
  const w = src.width, h = src.height; let d = "";
  for (let m = max; m >= 320; m = Math.round(m * .8)) {
    const s = Math.min(1, m / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
    for (let q = .8; q >= .45; q -= .1) { d = c.toDataURL("image/jpeg", q); if (d.length <= limit) return d; }
  }
  return d;
}
async function addPics(files) {
  for (const f of files) {
    if (S.pics.length >= 6) { toast(t("max6")); break; }
    if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|heic|gif)$/i.test(f.name)) continue;
    try { S.pics.push({ full: await shrink(f, 1400, 300000), thumb: await shrink(f, 520, 45000) }); } catch (e) { toast(t("err")); }
  }
  renderPics();
}
function renderPics() { $("#aThumbs").innerHTML = S.pics.map((p, i) => `<div><img src="${esc(p.thumb)}" alt=""><button type="button" data-rm="${i}" aria-label="remove">×</button></div>`).join(""); }
$("#aThumbs").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { S.pics.splice(+b.dataset.rm, 1); renderPics(); } });
$("#aImgs").addEventListener("change", e => { addPics([...e.target.files]); e.target.value = ""; });
$("#aCam").addEventListener("change", e => { addPics([...e.target.files]); e.target.value = ""; });
$("#addForm").addEventListener("submit", async e => {
  e.preventDefault(); if (gate()) return; if (!S.pics.length) { toast(t("need_img")); return; }
  const btn = $("#aSubmit"), prog = $("#aProg"); btn.disabled = true;
  try {
    const ref = doc(collection(fs, "listings")), ids = [];
    for (let i = 0; i < S.pics.length; i++) {
      prog.textContent = `${t("uploading")} ${i + 1}/${S.pics.length}`;
      const iid = ref.id + "_" + i; await setDoc(doc(fs, "imgs", iid), { lid: ref.id, uid: S.uid, data: S.pics[i].full }); ids.push(iid);
    }
    const cat = $("#aCat").value;
    await setDoc(ref, { uid: S.uid, uname: S.profile?.name || "", status: "pending", note: "", cat, type: $("#aType").value, title: $("#aTitle").value.trim(),
      price: +$("#aPrice").value || 0, per: cat === "rent" ? $("#aPer").value : "", area: +$("#aArea").value || 0, city: $("#aCity").value.trim(), dist: $("#aDist").value.trim(),
      rooms: +$("#aRooms").value || 0, loc: safeUrl($("#aLoc").value.trim()), desc: $("#aDesc").value.trim(), phone: $("#aPhone").value.trim(), wa: $("#aWa").value === "1",
      imgs: ids, cover: S.pics[0].thumb, createdAt: Date.now() });
    $("#addForm").reset(); S.pics = []; renderPics(); perToggle(); if (S.profile?.phone) $("#aPhone").value = S.profile.phone;
    prog.textContent = ""; toast(t("sent_ad")); location.hash = "account";
  } catch (err) { prog.textContent = ""; toast(errMsg(err)); }
  btn.disabled = !!gate();
});

/* ---------- maintenance ---------- */
function renderSvc() { $("#svc").innerHTML = SVCS.map(s => `<button type="button" data-s="${s}" class="${s === S.svc ? "on" : ""}"><b>${esc(t("sv_" + s))}</b><span class="meta">${esc(t("sv_" + s + "_s"))}</span></button>`).join(""); }
$("#svc").addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (!b) return; S.svc = b.dataset.s; $("#mSvc").value = S.svc; renderSvc(); $("#mForm").scrollIntoView({ behavior: "smooth", block: "start" }); });
$("#mSvc").addEventListener("change", e => { S.svc = e.target.value; renderSvc(); });
function maintItem(r, admin) {
  const st = r.status || "new", tel = String(r.phone || "").replace(/[^\d+]/g, "");
  return `<div class="item"><div class="row"><b>${esc(t("sv_" + r.svc))} · ${esc(r.city)}</b>${pill(st)}</div>
  <span class="meta">${esc(r.addr)} · ${esc(fdate(r.createdAt))}${r.when ? " · " + esc(r.when) : ""}</span><span class="desc">${esc(r.desc)}</span>
  ${admin ? `<span class="meta">${esc(r.uname || "")} · <a href="tel:${esc(tel)}" dir="ltr">${esc(r.phone)}</a>${safeUrl(r.loc) ? ` · <a href="${esc(safeUrl(r.loc))}" target="_blank" rel="noopener">${esc(t("map"))}</a>` : ""}</span>
   <div class="row" style="justify-content:flex-start">${["new", "progress", "done"].map(s => `<button class="btn ${st === s ? "" : "alt"}" data-ms="${esc(r.id)}" data-st="${s}">${esc(t("st_" + s))}</button>`).join("")}</div>`
    : (r.note ? `<span class="meta">${esc(t("note_adm"))}: ${esc(r.note)}</span>` : "")}</div>`;
}
const byNew = m => [...m.values()].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
function renderMyMaint() { const a = byNew(S.myMaint); $("#myMaint").innerHTML = a.length ? a.map(r => maintItem(r)).join("") : `<div class="empty">${esc(t("no_req"))}</div>`; }
$("#mForm").addEventListener("submit", async e => {
  e.preventDefault(); if (gate()) return; const b = $("#mSubmit"); b.disabled = true;
  try {
    await addDoc(collection(fs, "maint"), { uid: S.uid, uname: S.profile?.name || "", status: "new", note: "", svc: $("#mSvc").value, city: $("#mCity").value.trim(),
      addr: $("#mAddr").value.trim(), when: $("#mWhen").value, phone: $("#mPhone").value.trim(), loc: safeUrl($("#mLoc").value.trim()), desc: $("#mDesc").value.trim(), createdAt: Date.now() });
    $("#mForm").reset(); $("#mSvc").value = S.svc; if (S.profile?.phone) $("#mPhone").value = S.profile.phone; toast(t("sent_req"));
  } catch (err) { toast(errMsg(err)); }
  b.disabled = !!gate();
});

/* ---------- account ---------- */
function fillProfile() {
  const p = S.profile; if (!p || $("#pForm").dataset.filled === S.uid) return;
  $("#pName").value = p.name || ""; $("#pEmail").value = p.email || S.user?.email || ""; $("#pPhone").value = p.phone || ""; $("#pCity").value = p.city || "";
  if (!$("#aPhone").value) $("#aPhone").value = p.phone || ""; if (!$("#mPhone").value) $("#mPhone").value = p.phone || "";
  $("#pForm").dataset.filled = S.uid;
}
$("#pForm").addEventListener("submit", async e => {
  e.preventDefault(); if (!S.uid) return;
  const d = { name: $("#pName").value.trim(), phone: $("#pPhone").value.trim(), city: $("#pCity").value.trim(), updatedAt: Date.now() };
  try {
    if (S.profile?.createdAt) await updateDoc(doc(fs, "users", S.uid), d);
    else await setDoc(doc(fs, "users", S.uid), { ...d, email: (S.user.email || "").toLowerCase(), createdAt: Date.now() });
    await updateProfile(S.user, { displayName: d.name }).catch(() => {}); toast(t("saved"));
  } catch (err) { toast(errMsg(err)); }
});
function renderMine() { const a = byNew(S.mine); $("#myAds").innerHTML = a.length ? a.map(l => card(l, true)).join("") : `<div class="empty" style="grid-column:1/-1">${esc(t("no_my_ads"))}</div>`; }

/* ---------- feedback ---------- */
async function addFb(kind, text, ref = "") {
  try { await addDoc(collection(fs, "feedback"), { uid: S.uid, uname: S.profile?.name || "", email: S.user?.email || "", kind, text, ref, createdAt: Date.now() }); toast(t("sent_fb")); return true; }
  catch (e) { toast(errMsg(e)); }
}
$("#fForm").addEventListener("submit", async e => { e.preventDefault(); const x = $("#fText").value.trim(); if (!x || gate()) return; if (await addFb($("#fKind").value, x)) $("#fForm").reset(); });
function fbItem(f, admin) {
  const l = f.ref && listing(f.ref);
  return `<div class="item${!admin && f.reply && !f.replySeen ? " fresh" : ""}"><div class="row"><b>${esc(t("k_" + f.kind))}</b><span class="meta">${esc(fdate(f.createdAt))}</span></div>
  <span class="desc">${esc(f.text)}</span>${admin ? `<span class="meta">${esc(f.uname || "")}${f.email ? " · " + esc(f.email) : ""}</span>` : ""}
  ${l ? `<button class="btn alt" data-open="${esc(l.id)}">${esc(l.title)}</button>` : ""}
  ${f.reply ? `<div class="reply"><b>${esc(t("fb_reply"))}</b><span class="desc">${esc(f.reply)}</span><span class="meta">${esc(fdate(f.repliedAt))}</span></div>` : ""}
  ${admin && f.reply ? `<span class="meta">${esc(t(f.replySeen ? "fb_seen" : "fb_unseen"))}${f.mailed ? " · " + esc(t("fb_mailed_ok")) : ""}</span>` : ""}
  ${admin ? `<div class="row" style="justify-content:flex-start;gap:6px"><button class="btn alt" data-fbr="${esc(f.id)}">${esc(t(f.reply ? "fb_edit_reply" : "fb_do_reply"))}</button>${f.reply && f.email ? `<a class="btn alt" href="mailto:${esc(f.email)}?subject=${encodeURIComponent(t("fb_mail_subj"))}&body=${encodeURIComponent(f.reply)}">${esc(t("fb_mail_btn"))}</a>` : ""}</div>` : ""}</div>`;
}
async function mailReply(f, reply) {
  if (!f.email || !EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) return false;
  try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: EMAILJS.serviceId, template_id: EMAILJS.templateId, user_id: EMAILJS.publicKey,
        template_params: { to_email: f.email, to_name: f.uname || "", message: f.text, reply, kind: t("k_" + f.kind) } }) });
    return r.ok;
  } catch (e) { return false; }
}
/* the sender sees a dot on the tab and a message once; the reply counts as read when they open the page */
const seenSent = new Set();
function replyAlerts() {
  const fresh = [...S.myFb.values()].filter(f => f.reply && !f.replySeen);
  $$('#tabs a[data-v="feedback"]').forEach(a => a.classList.toggle("dot", fresh.length > 0));
  if (fresh.length && !S.toldReply && S.view !== "feedback") { S.toldReply = true; toast(t("fb_new_reply")); }
  if (S.view === "feedback") fresh.filter(f => !seenSent.has(f.id)).forEach(f => { seenSent.add(f.id); updateDoc(doc(fs, "feedback", f.id), { replySeen: true }).catch(() => seenSent.delete(f.id)); });
}
function replyDlg(f) {
  ask(`<h3>${esc(t("fb_do_reply"))}</h3><p class="mute desc">${esc(f.text)}</p><label>${esc(t("fb_reply_lbl"))}<textarea id="fbReply" maxlength="1000">${esc(f.reply || "")}</textarea></label>
    <p class="mute">${esc(t("fb_quick"))}</p><div class="row" style="flex-wrap:wrap;gap:6px">${["fb_q_thanks", "fb_q_bug", "fb_q_complaint", "fb_q_report"].map(k => `<button type="button" class="btn alt" data-q="${k}">${esc(t(k + "_l"))}</button>`).join("")}</div>`,
    [{ label: t("send"), run: async sh => {
      const x = sh.querySelector("#fbReply").value.trim(); if (!x) return;
      try { await updateDoc(doc(fs, "feedback", f.id), { reply: x, repliedAt: Date.now(), replySeen: false, mailed: false }); } catch (e) { toast(errMsg(e)); return; }
      const m = await mailReply(f, x);
      if (m) updateDoc(doc(fs, "feedback", f.id), { mailed: true }).catch(() => {});
      toast(t(m ? "fb_sent_mail" : f.email && EMAILJS.publicKey ? "fb_sent_nomail" : "saved"));
    } }, { label: t("cancel"), cls: "alt" }]);
  const sh = $("#sheet");
  sh.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => { const ta = sh.querySelector("#fbReply"); ta.value = t(b.dataset.q); ta.focus(); }));
}
function renderMyFb() { const a = byNew(S.myFb); $("#myFb").innerHTML = a.length ? a.map(f => fbItem(f)).join("") : `<div class="empty">${esc(t("no_fb"))}</div>`; }

/* ---------- admin ---------- */
$("#adTabs").addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return; S.adTab = b.dataset.a; $$("#adTabs button").forEach(x => x.classList.toggle("on", x === b)); renderAdmin(); });
function renderAdmin() {
  if (!S.admin) return;
  const all = byNew(S.all), pend = all.filter(l => (l.status || "pending") === "pending"), maints = byNew(S.allMaint), openM = maints.filter(r => r.status !== "done");
  $("#aStats").innerHTML = [[S.users.size, "s_users"], [all.filter(l => l.status === "approved").length, "s_ads"], [pend.length, "s_pending"], [openM.length, "s_maint"]]
    .map(([n, k]) => `<div class="stat"><b>${esc(fmt(n))}</b>${esc(t(k))}</div>`).join("");
  const body = $("#adBody"), tab = S.adTab;
  if (tab === "pending") body.innerHTML = pend.length ? `<div class="grid">${pend.map(l => card(l, true)).join("")}</div>` : `<div class="empty">${esc(t("nothing_pending"))}</div>`;
  if (tab === "ads") body.innerHTML = all.length ? `<div class="grid">${all.map(l => card(l, true)).join("")}</div>` : `<div class="empty">${esc(t("no_ads"))}</div>`;
  if (tab === "users") {
    const us = byNew(S.users);
    body.innerHTML = us.length ? `<div class="list">${us.map(p => {
      const n = all.filter(l => l.uid === p.id).length, b = !!p.banned;
      return `<div class="item"><div class="row"><b>${esc(p.name)}</b>${b ? pill("banned") : ""}</div><span class="meta">${esc(p.email)} · <span dir="ltr">${esc(p.phone)}</span>${p.city ? " · " + esc(p.city) : ""}</span>
      <span class="meta">${esc(fmt(n))} ${esc(t("listings_n"))} · ${esc(fdate(p.createdAt))}</span>${p.id !== S.uid ? `<div><button class="btn ${b ? "ok" : "red"}" data-ban="${esc(p.id)}" data-b="${b ? 0 : 1}">${esc(t(b ? "unban" : "ban"))}</button></div>` : ""}</div>`;
    }).join("")}</div>` : `<div class="empty">${esc(t("no_fb"))}</div>`;
  }
  if (tab === "maint") body.innerHTML = maints.length ? `<div class="list">${maints.map(r => maintItem(r, true)).join("")}</div>` : `<div class="empty">${esc(t("no_req"))}</div>`;
  if (tab === "fb") { const a = byNew(S.allFb); body.innerHTML = a.length ? `<div class="list">${a.map(f => fbItem(f, true)).join("")}</div>` : `<div class="empty">${esc(t("no_fb"))}</div>`; }
}
$("#adBody").addEventListener("click", async e => {
  const b = e.target.closest("[data-ban]");
  if (b) { b.disabled = true; try { await updateDoc(doc(fs, "users", b.dataset.ban), { banned: b.dataset.b === "1" }); toast(t("saved")); } catch (err) { toast(errMsg(err)); } return; }
  const r = e.target.closest("[data-fbr]");
  if (r) { const f = S.allFb.get(r.dataset.fbr); if (f) replyDlg(f); return; }
  const m = e.target.closest("[data-ms]");
  if (m) { m.disabled = true; try { await updateDoc(doc(fs, "maint", m.dataset.ms), { status: m.dataset.st, updatedAt: Date.now() }); toast(t("saved")); } catch (err) { toast(errMsg(err)); } }
});

/* ---------- render ---------- */
function renderAll() { renderGates(); renderHome(); renderMine(); renderMyMaint(); renderMyFb(); fillProfile(); renderAdmin(); $("#adminTab").hidden = !S.admin; route(); }

/* ---------- data subscriptions ---------- */
const toMap = (snap, m) => { m.clear(); snap.docs.forEach(d => m.set(d.id, { id: d.id, ...d.data() })); };
let subs = [];
function listen(q, m, after) { subs.push(onSnapshot(q, s => { toMap(s, m); after?.(); renderAll(); }, e => { console.warn(e.code, e.message); renderAll(); })); }
const slowT = setTimeout(() => { if (!S.ready) { S.ready = true; renderAll(); if (!S.pub.size) $("#homeGrid").innerHTML = `<div class="empty" style="grid-column:1/-1">${esc(t("slow"))}</div>`; } }, 10000);
onSnapshot(query(collection(fs, "listings"), where("status", "==", "approved")), s => { toMap(s, S.pub); S.ready = true; clearTimeout(slowT); renderAll(); },
  e => { console.warn(e); S.ready = true; renderAll(); });

onAuthStateChanged(auth, async user => {
  subs.forEach(u => u()); subs = [];
  [S.mine, S.myMaint, S.myFb, S.all, S.allMaint, S.allFb, S.users].forEach(m => m.clear());
  S.user = user; S.uid = user?.uid || null; S.profile = null; $("#pForm").dataset.filled = "";
  S.admin = !!user && !!user.email && ADMINS.includes(user.email.toLowerCase()) && user.emailVerified;
  S.authReady = true;
  if (user) {
    subs.push(onSnapshot(doc(fs, "users", user.uid), s => { S.profile = s.exists() ? s.data() : (S.profile || null); renderAll(); }, () => {}));
    listen(query(collection(fs, "listings"), where("uid", "==", user.uid)), S.mine);
    listen(query(collection(fs, "maint"), where("uid", "==", user.uid)), S.myMaint);
    listen(query(collection(fs, "feedback"), where("uid", "==", user.uid)), S.myFb);
    if (S.admin) {
      listen(collection(fs, "listings"), S.all);
      listen(collection(fs, "maint"), S.allMaint);
      listen(collection(fs, "feedback"), S.allFb);
      listen(collection(fs, "users"), S.users);
    }
  }
  renderAll();
});

// re-check email confirmation when the person comes back to the app
async function recheck() {
  if (!S.user || S.user.emailVerified) return;
  try { await S.user.reload(); if (auth.currentUser?.emailVerified) { await auth.currentUser.getIdToken(true); location.reload(); } } catch (e) {}
}
addEventListener("focus", recheck); document.addEventListener("visibilitychange", () => { if (!document.hidden) recheck(); });

applyLang(); perToggle(); route();
