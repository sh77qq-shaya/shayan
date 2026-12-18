// إعدادات مشروع Firebase الخاص بتطبيق شايان
// Firebase web config (these values are public by design; security comes from firestore.rules)
export const firebaseConfig = {
  apiKey: "AIzaSyDW7LuM4ivSminPAwmg3ZJnl0G1OX1uC5s",
  authDomain: "shayan-real-estate-3557c.firebaseapp.com",
  projectId: "shayan-real-estate-3557c",
  storageBucket: "shayan-real-estate-3557c.firebasestorage.app",
  messagingSenderId: "391952196269",
  appId: "1:391952196269:web:d7514f1e21f5b59b4f1c24"
};

// بريد مدير التطبيق (يجب أن يطابق البريد المكتوب في firestore.rules)
export const ADMIN_EMAILS = ["sh77qq@gmail.com"];

// إرسال رد الإدارة على الملاحظات بالإيميل عبر EmailJS (اتركها فارغة لإيقاف الإرسال)
// Email the administrator's reply to feedback through EmailJS (leave empty to turn it off)
export const EMAILJS = { serviceId: "", templateId: "", publicKey: "" };
