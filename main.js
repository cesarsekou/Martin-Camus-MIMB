// Configuration & State
let currentCurrency = 'XAF';
let currentAmount = 5000;
let currentLang = 'fr';
let currentCountry = 'CM'; // 'CM' or 'CI'

// Currency Configurations
const currencies = {
  XAF: { symbol: 'FCFA', presets: [2000, 5000, 10000], defaultVal: 5000, min: 500, max: 500000 },
  USD: { symbol: '$', presets: [5, 10, 20], defaultVal: 10, min: 1, max: 1000 },
  EUR: { symbol: '€', presets: [5, 10, 20], defaultVal: 10, min: 1, max: 1000 }
};

const conversionRates = { USD_TO_XAF: 600, EUR_TO_XAF: 655 };

// i18n Translations
const translations = {
  fr: {
    status_badge: "Coupe du Monde 2026",
    profile_title: "Journaliste Écrivain & Analyste Sportif",
    profile_bio: 'Bienvenue sur mon hub de soutien. À l\'occasion de la <strong>Coupe du Monde de la FIFA 2026</strong>, suivez mes décryptages tactiques, chroniques et directs indépendants. Votre contribution libre me permet de financer cette couverture média sans compromis. Merci pour votre soutien ! ⚽🌍',
    donation_title: "Soutien Libre",
    donation_subtitle: "Contribuez au montant de votre choix",
    notice_text: "Orange Money · Wave · Moov",
    paypal_title: "Soutenir via PayPal",
    paypal_desc: "Cartes bancaires, Visa, Mastercard, Monde entier",
    rsi_desc: "Écouter les émissions en direct",
    countdown_label: "Coup d'envoi du Mondial 2026",
    cd_days: "JOURS", cd_hours: "HRS", cd_mins: "MINS", cd_secs: "SECS",
    progress_label: "Mondial 2026",
    progress_target: "Cible : 5M FCFA",
    socials_title: "Rejoignez la communauté",
    why_title: "Pourquoi soutenir ?",
    why1_title: "Analyse Tactique",
    why1_desc: "Décryptage approfondi de chaque match, formations et stratégies d'équipes au Mondial.",
    why2_title: "Direct Terrain",
    why2_desc: "Reportages au cœur des stades du Mondial, aux USA, Canada & Mexique en exclusivité.",
    why3_title: "Voix Africaine",
    why3_desc: "Portez la voix de l'Afrique dans les médias sportifs mondiaux. Une couverture indépendante, sans compromis ! ⚽",
    ticker_title: "Contributeurs récents",
    footer_text: "© 2026 Martin Camus MIMB. Couverture média indépendante."
  },
  en: {
    status_badge: "FIFA World Cup 2026",
    profile_title: "Sports Journalist, Writer & Analyst",
    profile_bio: 'Welcome to my support hub. For the <strong>2026 FIFA World Cup</strong>, follow my independent tactical analysis, columns and live coverage across the USA, Canada & Mexico. Your free contribution funds this uncompromising media coverage. Thank you for your support! ⚽🌍',
    donation_title: "Free Support",
    donation_subtitle: "Contribute any amount you choose",
    notice_text: "Orange Money (Cameroon) · Orange Money, Wave, Moov (Ivory Coast)",
    paypal_title: "Support via PayPal",
    paypal_desc: "Credit cards, Visa, Mastercard, Worldwide",
    rsi_desc: "Listen to live broadcasts",
    countdown_label: "World Cup 2026 Kickoff",
    cd_days: "DAYS", cd_hours: "HRS", cd_mins: "MINS", cd_secs: "SECS",
    progress_label: "World Cup 2026",
    progress_target: "Target: 5M FCFA",
    socials_title: "Join the community",
    why_title: "Why support?",
    why1_title: "Tactical Analysis",
    why1_desc: "In-depth breakdown of every match, formations and team strategies at the World Cup.",
    why2_title: "Live On-Site",
    why2_desc: "Reports from the heart of World Cup stadiums in USA, Canada & Mexico, exclusively.",
    why3_title: "African Voice",
    why3_desc: "Bringing Africa's voice to the global sports stage. Independent, uncompromising coverage for the World Cup 2026. ⚽",
    ticker_title: "Recent supporters",
    footer_text: "© 2026 Martin Camus MIMB. Independent media coverage."
  }
};

// Supporters Ticker Mock Data
const supporters = [
  { name: "Samuel E.", amount: "10 000 FCFA", msg: "Force à toi, le chef !" },
  { name: "Didier T.", amount: "20 USD", msg: "Merci pour les analyses du match !" },
  { name: "Marie M.", amount: "25 000 FCFA", msg: "Journalisme de qualité, merci Martin." },
  { name: "Jean-Pierre N.", amount: "10 EUR", msg: "Toujours au top, Martin." },
  { name: "Marc K.", amount: "2 000 FCFA", msg: "En avant pour le mondial !" },
  { name: "Christian B.", amount: "5 000 FCFA", msg: "Le Cameroun est derrière toi !" },
  { name: "Hervé N.", amount: "50 USD", msg: "Soutien total depuis le Canada." },
  { name: "Awa Y.", amount: "15 000 FCFA", msg: "Fierté nationale. Bon travail !" }
];

// DOM Elements
const currencyBtns = document.querySelectorAll('.currency-btn');
const amountInput = document.getElementById('custom-amount-input');
const inputCurrencyLabel = document.getElementById('input-currency-label');

const countryBtns = document.querySelectorAll('.country-btn');
const paymentMethodsCm = document.getElementById('payment-methods-cm');
const paymentMethodsCi = document.getElementById('payment-methods-ci');

const payOrangeCmBtn = document.getElementById('pay-orange-cm');
const payOrangeCiBtn = document.getElementById('pay-orange-ci');
const payWaveCiBtn = document.getElementById('pay-wave-ci');
const payMoovCiBtn = document.getElementById('pay-moov-ci');
const payPaypalBtn = document.getElementById('pay-paypal');

const modalOrangeCm = document.getElementById('modal-orange-cm');
const modalOrangeCi = document.getElementById('modal-orange-ci');
const modalWaveCi = document.getElementById('modal-wave-ci');
const modalMoovCi = document.getElementById('modal-moov-ci');
const modalCloseBtns = document.querySelectorAll('.modal-close');
const modalOverlays = document.querySelectorAll('.modal-overlay');

const btnCopies = document.querySelectorAll('.btn-copy');
const toastNotification = document.getElementById('toast-notification');
const toastTitle = document.getElementById('toast-title');
const toastMessage = document.getElementById('toast-message');

const tickerTrack = document.getElementById('bento-ticker-track');

const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initCurrencySelector();
  initCustomAmountInput();
  initCountrySelector();
  initModals();
  initClipboard();
  initTicker();
  initCountdown();
  initLangToggle();
  initThemeToggle();

  updateUI();
});

// ==========================================
// 1. Currency Switching
// ==========================================
function initCurrencySelector() {
  currencyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currencyBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const newCurrency = btn.getAttribute('data-currency');
      if (newCurrency !== currentCurrency) {
        const oldConfig = currencies[currentCurrency];
        const newConfig = currencies[newCurrency];
        
        // Simple conversion or clamping of custom amount when switching currencies
        const ratio = currentAmount / oldConfig.max;
        currentAmount = Math.round(ratio * newConfig.max);
        currentAmount = Math.max(newConfig.min, Math.min(newConfig.max, currentAmount));
        
        currentCurrency = newCurrency;
        updateUI();
      }
    });
  });
}

// ==========================================
// Country Selector
// ==========================================
function initCountrySelector() {
  countryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      countryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCountry = btn.getAttribute('data-country');
      
      if (currentCountry === 'CM') {
        paymentMethodsCm.style.display = 'grid';
        paymentMethodsCi.style.display = 'none';
      } else {
        paymentMethodsCm.style.display = 'none';
        paymentMethodsCi.style.display = 'grid';
      }
    });
  });
}

// ==========================================
// 2. Custom Input
// ==========================================
function initCustomAmountInput() {
  amountInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value) || 0;
    currentAmount = val;
  });

  amountInput.addEventListener('blur', (e) => {
    let val = parseInt(e.target.value) || 0;
    const config = currencies[currentCurrency];
    if (val < config.min) val = config.min;
    if (val > config.max) val = config.max;
    currentAmount = val;
    amountInput.value = val;
  });
}

// ==========================================
// 3. Update UI
// ==========================================
function updateUI() {
  const config = currencies[currentCurrency];
  inputCurrencyLabel.textContent = config.symbol;
  amountInput.value = currentAmount;
}

// ==========================================
// 5. Modals
// ==========================================
function initModals() {
  if (payOrangeCmBtn) payOrangeCmBtn.addEventListener('click', () => openMobileMoneyModal(modalOrangeCm));
  if (payOrangeCiBtn) payOrangeCiBtn.addEventListener('click', () => openMobileMoneyModal(modalOrangeCi));
  if (payWaveCiBtn) payWaveCiBtn.addEventListener('click', () => openMobileMoneyModal(modalWaveCi));
  if (payMoovCiBtn) payMoovCiBtn.addEventListener('click', () => openMobileMoneyModal(modalMoovCi));

  payPaypalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let amountStr = '';
    if (currentCurrency !== 'XAF') {
      amountStr = `/${currentAmount}${currentCurrency}`;
    }
    const donationUrl = `https://paypal.me/MartinCamus225${amountStr}`;
    showToast("Redirection PayPal", "Ouverture de la plateforme sécurisée de soutien...");
    setTimeout(() => window.open(donationUrl, '_blank'), 1000);
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-overlay');
      closeModal(modal);
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.querySelectorAll('.btn-confirm-payment').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-overlay');
      closeModal(modal);
      showToast("Soutien envoyé ! ⚽", "Merci infiniment pour votre soutien à la couverture du Mondial 2026 !", 4000);
    });
  });
}

// USSD / deep-link configs per modal
const USSD_CONFIGS = {
  'modal-orange-cm': {
    label: 'Orange Money Cameroun',
    // Dial *150*50*<number>*<amount># — Orange CM send money shortcode
    getLink: (amountXaf) => `tel:*150*50*698357684*${amountXaf}%23`,
    btnClass: 'btn-ussd-orange',
    icon: '📲',
    helpText: 'Appuyez sur Appeler pour lancer le transfert automatique'
  },
  'modal-orange-ci': {
    label: 'Orange Money Côte d\'Ivoire',
    // Dial *144*1*<number>*<amount># — Orange CI transfer shortcode
    getLink: (amountXaf) => `tel:*144*1*0715675675*${amountXaf}%23`,
    btnClass: 'btn-ussd-orange',
    icon: '📲',
    helpText: 'Appuyez sur Appeler pour lancer le transfert automatique'
  },
  'modal-wave-ci': {
    label: 'Wave Côte d\'Ivoire',
    // Wave deep-link (opens Wave app or waveapp.com)
    getLink: (amountXaf) => `https://send.wave.com/send?phone=%2B2250171297931&amount=${amountXaf}&currency=XOF`,
    btnClass: 'btn-ussd-wave',
    icon: '🌊',
    helpText: 'L\'app Wave s\'ouvrira avec le montant et le numéro pré-remplis'
  },
  'modal-moov-ci': {
    label: 'Moov Money Côte d\'Ivoire',
    // Dial *155*1*<number>*<amount># — Moov CI transfer shortcode
    getLink: (amountXaf) => `tel:*155*1*0171297931*${amountXaf}%23`,
    btnClass: 'btn-ussd-moov',
    icon: '📲',
    helpText: 'Appuyez sur Appeler pour lancer le transfert automatique'
  }
};

function getAmountInXaf() {
  if (currentCurrency === 'XAF') return currentAmount;
  const rate = currentCurrency === 'USD' ? conversionRates.USD_TO_XAF : conversionRates.EUR_TO_XAF;
  return Math.round(currentAmount * rate);
}

function openMobileMoneyModal(modal) {
  if (!modal) return;
  const amountXaf = getAmountInXaf();

  // Update displayed amount
  const amountContainers = modal.querySelectorAll('.display-modal-amount');
  let formattedAmount = '';
  if (currentCurrency === 'XAF') {
    formattedAmount = `${formatNumber(currentAmount)} FCFA`;
  } else {
    formattedAmount = `${formatNumber(currentAmount)} ${currentCurrency} (≈ ${formatNumber(amountXaf)} FCFA)`;
  }
  amountContainers.forEach(c => c.textContent = formattedAmount);

  // Inject the automatic payment button
  const config = USSD_CONFIGS[modal.id];
  if (config) {
    const payLink = config.getLink(amountXaf);
    const existing = modal.querySelector('.ussd-auto-btn-wrap');
    if (existing) existing.remove();

    const wrap = document.createElement('div');
    wrap.className = 'ussd-auto-btn-wrap';
    wrap.innerHTML = `
      <a href="${payLink}" class="btn btn-primary btn-block btn-ussd ${config.btnClass}" id="ussd-btn-${modal.id}">
        ${config.icon} Soutenir maintenant — ${formatNumber(amountXaf)} FCFA
      </a>
      <p class="ussd-help-text">${config.helpText}</p>
    `;

    // Insert BEFORE the confirm button
    const confirmBtn = modal.querySelector('.btn-confirm-payment');
    if (confirmBtn) {
      confirmBtn.parentNode.insertBefore(wrap, confirmBtn);
    } else {
      modal.querySelector('.modal-body').appendChild(wrap);
    }
  }

  modal.classList.add('open');
}

function closeModal(modal) {
  modal.classList.remove('open');
}

// ==========================================
// 6. Clipboard
// ==========================================
function initClipboard() {
  btnCopies.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const textToCopy = document.getElementById(targetId).textContent;
      navigator.clipboard.writeText(textToCopy)
        .then(() => showToast("Copié !", `"${textToCopy}" copié dans le presse-papier.`))
        .catch(err => console.error("Erreur de copie : ", err));
    });
  });
}

// ==========================================
// 7. Toast
// ==========================================
let toastTimeout;
function showToast(title, message, duration = 2500) {
  toastTitle.textContent = title;
  toastMessage.textContent = message;
  toastNotification.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastNotification.classList.remove('show'), duration);
}

// ==========================================
// 8. Ticker
// ==========================================
function initTicker() {
  const doubleSupporters = [...supporters, ...supporters];
  doubleSupporters.forEach(supporter => {
    const item = document.createElement('div');
    item.className = 'ticker-item';
    item.innerHTML = `
      <span class="user">${supporter.name}</span>
      <span class="amount">a donné ${supporter.amount}</span>
      <span class="message">"${supporter.msg}"</span>
    `;
    tickerTrack.appendChild(item);
  });
}

// ==========================================
// 9. COUNTDOWN — World Cup 2026
// ==========================================
function initCountdown() {
  // FIFA World Cup 2026 opening match: June 11, 2026 at 20:00 local (Mexico City, UTC-6)
  const worldCupDate = new Date('2026-06-11T20:00:00-06:00');

  function updateCountdown() {
    const now = new Date();
    const diff = worldCupDate - now;

    if (diff <= 0) {
      // World Cup has started!
      document.getElementById('cd-days').textContent = '🏆';
      document.getElementById('cd-hours').textContent = '⚽';
      document.getElementById('cd-mins').textContent = '🎉';
      document.getElementById('cd-secs').textContent = '!';
      const label = document.getElementById('countdown-label');
      label.textContent = currentLang === 'fr' ? "LE MONDIAL 2026 EST EN COURS !" : "THE 2026 WORLD CUP IS LIVE!";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ==========================================
// 10. LANGUAGE TOGGLE — FR / EN
// ==========================================
function initLangToggle() {
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    langToggle.textContent = currentLang === 'fr' ? 'EN' : 'FR';
    applyTranslations();
  });
}

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      // Use innerHTML for keys that contain HTML tags
      if (t[key].includes('<')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
}

// ==========================================
// 11. THEME TOGGLE — Dark / Light
// ==========================================
function initThemeToggle() {
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  // Check saved preference
  const savedTheme = localStorage.getItem('mimb-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('mimb-theme', next);
    updateThemeIcons(next);
  });

  function updateThemeIcons(theme) {
    if (theme === 'light') {
      iconMoon.style.display = 'none';
      iconSun.style.display = 'block';
    } else {
      iconMoon.style.display = 'block';
      iconSun.style.display = 'none';
    }
  }
}

// ==========================================
// Helpers
// ==========================================
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
