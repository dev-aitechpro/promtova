# UX & UI: скиллы, инструменты и полезные ссылки

Отдельная подборка всего, что относится к UX/UI-работе, из двух проектных каталогов: «КАТАЛОГ_ПОЛЕЗНЫХ_ССЫЛОК.md» и «КАТАЛОГ_ПОЛЕЗНЫХ_СКИЛЛОВ.md» (редакция **5 декабря 2026 года**).

Внутри — **113 уникальных позиций**: 7 навыков дизайна интерфейсов, дизайн-референсы и системы дизайна, компоненты и анимации, инструменты прототипирования, проверки интерфейсов и смежные UX-исследования.

**Как читать:** у каждой позиции — ссылка, назначение и практическое примечание (лицензия, тариф, ограничения). Полные даты проверок и оговорки остались в исходных каталогах; тарифы и лицензии меняются, поэтому перед коммерческим использованием сверяйте их на официальной странице.

## Быстрый выбор

| Задача | Что открыть |
|---|---|
| Найти визуальное направление для сайта | [GetDesign](https://getdesign.md/), [Refero Styles](https://styles.refero.design/), [Unsection](https://www.unsection.com/), [Codrops Webzibition](https://tympanus.net/codrops/webzibition/) |
| Дать агенту готовую систему дизайна | [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md), [GetDesign](https://getdesign.md/), [Stitch](https://stitch.withgoogle.com/) |
| Провести аудит и доработку интерфейса агентом | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Apple Design](https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md), [Impeccable](https://github.com/pbakaus/impeccable), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [Unslop](https://github.com/heydamir/unslop) |
| Найти готовый элемент интерфейса или анимацию | [Skiper UI](https://skiper-ui.com/), [Cult UI](https://www.cult-ui.com/), [Bklit UI](https://bklit.com/), [Kokonut UI](https://kokonutui.com/), [Magic UI](https://magicui.design/), [React Bits](https://reactbits.dev/) |
| Подобрать иконки для дашборда, CRM, сайта | [Phosphor Icons](https://phosphoricons.com/) |
| Взять основу для админ-панели или дашборда | [TailAdmin Free](https://github.com/TailAdmin/free-nextjs-admin-dashboard), [Bklit UI](https://bklit.com/) |
| Сделать прототип или макет с ИИ | [Stitch](https://stitch.withgoogle.com/), [OpenDesign](https://github.com/nexu-io/open-design), [Open CoDesign](https://github.com/OpenCoworkAI/open-codesign), [Huashu Design](https://github.com/alchaincyf/huashu-design), [Onlook](https://github.com/onlook-dev/onlook), [Manus](https://manus.im/tools/ai-website-generator) |
| Собрать стеклянный интерфейс, glassmorphism | [Glassy Navbar V3 — code.xr](https://www.instagram.com/reel/DejnEUMzOdQ/) |
| Проверить адаптивность и мобильный вид | [Responsively App](https://github.com/responsively-org/responsively-app), [Playwright](https://github.com/microsoft/playwright), [mobile-mcp](https://github.com/mobile-next/mobile-mcp), [Eruda](https://github.com/liriliri/eruda) |
| Проверить готовность сайта к запуску и доступность | [Web Audit / launch-audit](https://github.com/haraldalder-vibemogger/web-audit), [QASkills](https://qaskills.sh/) |
| Записать демо интерфейса | [Recordly](https://recordly.dev/), [Screen Studio](https://screen.studio/) |
| Разобраться в UX-гипотезах, конверсии, структуре | [customer-research](https://github.com/coreyhaines31/marketingskills/tree/main/skills/customer-research), [cro](https://github.com/coreyhaines31/marketingskills/tree/main/skills/cro), [site-architecture](https://github.com/coreyhaines31/marketingskills/tree/main/skills/site-architecture), [PostHog](https://posthog.com/product-analytics), [Rybbit](https://github.com/rybbit-io/rybbit) |

## 1. Навыки для ИИ-агентов: дизайн интерфейсов

Семь карточек из каталога скиллов; все они присутствуют и в каталоге ссылок. Общее правило: подключать навык под конкретную задачу, читать не только `SKILL.md`, но и подключаемые скрипты, hooks и зависимости, проверять лицензию конкретной версии и оценивать результат по задаче, а не по числу звёзд.

- **UI UX Pro Max** — [репозиторий](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · *навык + локальный поиск* · база MIT, расширенные брендовые возможности — Premium.
  Направление дизайна, композиция, типографика, компоненты и рекомендации по стеку (локальный поиск по стилям, палитрам, UX-правилам, анимациям и 22 стекам). Дать задачу, стек и ограничения бренда, выбрать применимые рекомендации и проверить результат на реальном содержимом. В существующем продукте сохранять его дизайн-систему. Для поискового скрипта нужен Python 3 без сторонних зависимостей.

- **Apple Design — Emil Kowalski** — [SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md) · *навык* · MIT.
  Проверка поведения интерфейса, обратной связи, движения и типографики по принципам докладов Apple WWDC: мгновенный отклик на нажатие, непрерывное перетаскивание, прерываемые spring-анимации, `reduced motion`. Это сторонний навык автора, а не официальный продукт Apple. Попросить аудит конкретного экрана и применить обоснованные изменения, сохраняя дизайн-систему продукта.

- **Impeccable — Paul Bakaus** — [репозиторий](https://github.com/pbakaus/impeccable) · [сайт](https://impeccable.style/) · *навык, команды аудита и CLI* · Apache-2.0.
  Аудит и доработка визуальных недостатков; 61 детерминированное правило проверки типичных AI-паттернов. Выбрать проблемный экран, получить список изменений и проверить его после исправлений. Поставка включает CLI/движок и интеграции с hooks — перед установкой проверять состав и область изменений.

- **Taste Skill — Leon Lin** — [репозиторий](https://github.com/Leonxlnx/taste-skill) · [документация](https://www.tasteskill.dev/docs) · *навык* · MIT.
  Выразительная композиция и типографика, борьба с шаблонным видом страниц; есть варианты для Codex и доработки существующих проектов. Версия по умолчанию — v2 experimental, полный пакет не обязателен для каждой задачи. Передать содержимое, аудиторию и референсы; выразительность не должна ухудшать понятность и доступность.

- **Animate — Emil Kowalski** — [репозиторий](https://github.com/emilkowalski/skills/tree/main/skills/animate) · *навык* · MIT.
  Осмысленные анимации интерфейса: длительности, easing, прерываемое движение. Описать, какое состояние объясняет анимация, затем проверить касания, клавиатуру и `reduced motion`; учитывать производительность.

- **Unslop — Damir Sokolovsky** — [репозиторий](https://github.com/heydamir/unslop) · [чек-лист признаков шаблонного UI](https://github.com/heydamir/unslop/blob/main/skills/unslop/references/signs.md) · *навык и справочники* · CC BY 4.0.
  Находить признаки шаблонного ИИ-интерфейса и дорабатывать его под конкретный продукт. Чек-лист можно читать без установки; для сохранения страницы и ролика «до/после» нужны Playwright/Chromium и FFmpeg. Стилевые рекомендации адаптировать к бренду; практическая установка и запуск в каталоге не подтверждены.

- **Huashu Design** — [репозиторий](https://github.com/alchaincyf/huashu-design) · [английский README](https://github.com/alchaincyf/huashu-design/blob/master/README.en.md) · *навык* · MIT.
  Интерактивные HTML-прототипы, редактируемые PPTX, инфографика и анимация через ИИ-агента. Для Codex, Claude Code и других совместимых агентов; использует модель текущего агента.

## 2. Дизайн-референсы и системы дизайна

### Галереи и паттерны

- **Unsection** — [unsection.com](https://www.unsection.com/) · есть бесплатный доступ.
  Библиотека отдельных секций реальных сайтов вместо целых страниц: hero, фичи, цены, отзывы, FAQ, CTA, футеры, команда, блог, каталог. Фильтры по стилю, раскладке, элементам и отрасли. Free: до 30 секций в категории и до 30 результатов поиска; [Pro](https://www.unsection.com/pricing) — $5 в месяц, Lifetime — $99, в Pro входит MCP-поиск (beta).

- **Navbar Gallery** — [navbar.gallery](https://www.navbar.gallery/) · бесплатно.
  Галерея навигационных панелей реальных сайтов с разбором по типам: статичные, выпадающие, мега-меню, боковые, с поиском, с баннером-анонсом, полноэкранные, хлебные крошки. Референс не даёт прав на копирование чужого дизайна.

- **Footer** — [footer.design](https://www.footer.design/) · бесплатно.
  Галерея футеров от NOOON Studio с сортировкой по стилю: типографические, мелкий шрифт, иллюстративные, сеточные, плоские, анимированные, карточками, светлые, тёмные.

- **CTA.gallery** — [cta.gallery](https://www.cta.gallery/) · бесплатно.
  Галерея блоков призыва к действию с реальных сайтов, фильтры по отрасли и светлой/тёмной теме. Примеры не доказывают рост конверсии; у рекламируемых шаблонов могут быть свои лицензии.

- **404s** — [404s.design](https://www.404s.design/) · бесплатно.
  Галерея страниц ошибки 404: фильтры по стилю (3D, брутализм, глитч, минимализм, ретро, типографика) и взаимодействию (анимация, свой курсор, игра, hover, скролл). Анимацию и игры проверять на скорость и доступность.

- **Bento Grids** — [bentogrids.com](https://bentogrids.com/) · бесплатно.
  Галерея бенто-сеток из веб-дизайна, графического дизайна и анимации, фильтр по теме; у каждой карточки ссылка на первоисточник. В разделе [Templates](https://bentogrids.com/templates) есть бесплатные бенто-шаблоны. Бенто требует отдельной адаптации к телефону.

- **60fps** — [60fps.design](https://60fps.design/) · есть бесплатный доступ.
  Видеобиблиотека микровзаимодействий и UI-анимаций из реальных приложений, преимущественно iOS: более 2100 роликов из почти 500 приложений. Фильтры по эффекту (blur, spring, stagger, morph), жесту (swipe, long press, pull), элементу (bottom sheet, tabs, toast) и паттерну (onboarding, loading, empty state). [PRO](https://60fps.design/pro) — $15 в месяц или $150 в год, [MCP](https://60fps.design/mcp) — отдельный тариф; [фильтры по элементам](https://60fps.design/shots/filter).

- **MotionSites** — [motionsites.ai](https://motionsites.ai/) · платно.
  Библиотека промптов для ИИ-конструкторов вроде Lovable: анимированные hero-блоки, лендинги, 3D-сайты, видеофоны, а также MCP и шаблоны. Превью смотрятся бесплатно, копирование промптов — по [подписке](https://motionsites.ai/unlimited): $129 за три месяца, $279 в год или пакеты от $49.

### DESIGN.md и разборы дизайна

- **GetDesign** — [getdesign.md](https://getdesign.md/) · есть бесплатный доступ.
  Каталог разборов дизайна и файлов `DESIGN.md` для ИИ-агентов. Есть открытые примеры; отдельные материалы и [Catalog Pass](https://getdesign.md/design-md-pass) платные.

- **Awesome DESIGN.md** — [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) · открытый код (MIT).
  Открытая коллекция файлов `DESIGN.md` для ИИ-агентов. Количество материалов меняется; права на товарные знаки, изображения и шрифты брендов не переходят вместе с MIT-лицензией документов.

- **Refero Styles** — [styles.refero.design](https://styles.refero.design/) · есть бесплатный доступ.
  Публичные разборы дизайна сайтов и `DESIGN.md` для ИИ-агентов; экспериментальный раздел Refero. Основная библиотека скриншотов Refero имеет отдельные платные тарифы.

### Официальные руководства

- **Material Design 3** — [m3.material.io](https://m3.material.io/) · справочный материал.
  Официальная система дизайна Google: компоненты, правила компоновки, доступность и анимации.

- **Apple Human Interface Guidelines** — [developer.apple.com/design/human-interface-guidelines](https://developer.apple.com/design/human-interface-guidelines) · справочный материал.
  Официальные правила Apple по типографике, навигации, анимациям и доступности.

### Быстрые примеры дизайна (GetDesign)

Просмотр страниц открыт; полный файл и дополнительные материалы могут быть платными.

- **Apple** — [getdesign.md/apple](https://getdesign.md/apple/design-md) — премиальный минимализм и крупная продуктовая фотография.
- **Linear** — [getdesign.md/linear.app](https://getdesign.md/linear.app/design-md) — точный минималистичный интерфейс для цифрового сервиса.
- **Stripe** — [getdesign.md/stripe](https://getdesign.md/stripe/design-md) — финансовый сервис, лёгкая типографика и градиенты.
- **Slack** — [getdesign.md/slack](https://getdesign.md/slack/design-md) — дружелюбный интерфейс сервиса для бизнеса.
- **Vercel** — [getdesign.md/vercel](https://getdesign.md/vercel/design-md) — строгая чёрно-белая эстетика для разработчиков.
- **Runway** — [getdesign.md/runwayml](https://getdesign.md/runwayml/design-md) — кинематографичный сайт творческого ИИ-продукта.
- **Shopify** — [getdesign.md/shopify](https://getdesign.md/shopify/design-md) — современный дизайн интернет-магазина.
- **Nike** — [getdesign.md/nike](https://getdesign.md/nike/design-md) — крупная типографика и полноэкранные изображения.
- **Ferrari** — [getdesign.md/ferrari](https://getdesign.md/ferrari/design-md) — контрастная премиальная подача.
- **Nintendo 2001** — [getdesign.md/nintendo-2001](https://getdesign.md/nintendo-2001/design-md) — ретро-интерфейс начала двухтысячных.

### Референсы мобильных приложений и меню

- **Mobbin** — [mobbin.com](https://mobbin.com/) · есть бесплатный доступ.
  Библиотека реальных экранов приложений, последовательностей действий, UI-элементов и анимаций. Полезна для мобильных меню, нижней навигации, вкладок, профиля и настроек. Бесплатный доступ ограничен; поиск, полные сценарии и анимации — в [платных планах](https://mobbin.com/pricing). Поисковые фразы: «мобильные интерфейсы», «референсы приложений», navigation, tab bar, bottom sheet, drawer.

- **ScreensDesign** — [screensdesign.com](https://screensdesign.com/) · условия требуют уточнения.
  Библиотека скриншотов, записей экранов и сценариев мобильных приложений: от первого запуска до действий после покупки. Подходит для изучения меню, настроек, онбординга, подписок и переходов между экранами; есть Animation Explorer. Публичная витрина доступна без входа, премиум-функции платные; [условия](https://screensdesign.com/terms/).

## 3. Прототипирование и генерация интерфейсов

- **Stitch (Google)** — [stitch.withgoogle.com](https://stitch.withgoogle.com/) · есть бесплатный доступ.
  Превращает описание, изображение или набросок в интерфейс, рабочий прототип и код; умеет работать с `DESIGN.md`. Экспериментальный сервис: бесплатный доступ ограничен квотами и доступностью аккаунта.

- **OpenDesign** — [nexu-io/open-design](https://github.com/nexu-io/open-design) · открытый код (Apache 2.0).
  Открытая альтернатива Claude Design: прототипы сайтов и приложений, презентации и анимация. Есть [релизы для Windows и macOS](https://github.com/nexu-io/open-design/releases) и [MCP для Codex и других агентов](https://github.com/nexu-io/open-design#-install-into-your-coding-agent-no-ui). Расход зависит от лимитов подключённого агента или тарифа выбранного API.

- **Open CoDesign** — [OpenCoworkAI/open-codesign](https://github.com/OpenCoworkAI/open-codesign) · открытый код (MIT).
  Настольная альтернатива Claude Design для прототипов и презентаций с экспортом в HTML, PDF и PPTX. Работает со своим ключом DeepSeek и других провайдеров или с локальным Ollama. Есть [релизы для Windows](https://github.com/OpenCoworkAI/open-codesign/releases).

- **Onlook** — [onlook-dev/onlook](https://github.com/onlook-dev/onlook) · [сайт](https://www.onlook.com/) · открытый код (Apache-2.0).
  Визуальный редактор исходников Next.js + Tailwind с интерфейсом в духе Figma: перемещение элементов, стили и отступы сохраняются в код. Нужны исходники проекта; локальная установка требует настройки backend и внешних сервисов, AI/API могут оплачиваться. [Локальная настройка](https://docs.onlook.com/developers/running-locally), [самостоятельное размещение](https://docs.onlook.com/self-hosting); прежняя [Desktop-версия](https://github.com/onlook-dev/desktop) вынесена отдельно.

- **Manus — генератор сайтов** — [manus.im/tools/ai-website-generator](https://manus.im/tools/ai-website-generator) · есть бесплатный доступ.
  Облачный AI-агент для создания сайтов и веб-приложений по описанию; кандидат для прототипов. Ограниченные бесплатные кредиты и платные планы, а не безлимитный бесплатный сервис; [условия](https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus). Профессиональный результат без проверки не гарантирован.

- **Arrow 2 — QuiverAI** — [quiver.ai/models](https://quiver.ai/models/) · платно.
  Облачная модель для генерации, редактирования, векторизации и микроанимации настоящего редактируемого SVG; до 14 референсов. `arrow-2` — для большинства задач, `arrow-2-telos` — для сложной геометрии, плотных иллюстраций и технических схем. Публичных весов нет: [API](https://docs.quiver.ai/developers/models/text-to-svg), [удалённый MCP](https://docs.quiver.ai/app/mcp) и Partner Node в ComfyUI. API — $4/$20 за млн входных/выходных токенов (Telos — $6/$30); [тариф приложения](https://quiver.ai/pricing) от $8 в месяц, бесплатный режим — только личное некоммерческое использование.

- **Huashu Design** — [репозиторий](https://github.com/alchaincyf/huashu-design) — HTML-прототипы, PPTX, инфографика и анимация; подробнее в разделе 1.

## 4. Компоненты, стили и анимации

Лицензии у библиотек различаются: открытый код компонента не всегда разрешает перепродажу или распространение набора, а у Pro-частей свои условия.

### Компоненты и UI-киты

- **Skiper UI** — [skiper-ui.com](https://skiper-ui.com/) · есть бесплатный доступ.
  Анимированные компоненты и эффекты для `shadcn/ui`. Есть бесплатные компоненты и платные наборы Pro; [тарифы](https://skiper-ui.com/pricing) и лицензия выбранного компонента определяют условия использования.

- **Cult UI** — [cult-ui.com](https://www.cult-ui.com/) · есть бесплатный доступ.
  Открытые нишевые анимированные компоненты для `shadcn/ui`, добавляются исходным кодом через registry; отдельные блоки и шаблоны Cult Pro платные.

- **Watermelon UI** — [ui.watermelon.sh](https://ui.watermelon.sh/) · бесплатно.
  Открытые компоненты, карточки, списки и блоки интерфейса с примерами исходного кода. Заявлено бесплатное использование для сообщества; зависимости и лицензии конкретных компонентов проверяйте отдельно.

- **Ali Imam** — [aliimam.in](https://aliimam.in/) · бесплатно.
  Паттерны, градиенты и компоненты интерфейса с просмотром и копированием кода. Старый адрес `aliimam.vercel.app` возвращает 404; актуальная библиотека — на сайте автора.

- **Bklit UI** — [bklit.com](https://bklit.com/) · [репозиторий](https://github.com/bklit/bklit-ui) · есть бесплатный доступ.
  Интерактивные и анимированные графики для React через shadcn registry; полезны для дашбордов. Компоненты под MIT, код редактора Bklit Studio — отдельная проприетарная лицензия.

- **Kokonut UI** — [kokonutui.com](https://kokonutui.com/) · [репозиторий](https://github.com/kokonut-labs/kokonutui) · есть бесплатный доступ.
  Более 100 открытых компонентов для React, Tailwind CSS и Motion: кнопки, карточки, поля и эффекты. Базовая библиотека MIT, отдельный Kokonut UI Pro платный. Это готовый код под конкретный стек, а не универсальные переходы для любой нейросети.

- **React Bits** — [reactbits.dev](https://reactbits.dev/) · есть бесплатный доступ.
  Анимированные React-компоненты, текст и фоны: [Radar](https://reactbits.dev/c/backgrounds/radar), [Particles](https://reactbits.dev/c/backgrounds/particles), Ripple Grid, Scanner, Dot Field. В [Tools](https://reactbits.dev/tools) — Background Studio с экспортом фона в видео/изображение/код и Texture Lab. [Лицензия](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) — MIT + Commons Clause: коммерческие проекты разрешены, продажа и распространение самих компонентов запрещены. [Pro](https://pro.reactbits.dev/about) платный; WebGL/Canvas требуют проверки нагрузки и `prefers-reduced-motion`.

- **Magic UI** — [magicui.design](https://magicui.design/) · есть бесплатный доступ.
  Компоненты и фоны для React, Tailwind CSS и shadcn/ui с копированием кода; для спокойного движущегося фона — [Particles](https://magicui.design/docs/components/particles), для радароподобных окружностей — [Ripple](https://magicui.design/docs/components/ripple). Основная библиотека MIT; шаблоны и часть расширенных блоков — Pro.

- **Aceternity UI** — [ui.aceternity.com](https://ui.aceternity.com/) · есть бесплатный доступ.
  Анимированные компоненты для React/Next.js, Tailwind CSS и Motion: фоны, карточки, hero-блоки. Бесплатный [Sparkles](https://ui.aceternity.com/components/sparkles) настраивает цвет, размер, скорость и плотность частиц; также Background Ripple, Beams, Glowing Stars, Shooting Stars. [Премиум-блоки](https://ui.aceternity.com/pricing) — $169 в год или $199 единоразово; [лицензия Pro](https://ui.aceternity.com/licence) разрешает клиентские проекты, но запрещает перепродажу компонентов, тем и шаблонов.

- **Atheros AI Builder — Bento Grid** — [builder.atheros.ai/components/bento-grid](https://builder.atheros.ai/components/bento-grid) · есть бесплатный доступ.
  Готовая адаптивная сетка из девяти карточек для HTML/CSS/JS и React, с перестроением на 480/768/1024 px и настройкой через дизайн-токены.

- **termcn** — [termcn.dev](https://www.termcn.dev/) · открытый код.
  Открытые компоненты терминального интерфейса для React на Ink и OpenTUI через shadcn registry. Подходит для CLI-приложений, а не для обычной веб-вёрстки.

- **Transitions** — [transitions.dev](https://transitions.dev/) · бесплатно.
  Публичная библиотека примеров переходов интерфейса для ИИ-агентов. Просмотр открыт; условия копирования конкретного кода проверять на странице примера.

- **morphicons** — [morphicons.com](https://www.morphicons.com/) · [репозиторий](https://github.com/guillermolg00/morphicons) · MIT.
  Плавное превращение одной контурной SVG-иконки в другую с пружинной анимацией: Lucide, Tabler, Heroicons Outline, свои SVG-пути, React, Vue, Svelte, React Native, Astro, обычный JS. Ядро ~6,5 КБ gzip без runtime-зависимостей; это JS-анимация атрибута `d`, а не чистый CSS. Явно включайте уважение `prefers-reduced-motion` — по умолчанию анимация проигрывается всегда.

- **Glassy Navbar V3 — code.xr** — [Instagram Reel](https://www.instagram.com/reel/DejnEUMzOdQ/) · условия требуют уточнения.
  Видеореференс стеклянного интерфейса: прозрачная навигация на React + CSS с плавными переходами и hover-эффектами. Использовать как образец оформления и поведения для собственной реализации под стек проекта. Исходники автор предлагает запросить комментарием «Code»; цена и лицензия не указаны.

- **Pure CSS Radar — CodePen** — [codepen.io/internetchris/pen/BamEma](https://codepen.io/internetchris/pen/BamEma) · публичный референс.
  Минимальный радар без JavaScript и WebGL: два HTML-элемента, CSS-градиенты и вращение луча через `transform`. Подходит как лёгкая основа для мобильного интерфейса; условия коммерческого копирования не указаны — используйте как референс и перепишите стили под проект.

- **CSS Particle Float — PureCSS.com** — [purecss.com/examples/particle-float](https://purecss.com/examples/particle-float/) · публичный референс.
  Фоновые частицы без JavaScript, анимирующие только `transform` и `opacity` (без перерасчёта компоновки на каждом кадре). Для телефонов сохраняйте низкую плотность элементов и добавляйте `prefers-reduced-motion`.

### Анимация, скролл и 3D

- **Motion** — [motion.dev](https://motion.dev/) · есть бесплатный доступ.
  MIT-библиотека анимаций для JavaScript, React и Vue (ранее Framer Motion): переходы, жесты, пружины, прокрутка и изменение компоновки. Основная библиотека бесплатна; Motion+ платный.

- **Anime.js** — [animejs.com](https://animejs.com/) · [репозиторий](https://github.com/juliangarnier/anime) · открытый код (MIT).
  Бесплатный движок JavaScript-анимаций: CSS, SVG, таймлайны, прокрутка и движение по траектории. Подходит для эффектов на лендингах.

- **GSAP** — [gsap.com](https://gsap.com/) · бесплатно.
  Профессиональная JavaScript-библиотека для таймлайнов, scroll-анимаций, SVG, Canvas и любых изменяемых свойств. Коммерческие сайты разрешены без оплаты, но стандартная лицензия ограничивает визуальные no-code конструкторы, конкурирующие с Webflow.

- **Spline** — [spline.design](https://spline.design/) · есть бесплатный доступ.
  Браузерный редактор совместных интерактивных 2D- и 3D-сцен с анимацией и экспортом на web, iOS и Android. Бесплатный тариф ограничивает число файлов и добавляет водяной знак к web-экспорту; расширенные экспорты платные.

- **ShaderGradient** — [shadergradient.co](https://shadergradient.co/) · открытый код.
  Визуальный редактор и MIT-библиотека для настраиваемых движущихся 3D-градиентов в React, Framer и Figma. React-версия зависит от Three.js и React Three Fiber; проверяйте совместимость версий и нагрузку WebGL.

- **Lenis** — [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) · MIT.
  Плавная прокрутка и синхронизация скролла с анимациями. Подключается через npm или готовый модуль для браузера.

### Интерактивные сайты и эффекты

- **Codrops Seam Transitions** — [codrops/SeamTransitions](https://github.com/codrops/SeamTransitions) · MIT.
  Исходники переходов между hero и следующим блоком на GSAP, WebGL и Canvas; для атмосферной дымки — вариант Mist. У GSAP отдельная лицензия.

- **Codrops Webzibition** — [tympanus.net/codrops/webzibition](https://tympanus.net/codrops/webzibition/) · галерея референсов.
  Готовые сайты для подбора композиции, навигации, скролл-сценария и подачи кейсов.

- **Codrops Creative Hub** — [tympanus.net/codrops/hub](https://tympanus.net/codrops/hub/) · демо и туториалы.
  Поиск эффектов по тегам GSAP, WebGL, Three.js, hover, scroll и page transition. Лицензию конкретного демо проверять перед переносом кода.

- **DGFX — Kinetic Images** — [DGFX/codrops-kinetic-images](https://github.com/DGFX/codrops-kinetic-images) · [демо](https://codrops-kinetic-images.vercel.app/) · условия требуют уточнения.
  Исходники трёх демо Tower, Paper и Spiral на Next.js и React Three Fiber — анимированные коллажи на 3D-геометрии. Лицензия репозитория не обнаружена. [Туториал автора на Codrops](https://tympanus.net/codrops/2025/07/09/how-to-create-kinetic-image-animations-with-react-three-fiber/).

- **Dominik Fojcik — Bio** — [bio.fojcikdominik.com](https://bio.fojcikdominik.com/) · визуальный референс.
  Компактное портфолио с фоном на WebGL2, имитирующим движение жидкости. Идея для первого экрана или страницы автора.

- **Dominik Fojcik — BORING** — [immersive-website.fojcikdominik.com](https://immersive-website.fojcikdominik.com/) · интерактивный референс.
  Эффект «окна в сцену» с трекингом головы на десктопе и реакцией на наклон телефона. Подходит для интерактивной витрины или промо.

- **Orchestrated** — [orchestrated.nl](https://orchestrated.nl/) · иммерсивный референс.
  Скролл ведёт через тёмный ландшафт со светящимися частицами к видео-кейсам. Публичная сборка на Next.js, WebGL2 и Lenis; идея для брендового hero, перехода в кейсы или промо.

## 5. Иконки и графика

- **Phosphor Icons** — [phosphoricons.com](https://phosphoricons.com/) · открытый код (MIT).
  Единая библиотека иконок для меню, кнопок, таблиц, статусов, дашбордов, CRM/ERP, сайтов и роликов. Шесть начертаний: thin, light, regular, bold, fill, duotone. Есть [SVG-исходники](https://github.com/phosphor-icons/core), [React](https://github.com/phosphor-icons/react), [Vue](https://github.com/phosphor-icons/vue), [обычный веб](https://github.com/phosphor-icons/web) и [Figma](https://github.com/phosphor-icons/figma). MIT разрешает коммерческое использование с сохранением текста лицензии и copyright; для нового React-проекта — `@phosphor-icons/react`, а не старый `phosphor-react`. [Лицензия](https://github.com/phosphor-icons/core/blob/main/LICENSE).

- **LottieFiles — бесплатные анимации** — [lottiefiles.com/free-animations](https://lottiefiles.com/free-animations) · есть бесплатный доступ.
  Стрелки, галочки, загрузчики, конфетти и другая графика для роликов, сайтов и приложений; Lottie JSON/dotLottie и инструменты экспорта. Публичные Free-анимации под [Lottie Simple License](https://lottiefiles.com/page/license) допускают коммерческое использование без обязательной атрибуции. [Лимит Free](https://help.lottiefiles.com/hc/en-us/articles/16240626895385-File-Upload-and-Download-Limits-on-Free-Workspace) — до пяти скачиваний публичных анимаций на workspace; Premium и расширенные функции платные. Проверяйте лицензию конкретного файла и сценарий использования сервиса.

## 6. Шаблоны и админ-панели

- **TailAdmin Free — Next.js Admin Dashboard** — [TailAdmin/free-nextjs-admin-dashboard](https://github.com/TailAdmin/free-nextjs-admin-dashboard) · условия требуют уточнения.
  Бесплатный UI-референс и стартовый шаблон админ-панели на Next.js 16, React 19, TypeScript и Tailwind CSS 4: один дашборд, более 30 dashboard-компонентов, таблицы, графики, формы и тёмная тема. В другой стек компоненты автоматически не подключаются — оформление и паттерны адаптируются вручную. README и [LICENSE](https://github.com/TailAdmin/free-nextjs-admin-dashboard/blob/main/LICENSE) называют Free-версию MIT, но общая [страница лицензии издателя](https://tailadmin.com/docs/others/license) говорит о коммерческой лицензии для всех версий: перед распространением или коммерческим переносом кода условия следует уточнить.

## 7. UX-исследования, CRO, структура сайта и аналитика

Смежные навыки и сервисы: помогают до и после дизайна — понять пользователя, убрать препятствия конверсии, выстроить структуру и измерить результат.

- **customer-research** — [marketingskills/skills/customer-research](https://github.com/coreyhaines31/marketingskills/tree/main/skills/customer-research) · навык.
  Подготовка и анализ исследования клиентов. Дать реальные интервью, наблюдения или задачу исследования; разделять цитаты, выводы и гипотезы. Синтетические персонажи не заменяют реальные интервью и поведенческие данные.

- **cro** — [marketingskills/skills/cro](https://github.com/coreyhaines31/marketingskills/tree/main/skills/cro) · навык.
  Поиск препятствий конверсии на страницах и в формах. Разобрать целевой сценарий и данные, затем сформулировать проверяемую гипотезу улучшения. Рост конверсии подтверждается измерением, а не убедительным описанием изменения.

- **site-architecture** — [marketingskills/skills/site-architecture](https://github.com/coreyhaines31/marketingskills/tree/main/skills/site-architecture) · навык.
  Структура страниц, навигации и внутренних ссылок. Передать карту сайта, типы страниц и пользовательские задачи; проверить предложенную иерархию. Изменения URL требуют отдельного плана миграции и проверки перенаправлений.

- **copywriting** — [marketingskills/skills/copywriting](https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting) · навык.
  Тексты страниц и офферов (UX-тексты, микрокопирайтинг). Дать факты о продукте, аудиторию, возражения и целевое действие; проверить все обещания. Не выдумывать отзывы, показатели, гарантии и преимущества.

- **analytics и attribution** — [набор marketingskills](https://github.com/coreyhaines31/marketingskills) · два навыка в наборе.
  Измерение результатов маркетинга и анализ вклада каналов. Передать схему событий, цели и выгрузки; проверить качество данных до интерпретации. Отсутствующие данные нельзя заменять выдуманными метриками; атрибуция не доказывает причинность.

- **Marketing Skills** — [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) · набор навыков · MIT.
  Тексты, SEO, конверсия, исследования аудитории и измерение маркетинга. Начать с контекста продукта и выбрать конкретный навык под задачу; выводы строить на данных, а не на сгенерированных предположениях об аудитории.

- **PostHog** — [posthog.com/product-analytics](https://posthog.com/product-analytics) · есть бесплатный доступ.
  Аналитика событий, воронок и удержания, записи сессий, feature flags и эксперименты; поддерживает запросы из Codex через MCP. [Постоянный бесплатный тариф](https://posthog.com/pricing) без карты: один проект, 1 млн событий, 5 000 записей сессий и 1 млн запросов feature flags в месяц. При достижении квоты сбор сверх лимита прекращается; расширение оплачивается по использованию.

- **Rybbit** — [rybbit-io/rybbit](https://github.com/rybbit-io/rybbit) · открытый код (AGPL-3.0).
  Открытая веб- и продуктовая аналитика без cookies: UTM, события, цели, воронки и записи сессий. Self-hosted версия требует собственного сервера и обслуживания; [установка](https://rybbit.com/docs/self-hosting), [различия с облаком](https://rybbit.com/docs/self-host-vs-cloud).

## 8. Проверка и тестирование интерфейсов

Практический набор: сначала составляют список ролей, экранов и ожидаемых действий, затем проходят сценарии и фиксируют статус «пройдено», «дефект», «заблокировано» или «не проверено». Эмуляция, реальное устройство, проверка компонентов и проверка бизнес-логики дают разные доказательства; изменения данных проверяют на изолированном стенде с фиктивными записями.

### Браузер и веб

- **Playwright** — [microsoft/playwright](https://github.com/microsoft/playwright) · открытый код (Apache-2.0).
  Браузерная автоматизация и повторяемые тесты в Chromium, Firefox и WebKit. [Мобильная эмуляция](https://playwright.dev/docs/emulation) задаёт параметры устройства, но [WebKit Playwright не равен установленному Safari](https://playwright.dev/docs/browsers): проверять фактические размеры и viewport. Когда агенту нужны снимки состояния, действия и доказательства дефектов — [CLI с навыками](https://github.com/microsoft/playwright-cli) и [MCP](https://github.com/microsoft/playwright-mcp).

- **Playwright CLI + навык** — [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) · [SKILL.md](https://github.com/microsoft/playwright-cli/blob/main/skills/playwright-cli/SKILL.md) · навык и CLI.
  Действия агента в браузере, снимки состояния и воспроизведение дефектов. Дать сценарий и ожидаемый результат, пройти интерфейс на тестовых данных, сохранить доказательства и повторить после исправления. Нужны установленный CLI и браузеры; снимок экрана не доказывает правильность записи в базе или прав доступа.

- **Playwright MCP** — [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) · открытый код.
  Доступ агента к браузеру через MCP для интерактивного разбора страницы. MCP не заменяет тестовый набор; разрешения, браузерный профиль и доступ к данным настраиваются отдельно.

- **Puppeteer** — [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) · открытый код (Apache-2.0).
  Программное управление Chrome и Firefox, снимки страниц, автоматизация браузера и покадровый рендер HTML/CSS-графики. Для сложного набора E2E-тестов нужно отдельно организовать проверки и отчёты.

### Мобильные устройства и диагностика

- **Mobile Next mobile-mcp** — [mobile-next/mobile-mcp](https://github.com/mobile-next/mobile-mcp) · [навык автоматизации](https://github.com/mobile-next/mobile-mcp/blob/main/skills/mobile-automation/SKILL.md) · открытый код (Apache-2.0).
  MCP для нажатий, ввода, прокрутки и скриншотов на Android/iOS, включая открытие сайта в браузере устройства. Для [Android на Windows](https://github.com/mobile-next/mobile-mcp/wiki/Getting-Started-with-Android-Physical-Device) нужны ADB и USB debugging; [инструкция iPhone](https://github.com/mobile-next/mobile-mcp/wiki/Getting-Started-with-iOS-Real-Device) описывает Mac/Xcode и WebDriverAgent. Прямое подключение iPhone к Windows требует отдельной проверки; облачные устройства имеют отдельные условия.

- **Docker Android** — [budtmo/docker-android](https://github.com/budtmo/docker-android) · открытый код.
  Среда Android в Docker для автоматизации и воспроизводимых проверок. Требования к виртуализации и варианты лицензии уточнять по версии; контейнер не является физическим телефоном.

- **Eruda** — [liriliri/eruda](https://github.com/liriliri/eruda) · MIT.
  Отладочная консоль внутри мобильной веб-страницы: ошибки, сеть и состояние страницы на телефоне. Подключать к тестовой сборке; не оставлять диагностический доступ в публичной рабочей сборке — журналы могут содержать данные приложения.

- **vConsole** — [Tencent/vConsole](https://github.com/Tencent/vConsole) · открытый код.
  Компактная консоль диагностики мобильных веб-приложений. Это диагностика, а не автоматический тест; не раскрывать диагностические журналы посетителям приложения.

### Адаптивность и компоненты

- **Responsively App** — [responsively-org/responsively-app](https://github.com/responsively-org/responsively-app) · открытый код (AGPL-3.0).
  Приложение для Windows/macOS/Linux с несколькими размерами предпросмотра, зеркальными действиями и встроенным MCP для агента. Удобно проверять адаптивную компоновку; превью не заменяет Safari/Chrome на настоящем телефоне, а зеркальные нажатия могут повторно отправить форму.

- **Storybook** — [storybookjs/storybook](https://github.com/storybookjs/storybook) · MIT.
  Разработка и документирование компонентов в изоляции: обычный, пустой, ошибка, загрузка, длинное содержимое. Полезен, когда один компонент используется на многих экранах; проверка компонентов не подтверждает правильность сквозного сценария.

- **Jest** — [jestjs/jest](https://github.com/jestjs/jest) · MIT.
  Автоматические проверки JavaScript-кода: расчёты, преобразования, поведение модулей. Unit-тесты не заменяют реальный браузер, интеграции и проверку прав доступа.

### Аудит и QA-навыки

- **Web Audit / launch-audit** — [haraldalder-vibemogger/web-audit](https://github.com/haraldalder-vibemogger/web-audit) · [чек-лист](https://github.com/haraldalder-vibemogger/web-audit/blob/main/reference/checklist.md) · навык и скрипты · MIT.
  Аудит исходников перед запуском: SEO, безопасность, cookies, доступность и правовые справочники ЕС/США/РФ. Чек-лист содержит 66 базовых пунктов, включая ручные и юридические проверки; нужен Python 3.9+, работа ИИ оплачивается отдельно. Проверить исходники и адрес тестового сайта, затем вручную пройти пункты, не покрытые автоматикой; чек-лист не равен набору полностью автоматических тестов.

- **QASkills** — [qaskills.sh](https://qaskills.sh/) · [проект и CLI](https://github.com/PramodDutta/qaskills) · каталог навыков QA · MIT.
  Поиск навыков для E2E, API, unit, accessibility, performance и CI/CD. Найти узкий навык по стеку, открыть исходник и проверить требования и разрешения. Внутренний балл оценивает полноту текста и метаданные, а не реальную безопасность или качество тестов; CLI собирает отключаемую анонимную телеметрию.

## 9. Мобильные интерфейсы и вёрстка

Полезны при разработке мобильных продуктов; для аудита уже существующей браузерной системы не обязательны.

- **Flutter** — [flutter/flutter](https://github.com/flutter/flutter) · BSD-3-Clause.
  Приложения с общей кодовой базой и собственным UI framework. Для новой мобильной или кроссплатформенной разработки; не требуется для проверки существующей браузерной ERP.

- **React Native** — [react/react-native](https://github.com/react/react-native) · MIT.
  Нативные приложения с подходами React. Веб-компоненты нельзя переносить без адаптации; тестирование сайта — отдельная задача.

- **Expo** — [expo/expo](https://github.com/expo/expo) · MIT.
  Инструменты и framework для приложений на React Native. Код MIT; облачные сборки и другие сервисы имеют собственные тарифы.

- **Ionic Framework** — [ionic-team/ionic-framework](https://github.com/ionic-team/ionic-framework) · MIT.
  UI-компоненты для мобильных и веб-приложений на веб-технологиях. Доступ к нативным функциям настраивается отдельно; установка библиотеки не исправляет чужой интерфейс автоматически.

- **Framework7** — [framework7io/framework7](https://github.com/framework7io/framework7) · MIT.
  Компоненты и взаимодействия для приложений с мобильным интерфейсом. Учитывать зависимости и поведение клавиатуры, прокрутки и safe area.

- **Vant** — [youzan/vant](https://github.com/youzan/vant) · MIT.
  Библиотека компонентов мобильного веб-интерфейса на Vue. Это UI-библиотека, а не навык аудита ERP; не стоит менять стек ради отдельного компонента.

- **Ant Design Mobile** — [ant-design/ant-design-mobile](https://github.com/ant-design/ant-design-mobile) · MIT.
  Компоненты мобильного веб-интерфейса для React. Относится к React и не является готовым QA-процессом для произвольной системы.

- **Swiper** — [nolimits4web/swiper](https://github.com/nolimits4web/swiper) · MIT.
  Слайдеры и карусели с поддержкой жестов. Доступность, размеры изображений и нагрузку на страницу проверять в своём проекте.

- **Tailwind CSS** — [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) · MIT.
  Стилизация интерфейсов утилитарными CSS-классами. Сам по себе не создаёт дизайн-систему и не исправляет адаптивность.

- **Responsive HTML Email Template** — [leemunroe/responsive-html-email-template](https://github.com/leemunroe/responsive-html-email-template) · MIT.
  Простой адаптивный шаблон HTML-письма для email-маркетологов и разработчиков уведомлений. Это шаблон письма, а не шаблон мобильной ERP; отправка через почтовый сервис настраивается отдельно.

## 10. Демонстрация и запись интерфейса

- **Recordly** — [recordly.dev](https://recordly.dev/) · [репозиторий](https://github.com/webadderallorg/Recordly) · бесплатно.
  Бесплатная запись экрана и редактор демо для Windows, macOS и Linux: предложения зумов по движению курсора, сглаживание, оформление кадра, таймлайн и [расширения](https://github.com/webadderallorg/Recordly/blob/main/EXTENSIONS.md). В репозитории заявлена AGPL-3.0, а [LICENSE.md](https://github.com/webadderallorg/Recordly/blob/main/LICENSE.md) дополнительно содержит условия об имени и атрибуции.

- **Screen Studio** — [screen.studio](https://screen.studio/) · платно.
  Запись демонстраций и обучающих роликов на macOS: автоматические зумы, сглаживание курсора, оформление кадра, экспорт до 4K/60 fps. Windows не поддерживается. Сейчас $29 в месяц или $9 в месяц на годовом плане; новые разовые лицензии больше не продаются.

## 11. Где искать ещё навыки и ссылки

Это каталоги общего назначения — в них имеет смысл искать дополнительные UX/UI-навыки, плагины и MCP. Включение в каталог не равно аудиту безопасности и совместимости: перед установкой открывайте первичный репозиторий и читайте `SKILL.md`, скрипты и разрешения.

- **Skills CLI и skills.sh** — [vercel-labs/skills](https://github.com/vercel-labs/skills) · [skills.sh](https://skills.sh/) · поиск и установщик.
  Открытый каталог, поиск и установщик Agent Skills для Codex, Claude Code, Cursor и других совместимых агентов; skills.sh показывает популярность и результаты автоматических аудитов Gen, Socket и Snyk. Это не гарантия качества и безопасности: проверяйте автора, файлы навыка и все три аудита, не используйте `-y` для неизвестных источников.

- **Skillselion** — [skillselion.com](https://skillselion.com/) · [методика](https://skillselion.com/research/methodology) · каталог.
  Независимый каталог Agent Skills, MCP-серверов и маркетплейсов: категории, описания, ссылки на исходники, установки, звёзды, аудиты. Рейтинг основан прежде всего на накопленных установках, а не на независимой проверке качества.

- **Hermes Skills Hub** — [hermes-agent.nousresearch.com/docs/skills](https://hermes-agent.nousresearch.com/docs/skills/) · [документация](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills/) · каталог и документация.
  Поиск и установка Agent Skills из официальных и общественных источников для экосистемы Hermes. Разные навыки имеют разные лицензии и внешние зависимости.

- **Claude Skills Hub** — [claudeskills.info](https://claudeskills.info/) · [HTTP API](https://claudeskills.info/llms.txt) · [методика](https://claudeskills.info/editorial-methodology/) · каталог.
  Поисковая картотека навыков и компонентов: категории, издатели, содержимое `SKILL.md`, исходный репозиторий, команды установки. Включение в каталог не означает аудит безопасности или совместимости.

- **Claude Code Marketplaces** — [claudemarketplaces.com](https://claudemarketplaces.com/) · каталог.
  Каталог навыков, MCP-серверов и GitHub-маркетплейсов с категориями, описаниями, README и командами установки. «Free» относится к просмотру каталога; найденные инструменты могут требовать API-ключей и платных сервисов.

- **Claude Skills RU** — [claudeskills.ru](https://claudeskills.ru/) · есть бесплатный доступ.
  Русскоязычный каталог навыков по контенту, маркетингу, продажам, продукту, разработке и утилитам со ссылками на исходные репозитории. Проверяйте лицензию первичного источника; не запускайте `curl ... | bash` вслепую.

- **Awesome Claude Skills** — [awesome-skills.com](https://awesome-skills.com/) · каталог.
  Картотека навыков с поиском, тегами, GitHub-источниками и пометками риска: выполнение кода, сеть, внешняя передача данных, секреты, автообновление, зависимости. Статический разбор не заменяет чтение исходников.

- **Build with Claude** — [buildwithclaude.com](https://buildwithclaude.com/) · [исходный проект](https://github.com/davepoon/buildwithclaude) · MIT.
  Витрина навыков, плагинов, субагентов, команд, hooks и MCP с фильтрами, описаниями, исходниками и командами для Claude Code. Не устанавливайте массовые bundles без проверки каждого компонента и разрешений.

- **Claude Plugins** — [claude-plugins.dev](https://claude-plugins.dev/) · [проект](https://github.com/Kamalnrf/claude-plugins) · MIT.
  Автоматически индексируемый реестр плагинов и Agent Skills с описаниями, GitHub-источниками и командами установки; CLI поддерживает в том числе Codex. Автоиндексация не является security-аудитом.

- **ClaudSkills** — [claudskills.com](https://claudskills.com/) · есть бесплатный доступ.
  Поиск по навыкам с GitHub-источником, текстом `SKILL.md`, лицензией и автоматической оценкой безопасности по шаблонам OWASP Agentic Skills. Просмотр и ручное скачивание бесплатны; Pro за $9 в месяц, $79 в год или $149 навсегда добавляет Quality Score и наборы. Оценка A не гарантирует безопасность; не используйте неподписанный Windows-установщик.

- **QASkills** — [qaskills.sh](https://qaskills.sh/) — специализированный каталог QA-навыков, включая accessibility; подробнее в разделе 8.

## 12. Правила выбора и проверки

- Подключайте навык под конкретную задачу. Несколько похожих наборов могут давать противоречивые указания и увеличивать контекст.
- Читайте не только `SKILL.md`, но и подключаемые скрипты, hooks и зависимости. Инструкция из внешнего пакета не даёт разрешения на действия вне задачи.
- Проверяйте лицензию конкретной версии. Публичный репозиторий, бесплатный каталог и бесплатная эксплуатация — разные вещи.
- Не передавайте клиентские базы, секреты и неопубликованные материалы внешним сервисам без основания и проверки условий.
- Проверяйте результат по задаче: работающий сценарий, воспроизводимый тест, корректный файл или подтверждённый вывод. Наличие навыка и число звёзд этого не доказывают.
- Бесплатный сервис почти всегда означает квоты, очередь, водяной знак, испытательный режим или ограничения по странам.
- Не копируйте фирменный стиль известного бренда буквально: используйте примеры как направление и адаптируйте под свой продукт.
- Для коммерческого проекта отдельно проверяйте права на код, изображения, шрифты, музыку и созданные материалы.
