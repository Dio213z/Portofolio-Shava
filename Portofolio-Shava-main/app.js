(() => {
'use strict';
const $ = s => document.querySelector(s);
const config = window.PORTFOLIO || {};
const make = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const safeImage = s => {
  try {
    const u = new URL(s, location.href);
    return ['https:', 'http:'].includes(u.protocol) ||
      (location.protocol === 'file:' && u.protocol === 'file:') ? u.href : '';
  } catch { return ''; }
};

const translations = {
  id: {
    skip:'Lewati navigasi', navStory:'Cerita', navSkills:'Keahlian', navProjects:'Kreasi',
    navAchievements:'Prestasi', navContact:'Sapa aku ↗',
    heroEyebrow:'A LITTLE PINK STORY / VOL. 01',
    heroTitle:'Merangkai ide,<br><em>menuliskan</em><br>cerita baru.',
    heroIntro:'Halo, aku <strong>I Shava Yogi Flachintya.</strong><br>Pelajar RPL yang sedang mengenal dunia kode<br>dan segala kemungkinan di dalamnya.',
    heroButton:'Buka lembar kreasiku ↗', heroNote:'a little curious, a little creative ♡',
    photoFallback:'Tempat foto Shava', photoCaption:"Shava's little corner ♡",
    sticker:'made of<br>little dreams ✧',
    aboutEyebrow:'01 — DI BALIK PITA',
    aboutTitle:'Kenalan lebih dekat,<br><em>pelan-pelan saja.</em>',
    aboutText:'Aku belajar Rekayasa Perangkat Lunak di SMK Krian 1 Sidoarjo. Website ini menjadi ruang kecil untuk memperkenalkan diri, mencatat kemampuan, dan mencoba berbagai ide interaktif.',
    labelName:'NAMA LENGKAP', labelClass:'KELAS', labelNumber:'NOMOR ABSEN', labelSchool:'SEKOLAH SAAT INI',
    educationEyebrow:'LEMBAR PERJALANAN', educationTitle:'Dari satu kelas<br>ke mimpi berikutnya.',
    elementary:'SEKOLAH DASAR', juniorHigh:'SEKOLAH MENENGAH PERTAMA', vocational:'SEKOLAH MENENGAH KEJURUAN',
    skillsEyebrow:'02 — BEKAL BERKARYA', skillsTitle:'Kode di balik<br><em>sentuhan manis.</em>',
    skillsText:'Penilaian diri berdasarkan data yang diberikan.<br>Terus belajar, terus mengembangkan kemampuan.',
    projectsEyebrow:'03 — STUDIO MINI', projectsTitle:'Ide yang bisa<br><em>langsung kamu coba.</em>',
    projectsText:'Tiga demo interaktif yang dibuat khusus untuk portofolio ini.',
    projectOneTag:'01 / WARNA & DESAIN', projectOneText:'Padukan dua warna dan ubah arah gradasi. Temukan kombinasi versimu sendiri.',
    projectOneButton:'Coba racik warna ↗', projectTwoTag:'02 / TEKS & KETELITIAN',
    projectTwoTitle:'Catatan Kata', projectTwoText:'Hitung kata dan karakter dalam catatan singkat, lengkap dengan perkiraan waktu baca.',
    projectTwoButton:'Coba tulis catatan ↗', projectThreeTag:'03 / HITUNG & RENCANA',
    projectThreeTitle:'Kado Patungan', projectThreeText:'Bagi biaya hadiah dan kemasan secara merata, lalu lihat biaya per orang.',
    projectThreeButton:'Coba rencana kado ↗', collectionLabel:'THE MEMORY COLLECTION',
    collectionTitle:'Hal kecil yang layak dikenang.', collectionButton:'Lihat prestasi aku di sini ya ↗',
    footerEyebrow:'A NOTE BEFORE YOU GO', footerTitle:'Ide manis dimulai<br>dari sebuah halo.',
    footerText:'Terima kasih sudah membuka lembar ceritaku.',
    pause:'Ⅱ Jeda animasi', play:'▶ Lanjutkan animasi',
    galleryTitle:'Lembar <em>pencapaian.</em>',
    galleryIntro:'Ruang untuk menyimpan sertifikat dan dokumentasi perjalanan belajarku.',
    emptyGallery:'Belum ada prestasi yang ditambahkan.<br>Setiap perjalanan punya waktunya sendiri untuk mekar. ♡',
    backToProjects:'← Kembali ke studio mini', close:'Tutup dialog',
    demoGradient:'Pink Gradient Lab', demoWords:'Catatan Kata', demoGift:'Kado Patungan',
    colorOne:'Warna pertama', colorTwo:'Warna kedua', angle:'Arah gradasi (derajat)',
    gradientPreview:'Pratinjau gradasi', cssCode:'Kode CSS:',
    noteLabel:'Tulis catatanmu (maksimal 5.000 karakter)', notePlaceholder:'Satu ide kecil hari ini…',
    giftIntro:'Hitung biaya hadiah ditambah kemasan, lalu bagi rata. Hasil per orang dibulatkan ke atas dalam rupiah.',
    giftPrice:'Harga hadiah (Rp)', giftWrap:'Biaya kemasan (Rp)', giftPeople:'Jumlah orang',
    invalidGift:'Isi harga dan kemasan dengan bilangan bulat 0–1.000.000.000, serta jumlah orang 1–10.000.',
    imageError:'Gambar belum dapat dimuat. Periksa file sertifikat.',
    wordStats:(w,c,m)=>`${w} kata · ${c} karakter (termasuk spasi) · ${m} menit perkiraan baca.`,
    giftStats:(total,each,left)=>`Total ${total} · Per orang ${each} · Sisa pembulatan ${left}.`
  },
  en: {
    skip:'Skip navigation', navStory:'My Story', navSkills:'Skills', navProjects:'Projects',
    navAchievements:'Achievements', navContact:'Say hello ↗',
    heroEyebrow:'A LITTLE PINK STORY / VOL. 01',
    heroTitle:'Gathering ideas,<br><em>writing</em><br>new stories.',
    heroIntro:'Hello, I am <strong>I Shava Yogi Flachintya.</strong><br>A Software Engineering student exploring code<br>and all the possibilities it can create.',
    heroButton:'Explore my creations ↗', heroNote:'a little curious, a little creative ♡',
    photoFallback:'Shava’s photo goes here', photoCaption:"Shava's little corner ♡",
    sticker:'made of<br>little dreams ✧',
    aboutEyebrow:'01 — BEHIND THE RIBBON',
    aboutTitle:'Get to know me,<br><em>one step at a time.</em>',
    aboutText:'I study Software Engineering at SMK Krian 1 Sidoarjo. This website is my little space to introduce myself, share my skills, and experiment with interactive ideas.',
    labelName:'FULL NAME', labelClass:'CLASS', labelNumber:'STUDENT NUMBER', labelSchool:'CURRENT SCHOOL',
    educationEyebrow:'MY LEARNING JOURNEY', educationTitle:'From one classroom<br>to the next dream.',
    elementary:'ELEMENTARY SCHOOL', juniorHigh:'JUNIOR HIGH SCHOOL', vocational:'VOCATIONAL HIGH SCHOOL',
    skillsEyebrow:'02 — TOOLS FOR CREATING', skillsTitle:'The code behind<br><em>every sweet detail.</em>',
    skillsText:'Self-assessed skills based on the information provided.<br>Always learning and growing.',
    projectsEyebrow:'03 — MINI STUDIO', projectsTitle:'Little ideas you can<br><em>try for yourself.</em>',
    projectsText:'Three interactive demos created for this portfolio.',
    projectOneTag:'01 / COLOR & DESIGN', projectOneText:'Mix two colors and change the gradient direction to create your own combination.',
    projectOneButton:'Mix some colors ↗', projectTwoTag:'02 / TEXT & PRECISION',
    projectTwoTitle:'Word Counter', projectTwoText:'Count words and characters in a short note, with an estimated reading time.',
    projectTwoButton:'Write a little note ↗', projectThreeTag:'03 / MATH & PLANNING',
    projectThreeTitle:'Shared Gift Planner', projectThreeText:'Split the cost of a gift and its wrapping fairly, then see the cost per person.',
    projectThreeButton:'Plan a shared gift ↗', collectionLabel:'THE MEMORY COLLECTION',
    collectionTitle:'Little moments worth remembering.', collectionButton:'Explore my achievements ↗',
    footerEyebrow:'A NOTE BEFORE YOU GO', footerTitle:'Every sweet idea<br>starts with a hello.',
    footerText:'Thank you for taking a look at my story.',
    pause:'Ⅱ Pause animations', play:'▶ Resume animations',
    galleryTitle:'A page of <em>achievements.</em>',
    galleryIntro:'A little space for certificates and memories from my learning journey.',
    emptyGallery:'No achievements have been added yet.<br>Every journey blooms in its own time. ♡',
    backToProjects:'← Back to the mini studio', close:'Close dialog',
    demoGradient:'Pink Gradient Lab', demoWords:'Word Counter', demoGift:'Shared Gift Planner',
    colorOne:'First color', colorTwo:'Second color', angle:'Gradient angle (degrees)',
    gradientPreview:'Gradient preview', cssCode:'CSS code:',
    noteLabel:'Write a note (up to 5,000 characters)', notePlaceholder:'One little idea for today…',
    giftIntro:'Add the gift and wrapping costs, then split them equally. Each person’s amount is rounded up to the nearest rupiah.',
    giftPrice:'Gift price (IDR)', giftWrap:'Wrapping cost (IDR)', giftPeople:'Number of people',
    invalidGift:'Enter whole-number gift and wrapping costs from 0–1,000,000,000, and 1–10,000 people.',
    imageError:'The image could not be loaded. Please check the certificate file.',
    wordStats:(w,c,m)=>`${w} words · ${c} characters (including spaces) · ${m} min estimated reading time.`,
    giftStats:(total,each,left)=>`Total ${total} · Per person ${each} · Rounding remainder ${left}.`
  }
};

let language = 'id';
try { language = localStorage.getItem('shava-language') === 'en' ? 'en' : 'id'; } catch {}
const t = key => translations[language][key] ?? translations.id[key] ?? key;
function applyLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[language][key] !== undefined && typeof translations[language][key] === 'string') {
      el.textContent = translations[language][key];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (translations[language][key] !== undefined) el.innerHTML = translations[language][key];
  });
  const toggle = $('#lang-toggle');
  if (toggle) {
    toggle.textContent = language === 'id' ? 'EN' : 'ID';
    toggle.setAttribute('aria-label', language === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
    toggle.title = toggle.getAttribute('aria-label');
  }
  const close = $('#close');
  if (close) close.setAttribute('aria-label', t('close'));
  const motion = $('#motion');
  if (motion) motion.textContent = document.body.classList.contains('paused') ? t('play') : t('pause');
  try { localStorage.setItem('shava-language', language); } catch {}
  if ($('#gallery')) renderGallery();
}

document.body.classList.add('js');
const langToggle = $('#lang-toggle');
if (langToggle) langToggle.addEventListener('click', () => applyLanguage(language === 'id' ? 'en' : 'id'));

const menu = $('#menu');
if (menu) {
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    $('#nav').classList.toggle('open', open);
  });
}
const closeMenu = () => {
  if (!menu) return;
  menu.setAttribute('aria-expanded', 'false');
  $('#nav').classList.remove('open');
};
$('#nav')?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const motion = $('#motion');
if (motion) {
  motion.hidden = false;
  motion.addEventListener('click', () => {
    document.body.classList.toggle('paused');
    motion.setAttribute('aria-pressed', String(document.body.classList.contains('paused')));
    motion.textContent = document.body.classList.contains('paused') ? t('play') : t('pause');
  });
}

if (/^\d{9,15}$/.test(config.whatsapp || '') && $('#wa')) $('#wa').href = 'https://wa.me/' + config.whatsapp;
if (config.instagram && $('#instagram')) $('#instagram').href = 'https://instagram.com/' + encodeURIComponent(String(config.instagram).replace(/^@/, ''));
if (config.email && $('#email')) {
  $('#email').textContent = 'Email: ' + config.email;
  $('#email').href = 'mailto:' + config.email;
}

const photo = $('#photo');
if (photo) {
  const urls = [config.photo, 'assets/fotoprofil.png', 'assets/fotoprofil.jpg', 'assets/fotoprofil.jpeg'].filter(Boolean);
  let index = 0;
  const next = () => {
    if (index >= urls.length) return;
    const url = safeImage(urls[index++]);
    if (url) photo.src = url;
    else next();
  };
  photo.onload = () => { photo.hidden = false; $('#initials').hidden = true; };
  photo.onerror = next;
  if (config.photoPosition && CSS.supports('object-position', config.photoPosition)) photo.style.objectPosition = config.photoPosition;
  next();
}

const dialog = $('#dialog');
const body = $('#dialog-body');
let opener;
function show(title, source) {
  opener = source;
  body.replaceChildren();
  $('#dialog-title').textContent = title;
  dialog.showModal();
}
$('#close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('close', () => opener?.focus());
dialog?.addEventListener('click', e => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }
});
function input(label, type, value, id) {
  const l = make('label', label);
  l.htmlFor = id;
  const i = make('input');
  i.type = type; i.value = value; i.id = id;
  body.append(l, i);
  return i;
}
function result() {
  const r = make('p', '', 'result');
  r.setAttribute('aria-live', 'polite');
  body.append(r);
  return r;
}
const demos = {
  gradient() {
    const a = input(t('colorOne'), 'color', '#f6b6cf', 'color-a');
    const b = input(t('colorTwo'), 'color', '#ba89ce', 'color-b');
    const angle = input(t('angle'), 'range', '135', 'angle');
    angle.min = '0'; angle.max = '360';
    const preview = make('div', '', 'gradient-preview');
    preview.setAttribute('aria-label', t('gradientPreview'));
    body.append(preview);
    const r = result();
    const update = () => {
      const css = `linear-gradient(${angle.value}deg, ${a.value}, ${b.value})`;
      preview.style.background = css;
      r.textContent = `${t('cssCode')} background: ${css};`;
    };
    [a, b, angle].forEach(i => i.addEventListener('input', update));
    update();
  },
  words() {
    const label = make('label', t('noteLabel'));
    label.htmlFor = 'note';
    const textarea = make('textarea');
    textarea.id = 'note'; textarea.maxLength = 5000; textarea.placeholder = t('notePlaceholder');
    body.append(label, textarea);
    const r = result();
    const update = () => {
      const text = textarea.value.trim();
      const words = text ? text.split(/\s+/).length : 0;
      r.textContent = t('wordStats')(words, [...textarea.value].length, words ? Math.ceil(words / 200) : 0);
    };
    textarea.addEventListener('input', update);
    update();
  },
  gift() {
    body.append(make('p', t('giftIntro')));
    const price = input(t('giftPrice'), 'number', '150000', 'price');
    const wrap = input(t('giftWrap'), 'number', '10000', 'wrap');
    const people = input(t('giftPeople'), 'number', '4', 'people');
    [price, wrap].forEach(i => { i.min = '0'; i.max = '1000000000'; i.step = '1'; });
    people.min = '1'; people.max = '10000'; people.step = '1';
    const r = result();
    const money = n => new Intl.NumberFormat(language === 'id' ? 'id-ID' : 'en-US', {
      style: 'currency', currency: language === 'id' ? 'IDR' : 'IDR', maximumFractionDigits: 0
    }).format(n);
    const update = () => {
      const values = [price, wrap, people].map(i => Number(i.value));
      const [p, w, n] = values;
      if ([price, wrap, people].some(i => !i.value.trim()) ||
          values.some(v => !Number.isFinite(v) || !Number.isInteger(v)) ||
          p < 0 || w < 0 || p > 1e9 || w > 1e9 || n < 1 || n > 10000) {
        r.textContent = t('invalidGift'); return;
      }
      const total = p + w, each = Math.ceil(total / n);
      r.textContent = t('giftStats')(money(total), money(each), money(each * n - total));
    };
    [price, wrap, people].forEach(i => i.addEventListener('input', update));
    update();
  }
};

document.querySelectorAll('[data-demo]').forEach(button => {
  button.addEventListener('click', () => {
    const titleKey = { gradient: 'demoGradient', words: 'demoWords', gift: 'demoGift' }[button.dataset.demo];
    show(t(titleKey), button);
    demos[button.dataset.demo]();
  });
});

const gallery = $('#gallery');
function renderGallery() {
  if (!gallery) return;
  gallery.replaceChildren();
  for (const item of Array.isArray(config.achievements) ? config.achievements : []) {
    if (!item || typeof item.image !== 'string' || !item.image.trim()) continue;
    const url = safeImage(item.image);
    if (!url) continue;
    const title = language === 'en' ? (item.titleEn || item.title) : item.title;
    const description = language === 'en' ? (item.descriptionEn || item.description) : item.description;
    const card = make('button');
    const img = make('img');
    card.type = 'button';
    img.src = url; img.alt = title || 'Certificate'; img.loading = 'lazy';
    card.append(img, make('h3', title || (language === 'en' ? 'Achievement' : 'Dokumentasi prestasi')), make('p', description || ''));
    img.onerror = () => {
      img.hidden = true;
      card.append(make('p', t('imageError')));
    };
    card.addEventListener('click', () => {
      show(title || (language === 'en' ? 'Achievement' : 'Prestasi'), card);
      const full = make('img', '', 'full-image');
      full.src = url; full.alt = img.alt;
      body.append(full, make('p', description || ''));
    });
    gallery.append(card);
  }
  const empty = $('#empty');
  if (empty) empty.hidden = gallery.children.length > 0;
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      io.unobserve(entry.target);
    }
  }), { threshold: .1 });
  document.querySelectorAll('.skills article,.projects article,.school').forEach(e => io.observe(e));
}
applyLanguage(language);
})();
