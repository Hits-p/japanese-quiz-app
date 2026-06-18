const translations = {
  en: {
    eyebrow: "Japanese Knowledge Quiz",
    title: "Nihongo Quiz",
    languageLabel: "Language",
    username: "Username",
    password: "Password",
    startButton: "Save and Start Quiz",
    databaseTitle: "Local database",
    databaseText: "Your login is saved in this browser with IndexedDB.",
    quizEyebrow: "Quick round",
    quizTitle: "Test your Japanese basics",
    score: "Score",
    welcome: "Enter your username and password to unlock the quiz.",
    nextButton: "Next",
    restartButton: "Restart Quiz",
    fact: "Hiragana is one of the first writing systems Japanese learners study.",
    saved: "Saved. Welcome, {name}.",
    questionCount: "Question {current} of {total}",
    finished: "Finished. You scored {score} out of {total}.",
  },
  hi: {
    eyebrow: "जापानी ज्ञान क्विज",
    title: "निहोंगो क्विज",
    languageLabel: "भाषा",
    username: "यूज़रनेम",
    password: "पासवर्ड",
    startButton: "सेव करें और क्विज शुरू करें",
    databaseTitle: "लोकल डेटाबेस",
    databaseText: "आपका लॉगिन इस ब्राउज़र में IndexedDB से सेव होता है।",
    quizEyebrow: "छोटा राउंड",
    quizTitle: "जापानी की बुनियादी जानकारी जांचें",
    score: "स्कोर",
    welcome: "क्विज खोलने के लिए यूज़रनेम और पासवर्ड डालें।",
    nextButton: "अगला",
    restartButton: "क्विज फिर शुरू करें",
    fact: "Hiragana जापानी सीखने वालों द्वारा पढ़े जाने वाले पहले writing systems में से एक है।",
    saved: "सेव हो गया। स्वागत है, {name}.",
    questionCount: "प्रश्न {current} / {total}",
    finished: "पूरा हुआ। आपका स्कोर {score} / {total} है।",
  },
  ja: {
    eyebrow: "日本語知識クイズ",
    title: "日本語クイズ",
    languageLabel: "言語",
    username: "ユーザー名",
    password: "パスワード",
    startButton: "保存してクイズ開始",
    databaseTitle: "ローカルデータベース",
    databaseText: "ログイン情報はこのブラウザーの IndexedDB に保存されます。",
    quizEyebrow: "クイックラウンド",
    quizTitle: "日本語の基礎をチェック",
    score: "スコア",
    welcome: "ユーザー名とパスワードを入力するとクイズが始まります。",
    nextButton: "次へ",
    restartButton: "もう一度",
    fact: "ひらがなは日本語学習者が最初に学ぶ文字体系の一つです。",
    saved: "保存しました。ようこそ、{name}さん。",
    questionCount: "問題 {current} / {total}",
    finished: "終了です。スコアは {score} / {total} です。",
  },
};

const questions = [
  {
    text: {
      en: "What does ありがとう mean?",
      hi: "ありがとう का मतलब क्या है?",
      ja: "「ありがとう」はどんな意味ですか？",
    },
    answers: {
      en: ["Hello", "Thank you", "Goodbye", "Excuse me"],
      hi: ["नमस्ते", "धन्यवाद", "अलविदा", "माफ़ कीजिए"],
      ja: ["こんにちは", "ありがとう", "さようなら", "すみません"],
    },
    correct: 1,
  },
  {
    text: {
      en: "Which writing system is used for native Japanese words?",
      hi: "जापानी के native words के लिए कौन सा writing system इस्तेमाल होता है?",
      ja: "日本語の和語によく使われる文字体系はどれですか？",
    },
    answers: {
      en: ["Hangul", "Hiragana", "Greek", "Cyrillic"],
      hi: ["हंगुल", "हिरागाना", "ग्रीक", "सिरिलिक"],
      ja: ["ハングル", "ひらがな", "ギリシャ文字", "キリル文字"],
    },
    correct: 1,
  },
  {
    text: {
      en: "What is the romaji for ねこ?",
      hi: "ねこ का romaji क्या है?",
      ja: "「ねこ」のローマ字はどれですか？",
    },
    answers: {
      en: ["neko", "noko", "naka", "nuke"],
      hi: ["neko", "noko", "naka", "nuke"],
      ja: ["neko", "noko", "naka", "nuke"],
    },
    correct: 0,
  },
  {
    text: {
      en: "Which phrase means good morning?",
      hi: "Good morning के लिए कौन सा phrase है?",
      ja: "「おはようございます」に近い意味の表現はどれですか？",
    },
    answers: {
      en: ["こんばんは", "おはよう", "さようなら", "ありがとう"],
      hi: ["こんばんは", "おはよう", "さようなら", "ありがとう"],
      ja: ["こんばんは", "おはよう", "さようなら", "ありがとう"],
    },
    correct: 1,
  },
  {
    text: {
      en: "What does 水 mean?",
      hi: "水 का मतलब क्या है?",
      ja: "「水」はどんな意味ですか？",
    },
    answers: {
      en: ["Fire", "Water", "Tree", "Moon"],
      hi: ["आग", "पानी", "पेड़", "चाँद"],
      ja: ["火", "水", "木", "月"],
    },
    correct: 1,
  },
];

const dbName = "nihongoQuizUsers";
const storeName = "users";
let db;
let language = "en";
let currentQuestion = 0;
let score = 0;

const elements = {
  language: document.querySelector("#language"),
  form: document.querySelector("#login-form"),
  username: document.querySelector("#username"),
  password: document.querySelector("#password"),
  status: document.querySelector("#status"),
  welcome: document.querySelector("#welcome"),
  quiz: document.querySelector("#quiz"),
  question: document.querySelector("#question"),
  answers: document.querySelector("#answers"),
  questionCount: document.querySelector("#question-count"),
  score: document.querySelector("#score"),
  progress: document.querySelector("#progress-bar"),
  next: document.querySelector("#next"),
  restart: document.querySelector("#restart"),
};

function t(key, replacements = {}) {
  let value = translations[language][key] || translations.en[key] || key;
  Object.entries(replacements).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  updateScore();
  if (!elements.quiz.hidden) {
    renderQuestion();
  }
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, 1);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: "username" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function saveUser(username, password) {
  const passwordHash = await hashPassword(password);
  const transaction = db.transaction(storeName, "readwrite");
  const store = transaction.objectStore(storeName);
  store.put({
    username,
    passwordHash,
    savedAt: new Date().toISOString(),
  });

  return new Promise((resolve, reject) => {
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
  });
}

function updateScore() {
  elements.score.textContent = `${score} / ${questions.length}`;
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  elements.welcome.hidden = true;
  elements.quiz.hidden = false;
  elements.next.hidden = false;
  elements.restart.hidden = true;
  updateScore();
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const progress = (currentQuestion / questions.length) * 100;
  elements.progress.style.width = `${progress}%`;
  elements.questionCount.textContent = t("questionCount", {
    current: currentQuestion + 1,
    total: questions.length,
  });
  elements.question.textContent = question.text[language] || question.text.en;
  elements.answers.innerHTML = "";

  const answers = question.answers[language] || question.answers.en;
  answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(button, index));
    elements.answers.append(button);
  });
}

function selectAnswer(selectedButton, selectedIndex) {
  const question = questions[currentQuestion];
  const answerButtons = [...document.querySelectorAll(".answer")];
  answerButtons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedIndex === question.correct) {
    score += 1;
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("wrong");
    answerButtons[question.correct].classList.add("correct");
  }

  updateScore();
}

function finishQuiz() {
  elements.progress.style.width = "100%";
  elements.questionCount.textContent = t("finished", {
    score,
    total: questions.length,
  });
  elements.question.textContent = "";
  elements.answers.innerHTML = "";
  elements.next.hidden = true;
  elements.restart.hidden = false;
}

elements.language.addEventListener("change", (event) => {
  language = event.target.value;
  applyLanguage();
});

elements.form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = elements.username.value.trim();
  const password = elements.password.value;

  await saveUser(username, password);
  elements.status.textContent = t("saved", { name: username });
  elements.password.value = "";
  startQuiz();
});

elements.next.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }

  finishQuiz();
});

elements.restart.addEventListener("click", startQuiz);

openDatabase()
  .then((database) => {
    db = database;
    applyLanguage();
  })
  .catch(() => {
    elements.status.textContent = "Could not open the browser database.";
  });
