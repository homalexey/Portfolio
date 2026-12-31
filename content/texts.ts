import { resumes } from "./profile";
import { doc, range, type Section } from "./types";

const bn = "https://beznebes.ru/blog/";

export const texts: Section = {
  slug: "texts",
  title: "Тексты",
  summary: "Экспертные и SEO-статьи, посты, сайты",
  intro: "Коммерческие тексты для агентств, технологической конференции, страховой платформы и городского медиа.",
  resume: resumes.copy,
  groups: [
    {
      id: "expert",
      title: "Экспертные статьи",
      layout: "list",
      works: [
        {
          id: "beznebes-expert",
          title: "Блог агентства «БезНебес»",
          format: "Экспертные статьи",
          text: [
            "Задача звучала просто: написать текст на заданную тему. Я расширил её: подбирал SEO-ключи, выстраивал структуру и завёл Google Формы, чтобы брифовать коллег. В статьях хотел показать экспертизу агентства и вклад каждого специалиста.",
            "Для интервью с занятым директором собрал посты из его Telegram-канала и провёл черновое интервью с цифровой копией в ChatGPT. Итоговый текст утвердил сам директор.",
          ],
          articles: [
            { title: "Раздаём маркетинговые удочки: уроки международного креативного агентства", source: "beznebes.ru", note: "Интервью с директором агентства", href: bn + "razdaem-udochki-uroki-mezhdunarodnogo-kreativnogo-agentstva/" },
            { title: "Тишина! Камера! Нейронка! Как бизнесу выстрелить с нейрослопом?", source: "vc.ru", href: "https://vc.ru/media/3239113-neyroslop-dlya-biznesa-kak-sozdat-virusnoe-video-s-pomoshchyu-ii" },
            { title: "Как получить 1 миллион просмотров на скучном B2B-продукте?", source: "beznebes.ru", href: bn + "kak-poluchit-1-million-prosmotrov-na-b2b-produkte/" },
            { title: "Как показать в корпоративном фильме технически сложный продукт?", source: "beznebes.ru", href: bn + "kak-pokazat-v-korporativnom-filme-tekhnicheski-slozhnyy-produkt/" },
            { title: "SMM — это не про продажи. Зачем он нужен в 2026 году?", source: "beznebes.ru", href: bn + "smm-eto-ne-pro-prodazhi-zachem-on-nuzhen-v-2026/" },
            { title: "ИИ-блогеры: скандалы, интриги, ссылки в Онлифанс", source: "beznebes.ru", href: bn + "ii-blogery-skandaly-intrigi-ssylki-v-onlifans/" },
          ],
        },
        {
          id: "techweek-expert",
          title: "Колонки для Tech Week Moscow",
          format: "Гострайтинг",
          text: [
            "Помогал директору конференции превращать идеи в лонгриды для внешних медиа. Брал вводные от заказчика, сам исследовал тему, добавлял SEO и дважды редактировал текст.",
          ],
          articles: [
            { title: "Формирование комьюнити вокруг продукта, услуги или личного бренда", source: "Glove", href: "https://theglove.ru/marketing/tpost/formirovanie-komjuniti-vokrug-produkta-uslugi-ili-lichnogo-brenda" },
            { title: "Как искусственный интеллект меняет онлайн-образование", source: "Антитренинги", href: "https://antitreningi.ru/info/e-learning/kak-iskusstvennyj-intellekt-menyaet-onlajn-obrazovanie/" },
            { title: "Стартапы как драйверы будущего", source: "kachestvo.pro", href: "https://kachestvo.pro/innovatsii/startapy-kak-drayvery-budushchego/" },
          ],
        },
      ],
    },
    {
      id: "posts",
      title: "Посты",
      layout: "cards",
      works: [
        {
          id: "naruto",
          title: "Девять советов коллегам от фаната «Наруто»",
          format: "Карусель · «БезНебес»",
          result: "Больше всего лайков среди соседних публикаций аккаунта",
          text: ["Взял интервью у главного фаната «Наруто» в офисе и собрал девять советов коллегам — по числу хвостов Курамы. Каждый совет отсылает к сюжету, иллюстрации подобрал дизайнер."],
          images: ["post-2"],
          links: [{ label: "Открыть пост", href: "https://www.instagram.com/p/DGkpNpvivfk/" }],
        },
        {
          id: "valentine",
          title: "Валентина-валентинка",
          format: "Карусель · «БезНебес»",
          text: ["Менеджеру нужна была свежая идея ко Дню святого Валентина. Я предложил сделать героиней открыток нашу коллегу Валентину и сделал подписи."],
          images: ["post-3"],
          links: [{ label: "Открыть пост", href: "https://www.instagram.com/p/DGCzO8csGME/" }],
        },
        {
          id: "fawori",
          title: "Зачем нужны акценты в интерьере",
          format: "Карусель · Fawori",
          text: ["Полезная карусель по ТЗ менеджера. Изучил тему, написал текст для слайдов и описание поста."],
          images: ["post-4"],
          links: [{ label: "Открыть пост", href: "https://www.instagram.com/p/DZXTMvbFxCq/" }],
        },
      ],
    },
    {
      id: "telegram",
      title: "Telegram и подписи",
      layout: "list",
      works: [
        {
          id: "techweek-tg",
          title: "Telegram-канал Tech Week Moscow",
          format: "SMM · 2024–2025",
          result: "Почти все посты канала с октября 2024 по апрель 2025",
          text: ["Новости технологий, анонсы спикеров и обсуждения с аудиторией. Ниже три примера из последних публикаций."],
          posts: [
            { title: "Зумеры уже проиграли нейросетям!", href: "https://t.me/russiantechweek/1699", body: "Это если говорить о контенте. Сначала книги и шоу регулировались издательствами, телеканалами и радиостанциями. Затем пришли миллениалы с инди-проектами по всему интернету. После них — зумеры с вирусным потоком фото и видео и большей персонализацией.\n\nТеперь пришел ИИ.\n\nЭксперты говорят о том, что контент нового времени — свидетельство очередного сдвига парадигмы. В наше время каждый пользователь сидит в своем инфо-пузыре, и с нейросетями он может получить сторителлинг по душе в любой момент." },
            { title: "Как прокачать свой бизнес через нейросети?", href: "https://t.me/russiantechweek/1704", body: "Никогда не задумывались, «Как большие данные и искусственный интеллект помогают компаниям повысить эффективность бизнеса»? Мы вот задумались, и решили сделать целый доклад по теме на весенней конференции Tech Week 2025!\n\nМихаил Граденко — директор департамента технологий искусственного интеллекта в компании РУСАЛ — расскажет, как технологии улучшают бизнес-процессы…" },
            { title: "WhatsApp запускает новую систему защиты для групповых чатов", href: "https://t.me/russiantechweek/1705", body: "Мессенджер WhatsApp набирает обороты в конфиденциальности. Дело в групповых чатах. Новая функция — идеальное решение для сообществ, где малознакомые люди обсуждают чувствительные темы.\n\n«Расширенная защита конфиденциальности в чате» запрещает:\n— экспортировать чаты;\n— автоматически загружать медиафайлы на телефон;\n— использовать умные функции в сообщениях." },
          ],
        },
        {
          id: "film-carousels",
          title: "Карусели с подборками фильмов",
          format: "Личный проект",
          text: ["Пишу только о том, что смотрел сам. Сам сделал шаблон и тексты карточек, а оценки с Кинопоиска, IMDb и Letterboxd собираю через собственного Telegram-бота."],
          images: ["post-0", "post-1"],
        },
        {
          id: "captions",
          title: "Избранные подписи к постам",
          format: "SMM",
          text: ["Три примера описаний для публикаций в соцсетях."],
          images: range("post", 8, 10),
        },
      ],
    },
    {
      id: "sites",
      title: "Сайты",
      layout: "feature",
      works: [
        { id: "redrou-site", title: "«РедРоу»", format: "Нейминг и тексты для сайта", text: ["Сайт сервиса по ремонту грузовиков — побочного проекта краснодарской логистической компании. Придумал название и написал все тексты. Задача была продать услугу чётко и без воды."], images: range("site", 0, 4), links: [{ label: "Открыть сайт", href: "https://vm-logistic-group.ru/redrou/" }] },
        { id: "proremont", title: "«Про ремонт от А до Я»", format: "Тексты для сайта", text: ["Команда по ремонту квартир и загородных домов из Тюмени работает по всей стране и хотела премиальную визитку. Написал и скомпоновал все тексты, включая описания кейсов, на основе материалов клиента."], images: range("site", 5, 13), links: [{ label: "Открыть сайт", href: "https://proremontotadoya.ru/" }] },
        { id: "kaskad", title: "«Каскад Инвест»", format: "Тексты для сайта", text: ["Уфимский застройщик хотел обновить сайт и собрать все проекты в одном месте. Написал тексты сайта, описания домов и часть новостей."], images: range("site", 19, 25), links: [{ label: "Открыть сайт", href: "https://kaskadinvest.ru/" }] },
        { id: "parks", title: "«Парки Уфы»", format: "Тексты для сайта", text: ["Сайт организации, которая развивает бизнес на территории парков Уфы. Написал тексты сайта, в том числе новости."], images: range("site", 14, 18), links: [{ label: "Открыть сайт", href: "https://xn--80aqfsguh0d.xn--p1ai/" }] },
      ],
    },
    {
      id: "seo",
      title: "SEO-статьи",
      layout: "list",
      works: [
        {
          id: "future-seo",
          title: "Блог агентства Future",
          format: "Казахстанский филиал «БезНебес»",
          result: "Топ-3 в выдаче Google, по данным маркетолога",
          text: ["Сам разрабатывал структуру и искал источники. Черновик собирал с помощью ИИ и дорабатывал вручную, чтобы получился подробный разбор, который попадёт и в поиск, и в ИИ-ответы."],
          articles: [
            { title: "Как заказать таргет рекламу Инстаграм в Казахстане", source: "tfc.kz", href: "https://tfc.kz/blog/kak-zakazat-target-reklamu-instagram-v-kazahstane/" },
            { title: "Сколько стоит разработка логотипа и фирменного стиля", source: "tfc.kz", href: "https://tfc.kz/blog/skolko-stoit-razrabotka-logotipa-i-firmennogo-stilya/" },
            { title: "Заказать рекламный ролик в Казахстане: цены и видеоролики на заказ", source: "tfc.kz", href: "https://tfc.kz/blog/reklamnyy-rolik-tseny-i-stoimost-semki-videoroliki-na-zakaz/" },
          ],
        },
        {
          id: "beznebes-seo",
          title: "Блог агентства «БезНебес»",
          format: "SEO-статьи",
          result: "Первые страницы поиска и ИИ-саммари",
          text: ["Статьи об услугах агентства. Публикацией занимался маркетолог, поэтому в авторстве на сайте может стоять другое имя."],
          articles: [
            { title: "Комплексное SMM-ведение под ключ: выгода и стоимость", source: "beznebes.ru", href: bn + "kompleksnoe-smm-vedenie-sotsialnykh-setey-pochemu-vygodnee-zakazat-vedenie-sots-setey-pod-klyuch-i-s/" },
            { title: "Почему качественный SMM не стоит 10 000 ₽: разбор сметы и услуг", source: "beznebes.ru", href: bn + "pochemu-kachestvennoe-smm-prodvizhenie-brenda-ne-mozhet-stoit-10-000-rubley-razbor-sostava-uslug-i-r/" },
            { title: "Сколько стоят услуги SMM в Москве? Этапы и выбор агентства", source: "beznebes.ru", href: bn + "smm-i-vedenie-sotsialnykh-setey-tsena-etapy-i-vybor-agentstva-v-moskve/" },
          ],
        },
        {
          id: "techweek-seo",
          title: "Блог Tech Week Moscow",
          format: "SEO-статьи · 2024",
          text: ["Две статьи в неделю по подробным ТЗ менеджера. На этом проекте освоил ChatGPT для подготовки черновиков."],
          articles: [
            { title: "Адаптивное лидерство: как управлять командой в условиях неопределённости?", source: "techweek.moscow", href: "https://techweek.moscow/blog/tpost/tu1z59ovy1-adaptivnoe-liderstvo-kak-upravlyat-koman" },
            { title: "VR и AR в ритейле: как технологии меняют клиентский опыт и продажи", source: "techweek.moscow", href: "https://techweek.moscow/blog/tpost/fi6vb8kgh1-virtualnie-magazini-kak-vr-i-ar-sozdayut" },
            { title: "Единый QR-код: как объединение банков усилит конкуренцию с СБП", source: "techweek.moscow", href: "https://techweek.moscow/blog/tpost/ptavz91ey1-kak-edinii-qr-kod-povliyaet-na-konkurent" },
          ],
        },
        {
          id: "aiins",
          title: "Блог страховой платформы AIINS",
          format: "SEO-статьи · 2024",
          text: ["Статьи о B2B-страховании. Темы и ключевые слова задавал отдел маркетинга."],
          articles: [
            { title: "Страхование клиник: комплексные решения для оптимизации расходов", source: "aiins.ru", href: "https://aiins.ru/novosti/strakhovanie-klinik-kompleksnye-resheniya-dlya-optimizatsii-raskhodov/" },
            { title: "Как оптимизировать страховой портфель с помощью современных технологий", source: "aiins.ru", href: "https://aiins.ru/novosti/kak-optimizirovat-strakhovoy-portfel-s-pomoshchyu-sovremennykh-tekhnologiy/" },
            { title: "Страхование юридических лиц: SaaS-платформа для оптимизации B2B-страхования и оценки рисков", source: "aiins.ru", href: "https://aiins.ru/novosti/strakhovanie-yuridicheskikh-lits-saas-platforma-dlya-optimizatsii-b2b-strakhovaniya-i-otsenki-riskov/" },
          ],
        },
      ],
    },
    {
      id: "lifestyle",
      title: "Лайфстайл",
      layout: "list",
      works: [
        {
          id: "likes",
          title: "Городской портал Likes",
          format: "Лайфстайл · Уфа",
          text: ["Авторские материалы о городе, музыке и кино. Главное требование редакции — писать живо и интересно."],
          articles: [
            { title: "Найти своих и успокоиться: где тусят креативщики Уфы", source: "likes.ru", href: "https://likes.ru/ufa/naiti-svoikh-i-uspokoitsia-ghdie-tusiat-krieativshchiki-ufy/" },
            { title: "Как звучит Уфа", source: "likes.ru", href: "https://likes.ru/ufa/kak-zvuchit-ufa/" },
            { title: "Новые российские сериалы", source: "likes.ru", href: "https://likes.ru/ufa/novyie-rossiiskiie-sierialy/" },
            { title: "Новогодние фильмы", source: "likes.ru", href: "https://likes.ru/ufa/novoghodniie-filmy/" },
          ],
        },
      ],
    },
    {
      id: "tests",
      title: "Тестовые задания",
      layout: "docs",
      works: [{ id: "lenivin", title: "Тестовое задание для LENIVIN", format: "Посты для соцсетей", text: [], links: [doc("1hfAMQvUSBbhwpb12pme10J_Il-id92pCZR5bir-sIEI", "Открыть")] }],
    },
  ],
};
