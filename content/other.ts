import { resumes } from "./profile";
import { doc, range, type Section } from "./types";

export const games: Section = {
  slug: "games",
  title: "Игры",
  summary: "Новеллы, настольная игра, тестовые",
  intro: "Я пишу истории с детства, а с 2019 года занимаюсь кинодраматургией. В играх проза и кино сходятся и дают автору ещё больше инструментов.",
  resume: resumes.narrative,
  groups: [
    {
      id: "games",
      title: "Проекты",
      layout: "feature",
      works: [
        {
          id: "svyataya-mariya",
          title: "«Святая Мария»",
          format: "Визуальная новелла · хоррор",
          role: "Сценарий, разработка, музыка",
          result: "Вышла на VK Play",
          text: [
            "1914 год. Шхуна «Святая Мария» уже год в ледовом плену. Штурман Алеев спорит с капитаном Бескровным: идти на юг пешком или ждать, пока течение вынесет корабль к земле. Всё меняется, когда Алеев узнаёт, что капитан — вампир, а молодой медик Жизневская им очарована.",
            "В основе игры мой рассказ, вдохновлённый историей экспедиции Брусилова. Музыку написал сам. Иллюстрации сгенерированы нейросетью, со сложными местами в коде помогал ChatGPT.",
          ],
          images: range("game", 4, 10),
          links: [
            { label: "Играть на VK Play", href: "https://vkplay.ru/play/game/svjataja-marija-49610/" },
            { label: "Скачать с Яндекс Диска", href: "https://disk.yandex.ru/d/xWOmV1gJOfWRWg" },
            { label: "Читать рассказ", href: "https://proza.ru/2026/01/02/2151" },
          ],
        },
        {
          id: "smertny-opyt-game",
          title: "«Смертный опыт»",
          format: "Текстовая новелла в Telegram · фантастика",
          role: "Сценарий и код",
          result: "8 концовок, сценарий и код за два дня",
          text: [
            "Игра по мотивам моего романа. Писатель Каин Исаков соглашается на сканирование мозга для нейросети и просыпается в будущем, где людей заменили андроиды. А что, если он откажется?",
            "Игрок может увести сюжет туда, куда не пошёл герой книги. Код писал с помощью Cursor.",
          ],
          images: ["game-2", "game-3", "game-0", "game-1"],
          fit: "contain",
          links: [
            { label: "Пройти новеллу", href: "https://t.me/smertny_opyt_bot" },
            { label: "Читать сценарий", href: "https://docs.google.com/spreadsheets/d/1c77B8rW68vvx2i7n5ytNp6b5zfA3a_C9EQLHEPO5JMM/edit?usp=sharing" },
            { label: "Статья о создании", href: "/blog/kak-sozdat-tekstovuyu-igru-v-telegram" },
            { label: "Читать роман", href: "https://www.litres.ru/73938021/" },
          ],
        },
        {
          id: "monopoly",
          title: "«Монополия» для риелторов",
          format: "Настольная игра · ЖК New Bridge",
          role: "Правила, поля, карточки",
          text: ["Застройщику уфимского ЖК New Bridge нужен был необычный формат для мероприятия. Мы взяли знакомую всем «Монополию»: я адаптировал смыслы, правила, поля и карточки под реалии Уфы, а дизайнер оформила игру. Риелторов было не оторвать от стола."],
          images: ["game-11"],
          links: [
            doc("12qQHCiNVJe29Fx9eE9OsBr6ek-k9M-W4IwswtKx0LgQ", "Описание игры"),
            { label: "Пост агентства", href: "https://t.me/bznbs/1311" },
          ],
        },
      ],
    },
    {
      id: "tests",
      title: "Тестовые задания",
      intro: "Объёмные задания на позиции нарративного дизайнера и сценариста.",
      layout: "docs",
      works: [
        { id: "exbo", title: "Нарративный дизайнер в EXBO", format: "Диалоги, синопсис квеста, редактура", text: [], links: [doc("1YnNOWjnrkM9MAnobEBdt39T7Q6X1V9hRianLYjDU8Ok", "Открыть")] },
        { id: "sinomi", title: "Нарративный дизайнер в Sinomi Games", format: "Логлайн, синопсис, персонажи и сцены", text: [], links: [doc("1bVeSZCAeq90jv0cz_3Zc4VoQceprNlBG-uIB1au39xU", "Открыть")] },
        { id: "squadmate", title: "ИИ-шоураннер в Squadmate.dev", format: "Сюжеты интерактивных историй", text: [], links: [doc("1ExIqFXSUhwgbZxu3xDoLtTk9HqPzILGS-k-zt8EzEsA", "Открыть")] },
        { id: "nd-test", title: "Narrative Designer, Scriptwriter", format: "Анализ нарратива, питч, разработка персонажей", text: [], links: [doc("1IXiwGZfGeCfIWv4iExlooaKz_2lcp17N7lBiawp3McI", "Открыть")] },
      ],
    },
  ],
};

export const naming: Section = {
  slug: "naming",
  title: "Нейминг",
  summary: "Названия брендов для России и Казахстана",
  intro: "Названия, которые выросли из анализа ниши и дошли до запуска.",
  resume: resumes.copy,
  groups: [
    {
      id: "naming",
      title: "Проекты",
      layout: "feature",
      works: [
        {
          id: "redrou",
          title: "«РедРоу»",
          format: "Сервис ремонта грузовиков · Краснодар",
          result: "Клиент выбрал мой вариант в финале",
          text: ["Неологизм соединяет «красный» Краснодар и дорогу (road). К нему привели анализ ниши, разбор брифа и пара итераций. Позже я написал и все тексты для сайта бренда."],
          images: ["site-0", "name-0"],
          links: [{ label: "Кейс на сайте агентства", href: "https://beznebes.ru/projects/redrou/" }],
        },
        {
          id: "dami",
          title: "DÄMI",
          format: "Производитель курта, кумыса и сыров · Казахстан",
          result: "10 вариантов названия на выбор",
          text: ["Изучил конкурентов, провёл небольшое лингвистическое исследование и погрузился в культуру. Из десяти вариантов выбрали «Дәмі» — «вкус» по-казахски."],
          images: ["name-1"],
          links: [{ label: "Кейс на сайте агентства", href: "https://tfc.kz/cases/branding-dami/" }],
        },
      ],
    },
  ],
};

const story = (id: string, n: number, title: string, format: string, text: string, href: string) => ({
  id, title, format, text: [text], images: [`prose-${n}`], links: [{ label: "Читать", href }],
});

export const prose: Section = {
  slug: "prose",
  title: "Проза",
  summary: "Роман, рассказы, комикс",
  intro: "Научная фантастика и хоррор: роман, рассказы для литературных конкурсов и графическая новелла.",
  groups: [
    {
      id: "novel",
      title: "Роман",
      layout: "feature",
      works: [
        {
          id: "smertny-opyt",
          title: "«Смертный опыт»",
          format: "Научно-фантастический роман · Литрес",
          text: [
            "Каин Исаков — писатель-фантаст, чья жизнь перевернулась ещё в детстве, когда он стал свидетелем падения метеорита. В 2030 году он соглашается на эксперимент по сканированию мозга для нейросети нового поколения и просыпается в далёком будущем, где человечество исчезло, а его место заняли андроиды, движимые коллективным ИИ-разумом.",
            "Идеальный мир оказывается иллюзией. У Каина появляется шанс изменить будущее, но для этого придётся совершить невозможное: своим творчеством взломать нейросеть в зачатке и переписать историю.",
          ],
          images: ["game-0"],
          fit: "contain",
          links: [
            { label: "Читать на Литрес", href: "https://www.litres.ru/73938021/" },
            { label: "Игра по роману", href: "https://t.me/smertny_opyt_bot" },
          ],
        },
      ],
    },
    {
      id: "stories",
      title: "Рассказы",
      intro: "Некоторые рассказы я сам озвучил и смонтировал.",
      links: [
        { label: "Яндекс Музыка", href: "https://music.yandex.ru/album/45463407" },
        { label: "Spotify", href: "https://open.spotify.com/show/5tDctx6EbrcNuTfRAXa4Pz" },
        { label: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/id6845135249" },
      ],
      layout: "posters",
      works: [
        story("kolonka", 5, "«Криминальная колонка 2040»", "Лонг-лист опен-колла «Черновик будущего» от Bridge-N", "Криминальная колонка о загадочной гибели цифровой звезды в 2040 году.", "https://author.today/work/560668"),
        story("atelye", 4, "«Ателье без времени работы»", "Конкурс «Новая фантастика 2026»", "Престарелый владелец ателье всю жизнь ждёт путешественника из будущего, чтобы исполнить фамильную миссию. Но стоит ли она того, если страдают самые близкие?", "https://dzen.ru/a/aayvq74x1lRn_s1F"),
        story("bogodyavol", 1, "«Богодьявол»", "Конкурс «Чёртова дюжина 2025»", "Однажды в самом обычном многоквартирном доме самого обычного города пропала подъездная дверь и стали исчезать люди.", "https://author.today/work/693916"),
        story("mariya-story", 7, "«Святая Мария»", "Конкурс «Самая страшная книга 2025»", "Шхуна второй год дрейфует во льдах. Но дрейф, болезни и голод — не самое страшное: после загадочной хвори капитан жаждет свежей крови.", "https://proza.ru/2026/01/02/2151"),
        story("kil-mynda", 3, "«Кил Мында»", "Конкурс «Тёмные начала» от Molwe", "Новый знакомый с блэк-метал-концерта рассказывает, как попал в тюрьму за преступление, которое совершила древняя башкирская сущность с кураем.", "https://molwe.ru/originals/20705"),
        story("matreshka", 6, "«Матрёшка»", "Конкурс «Самая страшная книга 2023»", "Герой застрял в череде бесконечных кошмаров и пробуждений, но загадочный путешественник по снам берётся помочь ему проснуться в нужном месте.", "https://litnet.com/ru/book/matreshka-b572099"),
        story("assemble", 2, "Assemble TheM All", "Опен-колл Phantasmal Gallery · на английском", "Liminal short story. How a single trip to the store can plunge you into a liminal family nightmare.", "https://medium.com/@homalexey/assemble-them-all-60ceb8191a29"),
        story("sofiya", 8, "«София»", "Рассказ", "Человек без лица присваивает чужие оболочки. Его мир меняется, когда он встречает слепую девушку Софию, которая видит людей так, как не дано зрячим.", "https://litnet.com/ru/book/sofiya-b640481"),
        story("transcendent", 9, "«Трансцендентный»", "Рассказ", "Медиум Василь ищет среди призраков друга детства, убитого маньяком. Их связь ведёт к инфернальной катастрофе, которую герою предстоит предотвратить.", "https://author.today/work/532615"),
      ],
    },
    {
      id: "comics",
      title: "Комикс",
      layout: "feature",
      works: [
        {
          id: "deti-urana",
          title: "«Дети Урана». Глава 1. Кошмары",
          format: "Фантастика, супергероика, триллер",
          text: [
            "Во время Великой Отечественной войны молодой советский солдат становится жертвой экспериментов лаборатории «Кронос» и против воли обретает радиоактивное сердце. Не желая больше воевать, он решает уничтожить лабораторию.",
            "Идея ждала с 2021 года. В 2025-м я собрал первую главу с иллюстрациями ChatGPT. Дальше хочу сделать остальные главы и найти художника.",
          ],
          images: range("prose", 10, 23),
          fit: "contain",
          links: [{ label: "Как создавался комикс", href: "/blog/kak-sozdat-graficheskiy-roman-s-pomoshchyu-chatgpt" }],
        },
      ],
    },
  ],
};

export const code: Section = {
  slug: "vibecoding",
  title: "Вайбкодинг",
  summary: "Приложение и Telegram-боты, собранные с ИИ",
  intro: "Когда-то я два года учился на программиста. Нейросети вернули мне интерес к разработке: теперь я сам собираю рабочие прототипы.",
  groups: [
    {
      id: "projects",
      title: "Проекты",
      layout: "feature",
      works: [
        {
          id: "pusher",
          title: "Pusher",
          format: "Приложение для Windows · в разработке",
          result: "Продуктом пользуемся я и друзья",
          text: ["Связывает iPhone с компьютером на Windows — собственная замена закрытому Intel Unison."],
          bullets: ["Показывает уведомления с iPhone", "Передаёт файлы в обе стороны по локальной сети", "Принимает звонки (пока нестабильно)", "Ведёт статистику уведомлений за день, неделю и месяц"],
          credit: { text: "Финальным дизайном занималась", name: "Рената Валеева", href: "https://t.me/renatailnurovna" },
          images: range("pusher", 0, 1),
          links: [{ label: "Код на GitHub", href: "https://github.com/homalexey/Pusher" }],
        },
        {
          id: "kinoglaz",
          title: "«Киноглаз народа»",
          format: "Telegram-бот",
          text: ["Собирает через API оценки фильма с популярных агрегаторов в одном сообщении и советует, что посмотреть."],
          images: ["code-4", "code-5", "code-3", "code-2"],
          fit: "contain",
          links: [
            { label: "Открыть бота", href: "https://t.me/kinoglaz_naroda_bot" },
            { label: "Код на GitHub", href: "https://github.com/homalexey/kinoglaz_naroda" },
          ],
        },
        {
          id: "chuvak",
          title: "«Чувак шарит»",
          format: "Telegram-бот · на паузе",
          text: ["Коротко и с характером объясняет любой термин. Ищет ответ в Википедии, Urban Dictionary, Викисловаре, на Грамоте.ру и в других словарях, а нейросеть стилизует его. В групповых чатах откликается на «Чувак, что такое…»."],
          images: range("code", 6, 9),
          fit: "contain",
          links: [{ label: "Код на GitHub", href: "https://github.com/homalexey/chuvak-tg-bot" }],
        },
        {
          id: "vkurse",
          title: "«В курсе»",
          format: "Telegram-бот · на паузе",
          text: ["Лекарство от думскроллинга: читает RSS выбранных источников и присылает дайджест из десяти последних новостей трижды в день или по запросу. Собран за несколько часов с ChatGPT и развёрнут на Render."],
          images: ["code-11", "code-10"],
          fit: "contain",
          links: [{ label: "Код на GitHub", href: "https://github.com/homalexey/vkurse_digest_bot" }],
        },
      ],
    },
  ],
};
