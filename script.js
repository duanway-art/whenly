const screenshots = {
  zh: [
    "./screenshots/1.png",
    "./screenshots/2.png",
    "./screenshots/3.png",
    "./screenshots/4.png",
    "./screenshots/5.png",
    "./screenshots/6.png",
    "./screenshots/7.png",
    "./screenshots/8.png",
  ],
  en: [
    "./screenshots_en/11.png",
    "./screenshots_en/22.png",
    "./screenshots_en/33.png",
    "./screenshots_en/44.png",
    "./screenshots_en/55.png",
    "./screenshots_en/66.png",
    "./screenshots_en/77.png",
    "./screenshots_en/88.png",
  ],
};

const dict = {
  zh: {
    nav_privacy: "隐私政策",
    nav_agreement: "用户协议",
    nav_download: "下载 App",
    legal_back: "← 返回首页",
    legal_privacy_title: "隐私政策",
    legal_agreement_title: "用户协议",
    page_title_home: "时笺 Whenly - 把今天，交给时间",
    page_title_privacy: "隐私政策 · 时笺 Whenly",
    page_title_agreement: "用户协议 · 时笺 Whenly",
    hero_eyebrow: "给未来的一封信",
    hero_title: "把今天，交给时间",
    hero_text:
      "时笺是一个安静的时间信箱。写下此刻的心意，封存后只在约定日期启封。你可以寄给未来的自己，也可以寄给你珍视的人。",
    hero_cta_1: "了解功能",
    hero_cta_2: "查看 Pro",
    quote: "“有些话，只有在对的时间读到，才拥有完整的意义。”",
    quote_author: "- 一个相信时间的人",
    features_title: "核心功能",
    f1_title: "写一封信，寄给未来",
    f1_text: "写下文字，选择收件人，记录今天想留下的话。",
    f2_title: "约定启封时间",
    f2_text: "每封信都可以设置开启日期；未到时间前无法阅读正文。",
    f3_title: "封存并等待",
    f3_text: "信件像被时间收起，静静沉睡，直到与你约定的那一天。",
    f4_title: "到时启封，温柔重逢",
    f4_text: "时间会改变读信的人。启封时，读到的不只是文字，还有一路成长。",
    f5_title: "再次封存（再封存）",
    f5_text: "如果还没准备好，你可以重新设定启封日期，与未来再约一次相见。",
    f6_title: "时间轴与垃圾桶管理",
    f6_text: "按解锁时间查看信件，支持删除与恢复，管理更清晰。",
    shots_title: "界面截图",
    pro_title: "时笺 Pro",
    pro_intro: "解锁无限封存信件与完整主题能力，提供月付、年付与一次性买断。",
    pro_monthly: "月订阅",
    pro_yearly: "年订阅",
    pro_lifetime: "永久买断",
    per_month: "/月",
    per_year: "/年",
    lifetime: " 一次性",
    privacy_title: "隐私与数据",
    privacy_text: "默认本地优先，支持 iCloud 同步。首封欢迎信仅保存在本机，不上传 iCloud。",
    platform_title: "平台支持",
    platform_text: "iOS 17+，SwiftUI 原生体验。界面支持中文与英文。",
    download_title: "开始你的第一封信",
    download_text: "愿每一份心意，都不负等待。",
    download_button: "即将登陆 App Store",
    coming_soon: "即将上线敬请期待！",
    coming_soon_ok: "好的",
    footer_text: "真正值得等待的，是未来与你温柔重逢的那一天。"
  },
  en: {
    nav_privacy: "Privacy Policy",
    nav_agreement: "User Agreement",
    nav_download: "Download App",
    legal_back: "← Back to Home",
    legal_privacy_title: "Privacy Policy",
    legal_agreement_title: "User Agreement",
    page_title_home: "Whenly - Leave Today To Time",
    page_title_privacy: "Privacy Policy · Whenly",
    page_title_agreement: "User Agreement · Whenly",
    hero_eyebrow: "A Letter To The Future",
    hero_title: "Leave Today To Time",
    hero_text:
      "Whenly is a quiet mailbox across time. Seal your words now, then open them only on the day you promised. Write to your future self or someone you cherish.",
    hero_cta_1: "Explore Features",
    hero_cta_2: "View Pro",
    quote: '"Some words only become complete when read at the right time."',
    quote_author: "- Someone who believes in time",
    features_title: "Core Features",
    f1_title: "Write A Letter To The Future",
    f1_text: "Capture what matters today and choose who should receive it.",
    f2_title: "Set An Unlock Date",
    f2_text: "Every letter has a scheduled opening time; content stays locked before then.",
    f3_title: "Seal And Wait",
    f3_text: "Your letter rests quietly with time until the day you agreed on.",
    f4_title: "Open On Time, Reunite Gently",
    f4_text: "Time changes the reader. Opening a letter brings back both words and growth.",
    f5_title: "Reseal If You Are Not Ready",
    f5_text: "You can set a new date and seal the same letter again for another future meeting.",
    f6_title: "Timeline And Trash Management",
    f6_text: "View letters by unlock time, and manage them with delete and restore actions.",
    shots_title: "UI Screenshots",
    pro_title: "Whenly Pro",
    pro_intro: "Unlock unlimited letters and full theme capabilities with monthly, yearly, or lifetime plans.",
    pro_monthly: "Monthly",
    pro_yearly: "Yearly",
    pro_lifetime: "Lifetime",
    per_month: "/mo",
    per_year: "/yr",
    lifetime: " one-time",
    privacy_title: "Privacy And Data",
    privacy_text: "Local-first by default with optional iCloud sync. The welcome letter stays on-device only.",
    platform_title: "Platform",
    platform_text: "Built with SwiftUI for iOS 17+ with Chinese and English interfaces.",
    download_title: "Write Your First Letter",
    download_text: "May every feeling you seal be worth the wait.",
    download_button: "Coming Soon On App Store",
    coming_soon: "Coming soon. Stay tuned!",
    coming_soon_ok: "OK",
    footer_text: "What is worth waiting for is the day you gently meet your past self again."
  }
};

const page = window.WHENLY_PAGE || { type: "home" };
const toggle = document.getElementById("lang-toggle");
const year = document.getElementById("year");

function renderLegalBody(lang) {
  const body = document.getElementById("legal-body");
  if (!body || !window.WHENLY_LEGAL) return;
  const docKey = page.doc === "agreement" ? "agreement" : "privacy";
  const text = window.WHENLY_LEGAL[lang][docKey] || "";
  body.textContent = text;
}

function setLanguage(lang) {
  const content = dict[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  if (page.type === "legal") {
    document.title =
      page.doc === "agreement"
        ? content.page_title_agreement
        : content.page_title_privacy;
  } else {
    document.title = content.page_title_home;
  }

  if (toggle) {
    toggle.textContent = lang === "zh" ? "EN" : "中文";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (content[key]) el.textContent = content[key];
  });

  const grid = document.getElementById("shot-grid");
  if (grid) {
    grid.innerHTML = screenshots[lang]
      .map(
        (src) =>
          `<figure class="shot-card">
            <img src="${src}" alt="" loading="lazy">
          </figure>`
      )
      .join("");
  }

  renderLegalBody(lang);
  localStorage.setItem("whenly_lang", lang);
}

if (toggle) {
  toggle.addEventListener("click", () => {
    const current = localStorage.getItem("whenly_lang") || "zh";
    setLanguage(current === "zh" ? "en" : "zh");
  });
}

const modal = document.getElementById("coming-soon-modal");

function openComingSoonModal() {
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeComingSoonModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".js-download").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    openComingSoonModal();
  });
});

document.querySelectorAll(".js-modal-close").forEach((el) => {
  el.addEventListener("click", closeComingSoonModal);
});

document.addEventListener("keydown", (event) => {
  if (modal && event.key === "Escape" && !modal.hidden) {
    closeComingSoonModal();
  }
});

if (year) {
  year.textContent = new Date().getFullYear();
}
setLanguage(localStorage.getItem("whenly_lang") || "zh");
