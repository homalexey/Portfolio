export const profile = {
  name: "Алексей Хомячук",
  roles: "Креативный копирайтер · Сценарист · Нарративный дизайнер",
  lead: "Придумываю истории для брендов, экрана и игр. Прошёл путь от регионального телевидения до международного креативного агентства, выпустил роман и визуальную новеллу.",
  about: [
    "Начинал на телеканале БСТ, где работал редактором и ассистентом режиссёра. Затем был креативным копирайтером в агентстве «БезНебес»: писал тексты и сценарии, придумывал нейминги и концепции.",
    "Параллельно пишу фантастику и хоррор, участвую в литературных конкурсах и переношу свои истории в игры. Изучаю кинодраматургию и нарративный дизайн, а рутину и прототипы ускоряю с помощью нейросетей.",
    "Хочу расти в контенте и сторителлинге: придумывать миры, персонажей и креатив, который цепляет.",
  ],
  email: "homalexey@gmail.com",
  telegram: "https://t.me/homalexey",
  photos: [
    { image: "me-0", position: "70% center" },
    { image: "me-photo-1", position: "56% center" },
    { image: "me-photo-2", position: "center 30%" },
    { image: "me-photo-3", position: "center 30%" },
  ],
};

export const resumes = {
  copy: { label: "Резюме лид-копирайтера", href: "https://ufa.hh.ru/resume/3e7a95a8ff0ffc63750039ed1f624d45457164" },
  narrative: { label: "Резюме нарративного дизайнера", href: "https://ufa.hh.ru/resume/28820a50ff0f48a6eb0039ed1f587143416471" },
  script: { label: "Резюме сценариста", href: "https://ufa.hh.ru/resume/0945a821ff0828e4530039ed1f666e4f454732" },
};

export const otherResumes = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aleksey-khomyachuk-7778233a6" },
  { label: "Резюме на «Буду»", href: "https://budu.jobs/cv/p/68a20281-0577-4aa1-95fd-effb381a4b2e" },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aleksey-khomyachuk-7778233a6" },
  { label: "Telegram-канал", href: "https://t.me/mrhlebs" },
  { label: "vc.ru", href: "https://vc.ru/id3713404" },
  { label: "Medium", href: "https://medium.com/@homalexey" },
  { label: "GitHub", href: "https://github.com/homalexey" },
];

export const facts = [
  { value: "с 2020 года", label: "работаю с контентом для ТВ и диджитала" },
  { value: "45 000+", label: "слушателей подкаста «Пора баиньки» за 2026 год" },
  { value: "250 000+", label: "просмотров за неделю у ролика в личном аккаунте" },
  { value: "2 игры", label: "выпущены на VK Play и в Telegram" },
];

export const tracks = [
  {
    title: "Копирайтер",
    text: "Экспертные и SEO-статьи, посты для соцсетей, тексты для сайтов и нейминг.",
    href: "/works/texts",
    cta: "Смотреть тексты",
    resume: resumes.copy,
  },
  {
    title: "Сценарист",
    text: "Реклама, корпоративное кино, Reels, документальные фильмы и телешоу.",
    href: "/works/scripts",
    cta: "Смотреть сценарии",
    resume: resumes.script,
  },
  {
    title: "Нарративный дизайнер",
    text: "Визуальная и текстовая новеллы, ветвящиеся сюжеты, настольная игра для бренда.",
    href: "/works/games",
    cta: "Смотреть игры",
    resume: resumes.narrative,
  },
];

export const featured = [
  {
    title: "«Святая Мария»",
    tag: "Визуальная новелла · VK Play",
    text: "Полярный хоррор по моему рассказу. Автор сценария и музыки, собрал игру сам.",
    image: "game-6",
    href: "/works/games#games/svyataya-mariya",
  },
  {
    title: "«Валериан Альбанов. На юг, к Земле Франца-Иосифа»",
    tag: "Документальный фильм · БСТ",
    text: "Первый фильм о штурмане экспедиции Брусилова: две командировки и дюжина интервью.",
    image: "doc-2",
    href: "/works/scripts#docs/albanov",
  },
  {
    title: "Рекламный ролик «Дентора»",
    tag: "Реклама · Аджио Фармацевтикалз",
    text: "Ролик-песня для YouTube. Написал сценарий и текст песни.",
    image: "v-1BXaxq",
    href: "/works/scripts#ads/dentora",
  },
  {
    title: "«РедРоу»",
    tag: "Нейминг и сайт",
    text: "Название для сервиса ремонта грузовиков и все тексты для его сайта.",
    image: "site-0",
    href: "/works/naming#naming/redrou",
  },
  {
    title: "«Пора баиньки»",
    tag: "Подкаст · Яндекс Музыка",
    text: "Сказки со взрослой моралью. Подкаст агентства продолжает набирать аудиторию через два года после записи.",
    image: "",
    href: "/works/scripts#ads/pora-bainki",
  },
  {
    title: "Блог агентства «БезНебес»",
    tag: "Экспертные статьи",
    text: "Выстроил процесс от брифа коллег до SEO-структуры. Материалы выходят в блоге и на vc.ru.",
    image: "",
    href: "/works/texts#expert/beznebes-expert",
  },
];

export const chain = [
  { kind: "Документальный фильм", title: "«Валериан Альбанов»", text: "Работа над историей пропавшей экспедиции Брусилова для телеканала БСТ.", href: "/works/scripts#docs/albanov" },
  { kind: "Рассказ", title: "«Святая Мария»", text: "Хоррор по мотивам той же экспедиции, участник конкурса «Самая страшная книга 2025».", href: "/works/prose#stories/mariya-story" },
  { kind: "Игра", title: "«Святая Мария»", text: "Визуальная новелла на VK Play с авторской музыкой.", href: "/works/games#games/svyataya-mariya" },
];

export const experience = [
  {
    period: "ноябрь 2023 — декабрь 2026",
    role: "Креативный копирайтер",
    company: "Креативное агентство «БезНебес»",
    points: [
      "Сценарии рекламы, корпоративного кино и коротких видео для клиентов из России и Казахстана",
      "Нейминг брендов «РедРоу» и DÄMI",
      "Экспертные и SEO-статьи для блогов агентства, посты для соцсетей",
    ],
  },
  {
    period: "сентябрь 2024 — май 2025",
    role: "Копирайтер Tech Week Moscow",
    company: "ООО «Новые технологии»",
    points: [
      "Почти все посты в Telegram-канале конференции с октября 2024 по апрель 2025",
      "Экспертные колонки для внешних медиа и SEO-статьи для блога",
    ],
  },
  {
    period: "ноябрь 2020 — июнь 2023",
    role: "Редактор, ассистент режиссёра",
    company: "Телеканал БСТ (АО ТРК «Башкортостан»)",
    points: [
      "Документальный фильм о полярнике Валериане Альбанове",
      "Музыкальное шоу «Яңы Моң» и экстрим-тур «Яманташ»",
    ],
  },
];

export const education = [
  { period: "2027", org: "Московская школа кино", degree: "Сценарист сериалов" },
  { period: "2017 — 2020", org: "Башкирский государственный университет", degree: "Юрист" },
  { period: "2012 — 2016", org: "Уфимский колледж статистики, информатики и вычислительной техники", degree: "Юрист" },
];

export const courses = [
  { year: "2025", title: "«Научим редактировать» и «Научим писать»", org: "«Сделаем»" },
  { year: "2024", title: "«Стилистика русского языка», «Элементы стиля», «Редстандарты»", org: "Redaktoru.ru" },
  { year: "2023", title: "Transmedia Storytelling: Narrative Worlds, Emerging Technologies, and Global Audiences", org: "UNSW Sydney, Coursera" },
  { year: "2019", title: "«Сторителлинг»", org: "Киношкола Midpoint" },
];

export const awards = [
  { title: "Сертификат участника Open Call Bridge-N", image: "me-2" },
  { title: "Благодарность за помощь в организации Международного диктанта по башкирскому языку, 2023", image: "me-4" },
  { title: "Благодарственное письмо Музея полярников им. В. И. Альбанова, 2022", image: "me-3" },
  { title: "Благодарственное письмо за вклад в проведение VI Всемирной фольклориады", image: "me-1" },
];
