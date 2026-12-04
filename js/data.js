(function (global) {
  "use strict";

  /* ================= UI strings ================= */
  var UI = {
    name: { en: "Olga Tereshchenko", uk: "Ольга Терещенко" },
    skip: { en: "Skip to content", uk: "Перейти до вмісту" },
    cv: { en: "Open CV", uk: "Відкрити CV" },
    cvDownload: { en: "Download", uk: "Завантажити" },
    cvClose: { en: "Close", uk: "Закрити" },
    home: { en: "Home", uk: "Головна" },
    about: { en: "Experience", uk: "Досвід" },
    cases: { en: "Cases", uk: "Кейси" },
    speaking: { en: "Speaking", uk: "Виступи" },
    skills: { en: "Skills", uk: "Навички" },
    experience: { en: "Experience", uk: "Досвід" },
    certifications: { en: "Certifications", uk: "Сертифікати" },
    certificate: { en: "Certificate", uk: "Сертифікат" },
    recommendations: { en: "Recommendations", uk: "Рекомендації" },
    recTitle: { en: "What colleagues say", uk: "Що кажуть колеги" },
    recOrig: { en: "Original", uk: "Оригінал англійською" },
    recView: { en: "View on LinkedIn", uk: "Переглянути в LinkedIn" },
    recAll: {
      en: "See all recommendations on LinkedIn",
      uk: "Усі рекомендації в LinkedIn",
    },
    contact: { en: "Contacts", uk: "Контакти" },
    contactMe: { en: "Contact me", uk: "Написати мені" },
    workTogetherTitle: {
      en: "Want to work together on a project?",
      uk: "Хочете попрацювати разом над проєктом?",
    },
    workTogetherLead: {
      en: "Tell me about your idea.",
      uk: "Розкажіть про свою ідею.",
    },
    workTogetherCta: { en: "Get in touch", uk: "Написати мені" },
    git: {
      en: "Let's work together",
      uk: "Давайте працювати разом",
    },
    gitLead: {
      en: "Open to Product Manager and Business Analyst roles",
      uk: "Відкрита до ролей Product Manager і Business Analyst.",
    },
    email: { en: "Email", uk: "Email" },
    linkedin: { en: "Connect on LinkedIn", uk: "Написати в LinkedIn" },
    loc: { en: "Bar, Montenegro", uk: "Бар, Чорногорія" },
    up: { en: "Scroll up", uk: "Нагору" },
    hi: { en: "Hi, I’m Olga", uk: "Привіт, я Ольга" },
    heroTitle: {
      en: "<strong>Product Manager</strong>",
      uk: "<strong>Product Manager</strong>",
    },
    heroPitch: {
      en: "3+ years of experience driving AI initiatives from Discovery to MVP launch in Healthcare and Legal startups. I am certified by Genesis IT School, with practical expertise in market research, product analytics, process coordination, and quality evaluation. I combine a legal background with structured analytical thinking and metric-driven decision-making.",
      uk: "Понад 3 роки досвіду в AI-ініціативах від Discovery до запуску MVP у стартапах у сферах Healthcare і Legal. Маю сертифікати Genesis IT School, практичний досвід у market research, продуктовій аналітиці, координації процесів і оцінці якості. Поєдную юридичну освіту зі структурним аналітичним мисленням і рішеннями на основі метрик.",
    },
    seeCases: { en: "See cases", uk: "Дивитися кейси" },
    domains: { en: "Domains", uk: "Домени" },
    focus: { en: "Focus", uk: "Фокус" },
    focusText: {
      en: "Product discovery, market research, product analytics, hypotheses and prioritization",
      uk: "Product discovery, дослідження ринку, продуктова аналітика, гіпотези та пріоритизація",
    },
    based: { en: "Based in", uk: "Локація" },
    outside: { en: "Outside work", uk: "Поза роботою" },
    outsideText: {
      en: "I sing — usually on stage.",
      uk: "Я співаю — зазвичай на сцені.",
    },
    casesTitle: { en: "Cases", uk: "Кейси" },
    all: { en: "All", uk: "Усі" },
    readCase: { en: "Read case", uk: "Читати кейс" },
    showing: { en: "Cases with", uk: "Кейси з навичкою" },
    clear: { en: "Clear", uk: "Скинути" },
    empty: { en: "Nothing here yet.", uk: "Поки що порожньо." },
    noCase: { en: "not shown in a case yet", uk: "поки немає в кейсах" },
    speakingTitle: { en: "Speaking", uk: "Виступи" },
    speakingSub: {
      en: "Talks about career change, courage and adapting to a new field.",
      uk: "Виступи про зміну кар’єри, сміливість і адаптацію до нової сфери.",
    },
    speaker: { en: "Speaker", uk: "Спікерка" },
    powerSkills: { en: "Power skills", uk: "Надпрофесійні навички" },
    event: { en: "Event", uk: "Подія" },
    skillsTitle: { en: "Skills", uk: "Навички" },
    expTitle: { en: "Experience", uk: "Досвід" },
    certsTitle: {
      en: "Certifications & Achievements",
      uk: "Сертифікати та досягнення",
    },
    allCases: { en: "All cases", uk: "Усі кейси" },
    backHome: { en: "Back to Home", uk: "На головну" },
    format: { en: "Format", uk: "Формат" },
    teamProject: { en: "Team project", uk: "Командний проєкт" },
    teamWork: { en: "Team work", uk: "Командна робота" },
    pawCount: {
      en: "Paws collected: {n} of {t}",
      uk: "Зібрано лапок: {n} з {t}",
    },
    pawIntro: {
      en: "<strong>Welcome to my space!</strong><br>The cat worked hard. Read my {t} cases to collect {t} paws and make him happy.",
      uk: "<strong>Вітаю у моєму просторі!</strong><br>Котик старався. Прочитай {t} кейси, збери {t} лапки й зроби його щасливим.",
    },
    pawStart: { en: "Start", uk: "Почати" },
    pawClose: { en: "Close", uk: "Закрити" },
    pawGot: { en: "Paw collected: {n}/{t}", uk: "Лапку зібрано: {n}/{t}" },
    pawDoneTitle: {
      en: "{t}/{t} paws! The cat is happy!",
      uk: "{t}/{t} лапки! Кіт задоволений!",
    },
    pawDoneText: {
      en: "Thanks for reading to the end. Interested in working together?",
      uk: "Дякую, що дочитали до кінця. Зацікавила співпраця?",
    },
    pawCatAlt: {
      en: "A happy cat at a laptop",
      uk: "Щасливий кіт за ноутбуком",
    },
    story: { en: "Story", uk: "Зміст" },
    skillsLbl: { en: "Skills", uk: "Навички" },
    toolsLbl: { en: "Tools", uk: "Інструменти" },
    artifactsLbl: { en: "Artifacts", uk: "Артефакти" },
    soon: { en: "Link coming soon", uk: "Посилання незабаром" },
    nextCase: { en: "Next case", uk: "Наступний кейс" },
    enlarge: { en: "Click to enlarge", uk: "Натисніть, щоб збільшити" },
    menu: { en: "Menu", uk: "Меню" },
    theme: { en: "Toggle theme", uk: "Змінити тему" },
  };

  /* ================= content ================= */
  var SEG = { genesis: "genesis", personal: "personal" };

  var CASES = [
    {
      id: "market-research",
      seg: SEG.genesis,
      cover: "tam",
      team: true,
      teamLabel: "teamWork",
      title: {
        en: "Market research: should we launch in the Period Tracker market?",
        uk: "Дослідження ринку: чи варто запускатися на ринку Period Tracker?",
      },
      short: {
        en: "Period Tracker market research",
        uk: "Дослідження ринку Period Tracker",
      },
      line: { en: "", uk: "" },
      detailLead: "",
      sections: [
        {
          id: "challenge",
          h: { en: "The challenge", uk: "Задача" },
          body: {
            en: '<div class="prose"><p>A company was considering entering the Period Tracker app market. The team prepared a report for its management board answering one question: <strong>should we launch now, and why?</strong> The criteria: can the market support a $100M-revenue company, and what would it take to beat the #1 player.</p></div>',
            uk: '<div class="prose"><p>Компанія розглядала вихід на ринок застосунків Period Tracker. Команда готувала звіт для правління з відповіддю на одне питання: <strong>чи запускатися зараз і чому?</strong> Критерії: чи може ринок дати компанію з виручкою $100M і що потрібно, щоб обійти гравця №1.</p></div>',
          },
        },
        {
          id: "verdict",
          h: { en: "The verdict", uk: "Висновок" },
          body: {
            en: '<div class="prose"><p><strong>Not recommended.</strong> The market can’t reach $100M ARR within 3–5 years. Built on three points:</p></div><div class="points points-spaced"><div class="point"><h3>A small realistic share</h3><p>TAM is $500M–$1B and SAM ~$165M, but a new player’s realistic SOM in 3–5 years is only $5–25M.</p><p>The best new player so far, Natural Cycles, reached $13M in 3 years. The path to $100M takes at least 7–10 years.</p></div><div class="point"><h3>Flo is hard to catch</h3><p>Flo holds 73% of the revenue. Its lead rests on:</p><ul class="point-list"><li><strong>Data moat:</strong> 380M+ users whose data powers personalization.</li><li><strong>Brand authority:</strong> “#1 App” positioning and $30–50M a year on acquisition.</li><li><strong>Lifecycle lock-in:</strong> from first period to menopause.</li><li><strong>Top retention:</strong> D180 of 6.4%, the highest on the market.</li></ul></div><div class="point"><h3>Wearables take over tracking</h3><p>Oura Ring and WHOOP already track the cycle without a separate app, and basic tracking is free in Apple Health.</p></div></div>',
            uk: '<div class="prose"><p><strong>Не рекомендовано.</strong> Ринок не дає $100M ARR на горизонті 3–5 років. Висновок спирається на три тези:</p></div><div class="points points-spaced"><div class="point"><h3>Мала реалістична частка</h3><p>TAM — $500M–$1B, SAM — ~$165M, але реалістичний SOM нового гравця за 3–5 років лише $5–25M.</p><p>Найкращий результат нового гравця — Natural Cycles, $13M за 3 роки. Шлях до $100M — мінімум 7–10 років.</p></div><div class="point"><h3>Flo важко наздогнати</h3><p>Flo має 73% виручки. Її перевага тримається на:</p><ul class="point-list"><li><strong>Data moat:</strong> 380M+ користувачів, дані яких живлять персоналізацію.</li><li><strong>Авторитет бренду:</strong> позиціювання «#1 App» і $30–50M на рік на залучення.</li><li><strong>Lifecycle lock-in:</strong> від першого циклу до менопаузи.</li><li><strong>Найвищий retention:</strong> D180 — 6.4%, найкращий на ринку.</li></ul></div><div class="point"><h3>Носимі пристрої забирають трекінг</h3><p>Oura Ring і WHOOP уже відстежують цикл без окремого застосунку, а базовий трекінг безкоштовний в Apple Health.</p></div></div>',
          },
        },
        {
          id: "my-part",
          h: { en: "What I did", uk: "Моя частина" },
          body: {
            en: '<div class="prose"><ul><li><strong>Monetization models:</strong> compared the business models of the top apps. Freemium → Premium subscription is the only model on the market: $40–80 per year, 5–8% conversion.</li><li><strong>Competitive advantages:</strong> since all players use the same model, I researched what makes each leader hard to copy — data flywheel (Flo), FDA clearance (Natural Cycles), science and privacy (Clue), web-to-app quiz (Lively).</li></ul></div><div class="cta-row cta-row-spaced"><a class="btn btn-primary" href="https://drive.google.com/file/d/19CQR4bNyDdbLZAkdAFRtgYK3TUCuVk3u/view?usp=sharing" target="_blank" rel="noopener noreferrer">Open the research report <span class="arr">↗</span></a><a class="btn btn-primary" href="https://docs.google.com/spreadsheets/d/1cekfx5xEuzKEgs-oYFKbTU3L91_NgFV7/edit?gid=1707708720#gid=1707708720" target="_blank" rel="noopener noreferrer">Competitor list <span class="arr">↗</span></a></div>',
            uk: '<div class="prose"><ul><li><strong>Моделі монетизації:</strong> порівняла бізнес-моделі топ-застосунків. Freemium → Premium-підписка — єдина модель на ринку: $40–80 на рік, конверсія 5–8%.</li><li><strong>Конкурентні переваги:</strong> модель у всіх гравців однакова, тож я дослідила, що захищає кожного лідера від копіювання — data flywheel (Flo), FDA Clearance (Natural Cycles), наука і privacy (Clue), web-to-app квіз (Lively).</li></ul></div><div class="cta-row cta-row-spaced"><a class="btn btn-primary" href="https://drive.google.com/file/d/1kDzZfH2ivztcTZMSPjcuDMqAHrQb0RFe/view?usp=sharing" target="_blank" rel="noopener noreferrer">Відкрити дослідження <span class="arr">↗</span></a><a class="btn btn-primary" href="https://docs.google.com/spreadsheets/d/1cekfx5xEuzKEgs-oYFKbTU3L91_NgFV7/edit?gid=1707708720#gid=1707708720" target="_blank" rel="noopener noreferrer">Список конкурентів <span class="arr">↗</span></a></div>',
          },
        },
      ],
      skills: {
        en: [
          "Market research",
          "Market sizing (TAM / SAM / SOM)",
          "Competitive analysis",
          "Business model analysis",
          "Go-to-market planning",
          "Funnel design",
          "Creative strategy",
        ],
        uk: [
          "Дослідження ринку",
          "Оцінка ринку (TAM / SAM / SOM)",
          "Конкурентний аналіз",
          "Аналіз бізнес-моделей",
          "Аналіз каналів залучення",
          "Оцінка CAC / CPI / LTV",
          "Моделювання маркетингового бюджету",
          "Планування go-to-market",
          "Дизайн воронки",
          "Креативна стратегія",
        ],
      },
      tools: [
        "AppMagic",
        "SensorTower",
        "SimilarWeb",
        "Meta Ad Library",
        "Google Ads Transparency",
        "TikTok Creative Center",
        "BigSpy",
        "Google Trends",
        "Figma",
      ],
      artifacts: [],
    },
    {
      id: "review-analysis",
      seg: SEG.genesis,
      cover: "bars",
      title: {
        en: "Why are users unhappy with Email Cleanup? Review analysis and product hypotheses",
        uk: "Чому користувачі незадоволені Email Cleanup? Аналіз відгуків і продуктові гіпотези",
      },
      short: {
        en: "Email Cleanup review analysis",
        uk: "Аналіз відгуків Email Cleanup",
      },
      line: { en: "", uk: "" },
      sections: [
        {
          id: "challenge",
          h: { en: "The challenge", uk: "Задача" },
          body: {
            en: '<div class="prose"><p>“X” is an iPhone app that helps users free up storage: it removes duplicate photos, compresses videos, finds large files, cleans email, and shows battery and memory widgets.</p><p>Users were less satisfied with the <strong>Email Cleanup</strong> feature than with the others. Alongside the analytical research, the team decided to analyze App Store reviews about this feature and generate hypotheses from them.</p><p><strong>Data:</strong> 290 App Store reviews (269 after excluding positive ones).</p></div>',
            uk: '<div class="prose"><p>«X» — застосунок для iPhone, який допомагає звільнити пам’ять: видаляє дублікати фото, стискає відео, знаходить великі файли, чистить пошту й показує віджети батареї та пам’яті.</p><p>Функцією <strong>Email Cleanup</strong> користувачі були задоволені менше, ніж іншими. Паралельно з аналітичним дослідженням команда вирішила проаналізувати відгуки в App Store про цю функцію та сформувати з них гіпотези.</p><p><strong>Дані:</strong> 290 відгуків з App Store (269 після виключення позитивних).</p></div>',
          },
        },
        {
          id: "approach",
          h: { en: "Approach", uk: "Підхід" },
          body: {
            en: '<div class="points"><div class="point"><h3>1 · Data collection</h3><p>290 App Store reviews about the feature.</p></div><div class="point"><h3>2 · Classification & visualization</h3><p>AI-assisted categorization of 269 non-positive reviews, then charts.</p></div><div class="point"><h3>3 · Hypotheses</h3><p>Prioritized by impact on the core flow.</p></div></div>',
            uk: '<div class="points"><div class="point"><h3>1 · Збір даних</h3><p>290 відгуків з App Store про функцію.</p></div><div class="point"><h3>2 · Класифікація та візуалізація</h3><p>Категоризація 269 непозитивних відгуків за допомогою AI, потім графіки.</p></div><div class="point"><h3>3 · Гіпотези</h3><p>Пріоритизовані за впливом на основний сценарій.</p></div></div>',
          },
        },
        {
          id: "findings",
          h: { en: "What reviews say", uk: "Що кажуть відгуки" },
          body: { en: "__BARS__", uk: "__BARS__" },
        },
      ],
      skills: {
        en: [
          "Qualitative & quantitative review analysis",
          "AI-assisted data categorization",
          "Hypothesis formulation",
          "Prioritization",
        ],
        uk: [
          "Якісний і кількісний аналіз відгуків",
          "Категоризація даних за допомогою AI",
          "Формулювання гіпотез",
          "Пріоритизація",
        ],
      },
      tools: ["Claude", "Excel / Google Sheets"],
      artifacts: [
        {
          label: { en: "Read solution", uk: "Переглянути рішення" },
          url: "https://docs.google.com/spreadsheets/d/1m-12YQSupuNWhXn7LRdKyD4SuP1PNdRV/edit?gid=1637562072#gid=1637562072",
        },
      ],
    },
    {
      id: "email-subscription",
      seg: SEG.genesis,
      cover: "dropoff",
      title: {
        en: "Where does the subscription funnel leak?",
        uk: "Де втрачаються користувачі у воронці підписки?",
      },
      short: {
        en: "Subscription funnel analysis",
        uk: "Аналіз воронки підписки",
      },
      line: { en: "", uk: "" },
      sections: [
        {
          id: "challenge",
          h: { en: "The challenge", uk: "Задача" },
          body: {
            en: '<div class="prose"><p>A subscription app offers a 7-day free trial, then a weekly plan at $4.99 (Apple takes 30%). Using event data for 3,341 trial users, build the trial-to-payment funnel, calculate LTV, compare conversion and retention across regions and user groups, and propose product hypotheses.</p></div>',
            uk: '<div class="prose"><p>Застосунок пропонує 7-денний безкоштовний пробний період, після якого доступна тижнева підписка за $4.99 (комісія Apple — 30%). На основі подій 3 341 користувача пробного періоду потрібно побудувати воронку від тріалу до оплати, розрахувати LTV, порівняти конверсію й утримання в різних регіонах і групах користувачів та запропонувати продуктові гіпотези.</p></div>',
          },
        },
        {
          id: "what-i-did",
          h: { en: "What I did", uk: "Що я зробила" },
          body: {
            en: '<div class="prose"><h3>1. Funnel and unit economics</h3><p>From user-level events (the number of payment records per user ID), I built the funnel from trial to the 5th payment:</p><p><strong>3,341 trials → 1,169 first payments (35.0%) → 870 → 724 → 620 → 551</strong></p><p>Step retention: 74.4% → 83.2% → 85.6% → 88.9%.</p><p>Six-week LTV (trial + 5 payments): <strong>$4.11 per trial user</strong>.</p><div class="points subscription-points"><div class="point"><img class="part-image" src="assets/images/cases/email-subscription/subscription-presentation-slide-08.png" alt="Original presentation slide: subscription funnel and LTV" width="1440" height="810" loading="lazy"></div></div></div>',
            uk: '<div class="prose"><h3>Воронка та юніт-економіка</h3><p>За подіями на рівні користувачів (кількістю записів про оплату для кожного user ID) я побудувала воронку від тріалу до п’ятої оплати:</p><p><strong>3 341 тріал → 1 169 перших оплат (35,0%) → 870 → 724 → 620 → 551</strong></p><p>Утримання між оплатами: 74,4% → 83,2% → 85,6% → 88,9%.</p><p>LTV за 6 тижнів (тріал + 5 оплат): <strong>$4.11 на користувача тріалу</strong>.</p><div class="points subscription-points"><div class="point"><img class="part-image" src="assets/images/cases/email-subscription/subscription-presentation-slide-08.png" alt="Оригінальний слайд презентації: воронка підписки та LTV" width="1440" height="810" loading="lazy"></div></div></div>',
          },
        },
        {
          id: "segments",
          h: { en: "User segmentation", uk: "Сегментація користувачів" },
          images: [
            {
              src: "assets/images/cases/email-subscription/subscription-presentation-slide-09.png",
              alt: {
                en: "Original presentation slide: regional conversion and net LTV",
                uk: "Оригінальний слайд презентації: конверсія та чистий LTV за регіонами",
              },
              width: 1440,
              height: 810,
            },
            {
              src: "assets/images/cases/email-subscription/subscription-presentation-slide-10.png",
              alt: {
                en: "Original presentation slide: conversion and refund analysis by user segment",
                uk: "Оригінальний слайд презентації: аналіз конверсії та повернень за сегментами",
              },
              width: 1440,
              height: 810,
            },
          ],
          body: {
            en: '<div class="prose"><p>I compared conversion (CR1), net LTV, and refund rates across segments and drew the following conclusions.</p><h3>2. Geo segmentation (CR1, CR2, LTV)</h3><div class="case-data-table-wrap"><table class="case-data-table"><thead><tr><th>Region</th><th>Share of trials</th><th>Trial → 1st payment</th><th>1st → 2nd</th><th>Net LTV</th></tr></thead><tbody><tr><th scope="row">Tier 1 (US, UK, AU, CA)</th><td>25.5%</td><td>42.6%</td><td>78.5%</td><td>$5.22</td></tr><tr><th scope="row">Rich West</th><td>6.9%</td><td>40.6%</td><td>79.6%</td><td>$4.93</td></tr><tr><th scope="row">Other (Rest of World)</th><td>63.5%</td><td>31.6%</td><td>72.1%</td><td>$3.64</td></tr><tr><th scope="row">Spanish-speaking</th><td>4.1%</td><td>31.6%</td><td>62.8%</td><td>$3.13</td></tr></tbody></table></div><ul><li>Most of the volume (63.5%) comes from the segment with the second-lowest LTV.</li><li>Spanish-speaking countries have both the lowest conversion and the weakest first renewal.</li><li>Spanish-language users overall convert at 40.0%, so the gap looks driven by the region (most likely purchasing power), not the language. This needs testing.</li></ul><h3>3. Other user groups</h3><p>I identified four important behavioral patterns across different user groups:</p><ul><li><strong>iOS version:</strong> iOS 18 converts at 36.1% (2,963 users), iOS 17 at 25.5% (321 users).</li><li><strong>System theme:</strong> light 38.2% (1,981 users), dark 33.9% (1,274 users).</li><li><strong>Language/region:</strong> Spanish-language users in Tier 1 40.0%, overall average 35.0%, Spanish region 31.6%, Turkish 25.0%, Japanese 23.3%.</li><li><strong>Refunds:</strong> 346 refunds (8.8%), all on paid subscriptions. </li></ul></div>',
            uk: '<div class="prose"><p>Я порівняла конверсію (CR1), чистий LTV і частку повернень коштів у різних сегментах та сформулювала такі висновки.</p><h3>2. Географічна сегментація (CR1, CR2, LTV)</h3><div class="case-data-table-wrap"><table class="case-data-table"><thead><tr><th>Регіон</th><th>Частка тріалів</th><th>Тріал → перша оплата</th><th>Перша → друга</th><th>Чистий LTV</th></tr></thead><tbody><tr><th scope="row">Tier 1 (США, Велика Британія, Австралія, Канада)</th><td>25,5%</td><td>42,6%</td><td>78,5%</td><td>$5.22</td></tr><tr><th scope="row">Багаті країни Заходу</th><td>6,9%</td><td>40,6%</td><td>79,6%</td><td>$4.93</td></tr><tr><th scope="row">Інші (решта світу)</th><td>63,5%</td><td>31,6%</td><td>72,1%</td><td>$3.64</td></tr><tr><th scope="row">Іспаномовні країни</th><td>4,1%</td><td>31,6%</td><td>62,8%</td><td>$3.13</td></tr></tbody></table></div><ul><li>Найбільша частка користувачів (63,5%) припадає на сегмент із другим найнижчим LTV.</li><li>В іспаномовних країнах найнижча конверсія та найслабше перше поновлення.</li><li>Загальна конверсія іспаномовних користувачів — 40,0%, тож розрив, імовірно, пов’язаний із регіоном (можливо, купівельною спроможністю), а не з мовою. Це потрібно перевірити.</li></ul><h3>3. Інші групи користувачів</h3><p>Я визначила чотири важливі поведінкові закономірності в різних групах користувачів:</p><ul><li><strong>Версія iOS:</strong> конверсія на iOS 18 — 36,1% (2 963 користувачі), на iOS 17 — 25,5% (321 користувач).</li><li><strong>Тема системи:</strong> світла — 38,2% (1 981 користувач), темна — 33,9% (1 274 користувачі).</li><li><strong>Мова/регіон:</strong> іспаномовні користувачі Tier 1 — 40,0%, середній показник — 35,0%, іспаномовний регіон — 31,6%, турецька — 25,0%, японська — 23,3%.</li><li><strong>Повернення коштів:</strong> 346 повернень (8,8%) — усі за платними підписками. У Tier 1 частка була найвищою серед основних сегментів (9,5%), а з кожною оплатою знизилася з 10,3% до 7,3% — це може свідчити про вищу лояльність тих, хто залишається довше.</li></ul></div>',
          },
        },
        {
          id: "cohort-forecast",
          h: {
            en: "Cohort revenue projection",
            uk: "Прогноз доходу когорти",
          },
          images: [
            {
              src: "assets/images/cases/email-subscription/subscription-presentation-slide-11.png",
              alt: {
                en: "Original presentation slide: June 2025 cohort revenue projection",
                uk: "Оригінальний слайд презентації: прогноз доходу когорти червня 2025 року",
              },
              width: 1440,
              height: 810,
            },
          ],
          body: {
            en: '<div class="prose"><p>For the June 2025 cohort, 3,935 payments generated $13,733 net of Apple’s 30% commission. Projecting from observed weekly retention of 88–90%, I estimate <strong>$28–30K by month 6 and $31–33K by month 12</strong>. About 80% of lifetime revenue is realized in the first six months, so early conversion and retention have the greatest impact on annual LTV.</p></div>',
            uk: '<div class="prose"><p>Когорта червня 2025 року здійснила 3 935 оплат і принесла $13 733 після комісії Apple у 30%. На основі спостережуваного тижневого утримання на рівні 88–90% прогнозую <strong>$28–30K до шостого місяця та $31–33K до дванадцятого</strong>. Близько 80% доходу за весь життєвий цикл надходить протягом перших шести місяців, тому рання конверсія й утримання найбільше впливають на річний LTV.</p></div>',
          },
        },
        {
          id: "hypotheses",
          h: {
            en: "Growth hypotheses",
            uk: "Гіпотези зростання",
          },
          body: {
            en: '<div class="prose"><p>Based on the funnel and segment analysis, I proposed three product hypotheses, each with a target metric and expected uplift.</p></div><div class="points"><div class="point"><h3>1. Regional (PPP) pricing for Spanish-speaking countries</h3><p><strong>Metric:</strong> trial → 1st payment. <strong>Expected uplift:</strong> +6–8 pp in this segment.</p></div><div class="point"><h3>2. Region-specific onboarding (localized value messaging and social proof)</h3><p><strong>Metric:</strong> overall trial → 1st payment. <strong>Expected uplift:</strong> +3–5 pp.</p></div><div class="point"><h3>3. Pre-renewal reminders and a retention offer before the 2nd payment</h3><p><strong>Metric:</strong> 1st → 2nd payment retention. <strong>Expected uplift:</strong> +3–5 pp (from 74.4%).</p></div></div>',
            uk: '<div class="prose"><p>На основі аналізу воронки та сегментів я запропонувала три продуктові гіпотези.</p></div><div class="points"><div class="point"><h3>1. Регіональне ціноутворення (PPP) для іспаномовних країн</h3><p><strong>Метрика:</strong> тріал → перша оплата. <strong>Очікуваний приріст:</strong> +6–8 в. п. у цьому сегменті.</p></div><div class="point"><h3>2. Онбординг з урахуванням регіону (локалізована комунікація цінності та соціальний доказ)</h3><p><strong>Метрика:</strong> загальна конверсія з тріалу в першу оплату. <strong>Очікуваний приріст:</strong> +3–5 в. п.</p></div><div class="point"><h3>3. Нагадування перед поновленням і пропозиція для утримання перед другою оплатою</h3><p><strong>Метрика:</strong> утримання між першою та другою оплатами. <strong>Очікуваний приріст:</strong> +3–5 в. п. (від 74,4%).</p></div></div>',
          },
        },
      ],
      skills: {
        en: [
          "Funnel analysis",
          "Cohort analysis",
          "User segment analysis",
          "Unit economics",
          "Revenue forecasting",
          "Hypothesis",
        ],
        uk: [
          "Аналіз воронки",
          "Когортний аналіз",
          "Аналіз сегментів користувачів",
          "Юніт-економіка",
          "Прогнозування виручки",
          "Формулювання гіпотез",
        ],
      },
      tools: [],
      artifacts: [
        {
          label: { en: "Presentation", uk: "Презентація" },
          url: "https://drive.google.com/file/d/16OAw-Nyr8WtqiXoB4CoyBRNZQ234P3D9/view",
        },
        {
          label: { en: "Read solution", uk: "Переглянути рішення" },
          url: "https://docs.google.com/spreadsheets/d/1ZW7xevQIL0_REj-LOVj4DBEdWZR3tMjf/edit",
        },
      ],
    },
    {
      id: "strava-match",
      seg: SEG.genesis,
      cover: "phone",
      team: true,
      teamLabel: "teamWork",
      title: {
        en: "Strava.Match: expanding Strava into behavioral partner matching",
        uk: "Strava.Match: розширення Strava в пошук партнерів за поведінкою",
      },
      short: { en: "Strava.Match", uk: "Strava.Match" },
      line: { en: "", uk: "" },
      sections: [
        {
          id: "challenge",
          h: { en: "The challenge", uk: "Задача" },
          body: {
            en: '<div class="prose"><p>Propose an expansion strategy for Strava App into an adjacent or entirely new area, and present it to a jury that included C-level leaders from the Genesis ecosystem and partner companies. The team chose <strong>Strava</strong>.</p></div>',
            uk: '<div class="prose"><p>Запропонувати стратегію розширення для Strava App у суміжну або зовсім нову сферу й представити її журі, до якого входили C-level керівники з екосистеми Genesis і компаній-партнерів. Команда обрала <strong>Strava</strong>.</p></div>',
          },
        },
        {
          id: "idea",
          h: { en: "The idea", uk: "Ідея" },
          body: {
            en: '<div class="prose"><p><strong>Strava.Match</strong> matches athletes with training partners based on what they actually do (real pace, time and route from GPS data), not what they say in a profile. Built on three points:</p></div><div class="points points-spaced"><div class="point"><h3>Scale without a partner product</h3><p>Strava has 180M athletes, 50M monthly active users and $415M ARR, but no product that connects people in partner-dependent sports (tennis, padel, pickleball, others).</p></div><div class="point"><h3>Partners keep people training</h3><p>Solo athletes quit far more often than those with a partner (43% vs 6% in the cited research).</p></div><div class="point"><h3>A gap in the market</h3><p>Playtomic, MATCHi, Pickleheads, Tinder / Bumble BFF either cover only court sports, one region or one sport, or match on self-reported profiles without behavioral data.</p></div></div>',
            uk: '<div class="prose"><p><strong>Strava.Match</strong> підбирає спортсменам партнерів для тренувань за тим, що вони реально роблять (темп, час і маршрут з GPS-даних), а не за тим, що написано в профілі. Ідея спирається на три тези:</p></div><div class="points points-spaced"><div class="point"><h3>Масштаб без продукту для партнерів</h3><p>Strava вже має 180M спортсменів, 50M активних користувачів на місяць і $415M ARR, але немає продукту, що з’єднує людей у видах спорту, де потрібен партнер (теніс, падел, пікбол та інші).</p></div><div class="point"><h3>Партнер утримує в тренуваннях</h3><p>Ті, хто тренується сам, кидають значно частіше, ніж ті, хто має партнера (43% проти 6% у цитованому дослідженні).</p></div><div class="point"><h3>Прогалина на ринку</h3><p>Playtomic, MATCHi, Pickleheads, Tinder / Bumble BFF або покривають лише кортові види спорту, один регіон чи один вид спорту, або підбирають за анкетою без поведінкових даних.</p></div></div>',
          },
        },
        {
          id: "my-part",
          h: { en: "What I did", uk: "Моя частина" },
          body: {
            en: '<div class="prose"><ul><li><strong>Product analysis:</strong> Strava’s core user flows and functionality, and which existing features (Clubs, Flyby, Beacon, Segments) can carry the new layer.</li><li><strong>Competitor analysis:</strong> direct and adjacent players, what each does and cannot do, and Strava.Match’s position among them.</li><li><strong>Clickable prototype:</strong> the new-audience flow from first launch and pricing to discovering a match, sending a request, chat, joint activity and rating.</li></ul></div><div class="cta-row cta-row-spaced"><a class="btn btn-primary" href="https://www.figma.com/make/FMdeK9bwFecVGaJDwxYBc5/STRAVA.MATCH?p=f&amp;fullscreen=1" target="_blank" rel="noopener noreferrer">Try the interactive prototype <span class="arr">↗</span></a><a class="btn btn-primary" href="assets/presentations/Strava%20Final%20Presentation.pdf" target="_blank" rel="noopener noreferrer">Team Presentation <span class="arr">↗</span></a></div>',
            uk: '<div class="prose"><ul><li><strong>Аналіз продукту:</strong> основні користувацькі сценарії та функціональність Strava, а також які наявні функції (Clubs, Flyby, Beacon, Segments) можуть нести новий шар.</li><li><strong>Аналіз конкурентів:</strong> прямі й суміжні гравці, що кожен уміє і чого не вміє, та позиція Strava.Match серед них.</li><li><strong>Клікабельний прототип:</strong> сценарій нової аудиторії від першого запуску й ціноутворення до пошуку пари, запиту, чату, спільного тренування та оцінки, а також граничні стани (наявний Premium, холодний старт, безпека й скарга, нагадування про тріал, paywall).</li></ul></div><div class="cta-row cta-row-spaced"><a class="btn btn-primary" href="https://www.figma.com/make/FMdeK9bwFecVGaJDwxYBc5/STRAVA.MATCH?p=f&amp;fullscreen=1" target="_blank" rel="noopener noreferrer">Спробувати інтерактивний прототип <span class="arr">↗</span></a><a class="btn btn-primary" href="assets/presentations/Strava%20Final%20Presentation.pdf" target="_blank" rel="noopener noreferrer">Командна презентація <span class="arr">↗</span></a></div>',
          },
        },
      ],
      skills: {
        en: [
          "User flow analysis",
          "Competitive analysis",
          "UX prototyping with AI tools",
          "Team collaboration",
        ],
        uk: [
          "Аналіз користувацьких сценаріїв",
          "Конкурентний аналіз",
          "UX-прототипування з AI-інструментами",
          "Командна співпраця",
        ],
      },
      tools: ["Figma Make"],
      artifacts: [],
    },
  ];

  CASES = CASES.filter(function (c) {
    return c.id !== "review-analysis";
  }).concat(
    CASES.filter(function (c) {
      return c.id === "review-analysis";
    }),
  );

  var REVIEWS = [
    {
      en: "Unsupported email provider",
      uk: "Непідтримуваний поштовий провайдер",
      v: 19.7,
      n: 53,
    },
    { en: "Confusing UX", uk: "Заплутаний UX", v: 11.2 },
    {
      en: "Slow or freezing scans",
      uk: "Повільне або зависле сканування",
      v: 10.4,
    },
    { en: "Cleanup ineffective", uk: "Очищення не працює", v: 8.2 },
    { en: "Unsubscribe failures", uk: "Збої відписки", v: 7.1 },
    { en: "Too much manual work", uk: "Забагато ручної роботи", v: 7.1 },
  ];

  /* Skills summary; `c` = ids of cases where the skill is used (stable ids, not text matching). */
  var MR = "market-research",
    RA = "review-analysis",
    ES = "email-subscription",
    SM = "strava-match";
  var SKILLS = [
    {
      g: { en: "Research & Strategy", uk: "Дослідження та стратегія" },
      items: [
        { en: "Market research", uk: "Дослідження ринку", c: [MR] },
        { en: "TAM / SAM / SOM", uk: "TAM / SAM / SOM", c: [MR] },
        { en: "Competitive analysis", uk: "Конкурентний аналіз", c: [MR, SM] },
        { en: "Business model analysis", uk: "Аналіз бізнес-моделей", c: [MR] },
      ],
    },
    {
      g: {
        en: "Product Analytics & Metrics",
        uk: "Продуктова аналітика та метрики",
      },
      wide: true,
      items: [
        {
          en: "Funnel & cohort analysis",
          uk: "Аналіз воронки та когорт",
          c: [ES],
        },
        { en: "LTV / CAC / CPI", uk: "LTV / CAC / CPI", c: [MR, ES] },
        { en: "Retention analysis", uk: "Аналіз утримання", c: [ES] },
        {
          en: "Hypothesis formulation & prioritization",
          uk: "Формулювання та пріоритизація гіпотез",
          c: [RA, ES],
        },
        {
          en: "Qualitative & quantitative analysis",
          uk: "Якісний і кількісний аналіз",
          c: [RA],
        },
      ],
    },
    {
      g: { en: "Product & UX", uk: "Продукт і UX" },
      items: [
        {
          en: "User flow analysis",
          uk: "Аналіз користувацьких сценаріїв",
          c: [SM],
        },
        {
          en: "UX prototyping with AI tools",
          uk: "UX-прототипування з AI",
          c: [SM],
        },
        { en: "Funnel design", uk: "Дизайн воронки", c: [MR] },
      ],
    },
    {
      g: { en: "Tools", uk: "Інструменти" },
      tool: true,
      wide: true,
      items: [
        { en: "AppMagic", c: [MR] },
        { en: "SensorTower", c: [MR] },
        { en: "SimilarWeb", c: [MR] },
        { en: "Meta Ad Library", c: [MR] },
        { en: "Google Ads Transparency", c: [MR] },
        { en: "TikTok Creative Center", c: [MR] },
        { en: "BigSpy", c: [MR] },
        { en: "Google Trends", c: [MR] },
        { en: "Figma", c: [MR, SM] },
        { en: "Figma Make", c: [MR, SM] },
        { en: "Claude", c: [RA] },
        { en: "Antigravity", c: [] },
        { en: "Higgsfield", c: [] },
        { en: "CapCut", c: [] },
        { en: "Jira", c: [] },
        { en: "Confluence", c: [] },
        { en: "Linear", c: [] },
        { en: "Notion", c: [] },
        { en: "Miro", c: [] },
        { en: "Lovable", c: [] },
      ],
    },
  ];
  var POWER_SKILLS = [
    { en: "Ownership", uk: "Ownership" },
    { en: "Leadership & mentoring", uk: "Лідерство та менторство" },
    { en: "Meeting facilitation", uk: "Фасилітація зустрічей" },
    { en: "Product demo", uk: "Продуктове демо" },
  ];

  var TALKS = [
    {
      d: "21",
      m: { en: "May 2026", uk: "травня 2026" },
      title: {
        en: "Career switch: from the public sector into IT in 1 month. How not to miss your chance to change your life.",
        uk: "Кар’єрний світч: з держсектору в IT за 1 місяць. Як не прогавити свій шанс змінити життя.",
      },
      event: {
        en: "Break the Pattern — Google Developer Group Kyiv (GDG Kyiv), Women Techmakers",
        uk: "Break the Pattern — Google Developer Group Kyiv (GDG Kyiv), Women Techmakers",
      },
      desc: {
        en: "A personal story of moving into IT and the opportunities we often fail to notice. The talk covers courage as a driver of change, the difficulties that make us stronger, and tools for adapting to a new field.",
        uk: "Особиста історія переходу в IT і можливостей, яких ми часто не помічаємо. Про сміливість як рушій змін, труднощі, що роблять нас сильнішими, та інструменти адаптації до нової сфери.",
      },
    },
  ];

  var JOBS = [
    {
      when: { en: "Nov 2024 – Jul 2026", uk: "лис 2024 – лип 2026" },
      role: "AI Data Analyst",
      co: "Roosh",
    },
    {
      when: { en: "Oct 2022 – Mar 2024", uk: "жов 2022 – бер 2024" },
      role: "Data Annotation Project Manager",
      path: {
        en: "Promoted from Data Annotator to Project Manager",
        uk: "Підвищення з Data Annotator до Project Manager",
      },
      co: "Mobilunity",
    },
    {
      when: { en: "Sep 2021 – Apr 2022", uk: "вер 2021 – кві 2022" },
      role: "Data Annotator",
      path: {
        en: "Appointed Assistant Supervisor in recognition of high-quality work",
        uk: "Призначена Assistant Supervisor за високу якість роботи",
      },
      co: "Label Your Data",
    },
    {
      when: { en: "Jul 2019 – Aug 2021", uk: "лип 2019 – сер 2021" },
      role: { en: "Legal Counsel", uk: "Юрисконсульт" },
      co: {
        en: "Department of Land Resources",
        uk: "Департамент земельних ресурсів",
      },
    },
  ];

  var CERTS = [
    {
      img: "assets/images/certificates/cert-genesis.webp",
      title: { en: "IT Product School", uk: "IT Product School" },
      org: "Genesis Academy",
      date: { en: "May 2026 · 3 months", uk: "травень 2026 · 3 місяці" },
    },
    {
      title: {
        en: "Product Metrics and Analytics",
        uk: "Product Metrics and Analytics",
      },
      org: { en: "Hard Skills for PMs", uk: "Hard Skills for PMs" },
      date: { en: "Aug – Oct 2026", uk: "серп – жовт 2026" },
    },
    {
      img: "assets/images/certificates/cert-diia.webp",
      title: { en: "Diia", uk: "Diia" },
      org: {
        en: "3rd place in the Diia.AI Contest",
        uk: "3-тє місце у Diia.AI Contest",
      },
      date: { en: "Dec 2025", uk: "грудень 2025" },
    },
    {
      img: "assets/images/certificates/cert-kaizen.webp",
      title: { en: "Leadership Toolbox course", uk: "Курс Leadership Toolbox" },
      org: "Kaizen",
      date: { en: "Sep – Oct 2024", uk: "вер – жовт 2024" },
    },
  ];

  /* Quotes are verbatim from LinkedIn (English originals); names are intentionally not shown.
   TODO: replace `url` with each recommender's own LinkedIn profile link when available. */
  var REC_URL =
    "https://www.linkedin.com/in/olhatereshchenko/details/recommendations/";
  var RECS = [
    {
      role: { en: "Senior Software Engineer", uk: "Senior Software Engineer" },
      rel: { en: "Same team at Roosh", uk: "Одна команда в Roosh" },
      when: { en: "Nov 2026", uk: "листопад 2026" },
      text: "I worked with Olga at Roosh and really appreciated having her on the team. Her main responsibilities were QA and annotation, but she was always interested in the bigger picture. She brought valuable domain knowledge to the team, noticed when something didn\u2019t quite match the product requirements, and took the initiative to reach out to stakeholders to clarify things. I especially appreciated how much she cared about the product beyond her assigned tasks. She often came up with ideas for improvements and genuinely thought about how people would use what we were building. Olga was a great colleague to work with, and I\u2019d gladly work with her again!",
      url: REC_URL,
    },
    {
      role: {
        en: "Growth Director at Mobilunity",
        uk: "Growth Director у Mobilunity",
      },
      rel: {
        en: "Senior colleague at Mobilunity",
        uk: "Старша колега в Mobilunity",
      },
      when: { en: "Feb 2024", uk: "лютий 2024" },
      text: "Olha is a very quick learning professional with a strong passion to AI and ML. She is able to take variety of additional tasks, way above her main responsibilities, learn and explore ever-changing AI world and at the same time show perfect quality and speed on the main project. Communication with Olha is always smooth - she is very open to any feedback and speaks up, when needed.",
      url: REC_URL,
    },
  ];
  var LI_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>';

  var NAV = ["home", "about", "cases", "recommendations", "contact"];

  global.PortfolioData = {
    UI: UI,
    SEG: SEG,
    CASES: CASES,
    REVIEWS: REVIEWS,
    SKILLS: SKILLS,
    POWER_SKILLS: POWER_SKILLS,
    TALKS: TALKS,
    JOBS: JOBS,
    CERTS: CERTS,
    REC_URL: REC_URL,
    RECS: RECS,
    LI_SVG: LI_SVG,
    NAV: NAV,
  };
})(window);
