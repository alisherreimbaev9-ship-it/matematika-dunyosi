const translations = {
  uz: {
    welcome: "Xush kelibsiz!",
    intro: "Bu yerda matematika o‘ynab o‘rganiladi. Qo‘llanmani o‘qing, o‘yin o‘ynang va ball yig‘ing!",
    handbook: "Matematik qo‘llanma",
    games: "O‘yinlar",
    "my-progress": "Mening natijalarim",
    fractions: "Kasrlar",
    "fractions-desc": "Kasrlar nima? Qanday qo‘shiladi va ayiriladi?",
    percent: "Foizlar",
    "percent-desc": "Foizni hisoblash oson yo‘li",
    geometry: "Geometriya",
    "geometry-desc": "Shakllar, perimetr va yuza",
    "start-quiz": "Viktorina boshlash",
    level: "Daraja",
    points: "Ball",
    siteTitle: "Matematika Dunyosi"
  },
  kaa: {
    welcome: "Xosh keldińiz!",
    intro: "Bul jerde matematika oynap úyreniledi. Qollanmanı oqıń, oyın oynań hám ball jıynań!",
    handbook: "Matematikalıq qollanma",
    games: "Oynlar",
    "my-progress": "Meniń natiyjemlerim",
    fractions: "Bólshekler",
    "fractions-desc": "Bólshekler neme? Qalay qosıladı hám ayırıladı?",
    percent: "Procentler",
    "percent-desc": "Procentti esaplaw ańsat joli",
    geometry: "Geometriya",
    "geometry-desc": "Formlar, perimetr hám maydan",
    "start-quiz": "Viktorina baslaw",
    level: "Dáreje",
    points: "Ball",
    siteTitle: "Matematika Álemi"
  },
  ru: {
    welcome: "Добро пожаловать!",
    intro: "Здесь математика изучается играя. Читайте справочник, играйте и набирайте баллы!",
    handbook: "Математический справочник",
    games: "Игры",
    "my-progress": "Мои результаты",
    fractions: "Дроби",
    "fractions-desc": "Что такое дроби? Как складывать и вычитать?",
    percent: "Проценты",
    "percent-desc": "Простой способ считать проценты",
    geometry: "Геометрия",
    "geometry-desc": "Фигуры, периметр и площадь",
    "start-quiz": "Начать викторину",
    level: "Уровень",
    points: "Баллы",
    siteTitle: "Мир Математики"
  }
};

const handbookContent = {
  fractions: {
    uz: `<h3>Kasrlar</h3><p>Kasr — butun sonning bir qismi. Masalan: <b>1/2</b> — yarmı, <b>1/4</b> — chorak.</p><p><b>Qo‘shish:</b> 1/4 + 1/4 = 2/4 = 1/2</p><p><b>Misollar:</b> Pitsaning yarmisini yedingiz — bu 1/2.</p>`,
    kaa: `<h3>Bólshekler</h3><p>Bólshek — pútin sannıń bir bólegi. Mısalı: <b>1/2</b> — yarımı, <b>1/4</b> — sherek.</p><p><b>Qosıw:</b> 1/4 + 1/4 = 2/4 = 1/2</p>`,
    ru: `<h3>Дроби</h3><p>Дробь — это часть целого. Например: <b>1/2</b> — половина, <b>1/4</b> — четверть.</p><p><b>Сложение:</b> 1/4 + 1/4 = 2/4 = 1/2</p>`
  },
  percent: {
    uz: `<h3>Foizlar</h3><p>Foiz — 100 ning bir qismi. 50% — yarmi, 25% — chorak.</p><p>Masalan: 200 ning 10% i = 20</p>`,
    kaa: `<h3>Procentler</h3><p>Procent — 100niń bir bólegi. 50% — yarım, 25% — sherek.</p>`,
    ru: `<h3>Проценты</h3><p>Процент — это одна сотая часть. 50% — половина, 25% — четверть.</p><p>Пример: 10% от 200 = 20</p>`
  },
  geometry: {
    uz: `<h3>Geometriya</h3><p><b>Kvadrat</b> — 4 ta teng tomon. Perimetr = 4 × tomon. Yuza = tomon × tomon.</p><p><b>To‘g‘ri to‘rtburchak</b> — perimetr = 2×(uzunlik + kenglik)</p>`,
    kaa: `<h3>Geometriya</h3><p><b>Kvadrat</b> — 4 teń tárep. Perimetr = 4 × tárep.</p>`,
    ru: `<h3>Геометрия</h3><p><b>Квадрат</b> — 4 равные стороны. Периметр = 4 × сторона. Площадь = сторона × сторона.</p>`
  }
};

let currentLang = 'uz';
let points = parseInt(localStorage.getItem('mathPoints')) || 0;
let level = Math.floor(points / 50) + 1;

function updateUI() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
  });
  document.getElementById('site-title').textContent = translations[currentLang].siteTitle;
  document.getElementById('level-text').textContent = `${translations[currentLang].level}: ${level}`;
  document.getElementById('points-text').textContent = `${translations[currentLang].points}: ${points}`;
  document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === currentLang));
}

function addPoints(amount) {
  points += amount;
  level = Math.floor(points / 50) + 1;
  localStorage.setItem('mathPoints', points);
  updateUI();
  alert(`+${amount} ball! 🎉`);
}

// Navigation
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.section).classList.add('active');
  });
});

// Language
document.querySelectorAll('.lang-switch button').forEach(btn => {
  btn.addEventListener('click', () => {
    currentLang = btn.dataset.lang;
    updateUI();
  });
});

// Handbook
document.querySelectorAll('.topic-card').forEach(card => {
  card.addEventListener('click', () => {
    const topic = card.dataset.topic;
    const content = handbookContent[topic][currentLang];
    document.getElementById('topic-content').innerHTML = content;
    document.getElementById('topic-content').classList.remove('hidden');
  });
});

// Simple Quiz
const questions = [
  { q: {uz:"1/2 + 1/2 = ?", kaa:"1/2 + 1/2 = ?", ru:"1/2 + 1/2 = ?"}, options:["1", "1/4", "2/2"], ans:0 },
  { q: {uz:"200 ning 25% i?", kaa:"200niń 25% i?", ru:"25% от 200?"}, options:["50", "25", "100"], ans:0 },
  { q: {uz:"Kvadratning tomoni 5 sm. Yuza?", kaa:"Kvadrattıń tárepi 5 sm. Maydanı?", ru:"Сторона квадрата 5 см. Площадь?"}, options:["25", "20", "10"], ans:0 }
];

document.getElementById('start-quiz').addEventListener('click', startQuiz);

function startQuiz() {
  let score = 0;
  let idx = 0;
  const quizDiv = document.getElementById('quiz');
  quizDiv.classList.remove('hidden');
  document.getElementById('start-quiz').classList.add('hidden');

  function showQ() {
    if (idx >= questions.length) {
      quizDiv.innerHTML = `<h3>Tugadi! ${score}/${questions.length} to‘g‘ri</h3>`;
      addPoints(score * 10);
      return;
    }
    const q = questions[idx];
    quizDiv.innerHTML = `
      <div class="quiz-question">${q.q[currentLang]}</div>
      ${q.options.map((opt, i) => `<button class="option" data-i="${i}">${opt}</button>`).join('')}
    `;
    quizDiv.querySelectorAll('.option').forEach(btn => {
      btn.onclick = () => {
        const chosen = parseInt(btn.dataset.i);
        if (chosen === q.ans) {
          btn.classList.add('correct');
          score++;
        } else {
          btn.classList.add('wrong');
        }
        setTimeout(() => { idx++; showQ(); }, 800);
      };
    });
  }
  showQ();
}

updateUI();