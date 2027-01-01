// База «Склада полезностей»: сгенерировано из каталогов пользователя
// (КАТАЛОГ_ПОЛЕЗНЫХ_СКИЛЛОВ.md, 58 карточек + КАТАЛОГ_ПОЛЕЗНЫХ_ССЫЛОК.md, 309 позиций)
// скриптом генерации; дедуп по URL/имени, приоритет — подробные карточки.
// Ручные сиды (Impeccable и др.) смёржены с приоритетом команд. Не редактировать руками —
// правки источника: обновить каталоги и перегенерировать.
import type { ResourceItem } from '../shared/types';

export const seedResources: ResourceItem[] = [
  {
    "id": "cat-impeccable",
    "name": "Impeccable",
    "url": "https://impeccable.style/",
    "kind": "skill" as const,
    "description": "Аудит и доработка интерфейса для ИИ-агентов: 61 правило проверки, CLI и команды-скиллы.",
    "commands": [
      {
        "command": "/init",
        "description": "Собрать контекст продукта (PRODUCT.md / DESIGN.md)"
      },
      {
        "command": "/audit",
        "description": "Аудит UX, доступности и производительности"
      },
      {
        "command": "/critique",
        "description": "Эвристический UX-обзор экрана с оценкой"
      },
      {
        "command": "/polish",
        "description": "Финальный полирующий проход перед сдачей"
      },
      {
        "command": "/animate",
        "description": "Добавить осмысленные анимации в интерфейс"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-apple-design-emil-kowalski",
    "name": "Apple Design (Emil Kowalski)",
    "url": "https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md",
    "kind": "skill" as const,
    "description": "Fluid-интерфейсы по докладам WWDC: прерываемые пружины, материалы, reduced motion.",
    "commands": [
      {
        "command": "/touch-up",
        "description": "to show feedback feels dead."
      },
      {
        "command": "/improve-animations",
        "description": ")."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-ui-ux-pro-max",
    "name": "UI UX Pro Max",
    "url": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    "kind": "skill" as const,
    "description": "Скилл + локальный поиск по стилям, палитрам, шрифтам и UX-правилам (22 стека).",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add nextlevelbuilder/ui-ux-pro-max-skill"
      },
      {
        "command": "/ui-ux-pro-max",
        "description": "Build a landing page for my SaaS product"
      },
      {
        "command": "/pages",
        "description": "/checkout.md"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-getdesign",
    "name": "GetDesign",
    "url": "https://getdesign.md/",
    "kind": "link" as const,
    "description": "Каталог разборов дизайна и DESIGN.md-систем для агентов (Linear, Vercel, Apple…).",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-motion",
    "name": "Motion",
    "url": "https://motion.dev/",
    "kind": "link" as const,
    "description": "Библиотека анимаций для React/JS (ex-Framer Motion): пружины, переходы, layout-анимации.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-glassy-navbar-v3",
    "name": "Glassy Navbar V3 (референс)",
    "url": "https://www.instagram.com/reel/DejnEUMzOdQ/",
    "kind": "link" as const,
    "description": "Видеореференс стеклянной навигации: прозрачность, блюр, hover-эффекты.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-phosphor-icons",
    "name": "Phosphor Icons",
    "url": "https://phosphoricons.com/",
    "kind": "link" as const,
    "description": "Open-source иконки, 6 начертаний (thin→fill, duotone), лицензия MIT.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Иконки для интерфейсов, дашбордов и видео"
  },
  {
    "id": "cat-magic-ui",
    "name": "Magic UI",
    "url": "https://magicui.design/",
    "kind": "link" as const,
    "description": "Анимированные React-компоненты и фоны с копированием кода; основная библиотека MIT.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-react-bits",
    "name": "React Bits",
    "url": "https://reactbits.dev/",
    "kind": "link" as const,
    "description": "Анимированные компоненты, текст и фоны (Radar, Particles). Лицензия MIT + Commons Clause.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-material-design-3",
    "name": "Material Design 3",
    "url": "https://m3.material.io/",
    "kind": "link" as const,
    "description": "Официальная дизайн-система Google: компоненты, токены, правила анимаций и доступности.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-apple-human-interface-guidelines",
    "name": "Apple Human Interface Guidelines",
    "url": "https://developer.apple.com/design/human-interface-guidelines",
    "kind": "link" as const,
    "description": "Официальные правила Apple по типографике, навигации, материалам и доступности.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-mobbin",
    "name": "Mobbin",
    "url": "https://mobbin.com/",
    "kind": "link" as const,
    "description": "Библиотека реальных экранов мобильных приложений и UI-паттернов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-lenis",
    "name": "Lenis",
    "url": "https://github.com/darkroomengineering/lenis",
    "kind": "link" as const,
    "description": "Плавная прокрутка и синхронизация скролла с анимациями, MIT.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-tailadmin-free",
    "name": "TailAdmin Free",
    "url": "https://github.com/TailAdmin/free-nextjs-admin-dashboard",
    "kind": "project" as const,
    "description": "Бесплатный шаблон админ-панели Next.js + Tailwind (30+ компонентов дашборда).",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Шаблоны визуальных интерфейсов и админ-панели"
  },
  {
    "id": "cat-taste-skill",
    "name": "Taste Skill",
    "url": "https://github.com/Leonxlnx/taste-skill",
    "kind": "skill" as const,
    "description": "Выразительная композиция и типографика, работа с шаблонным видом страниц.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add Leonxlnx/taste-skill"
      },
      {
        "command": "/reload",
        "description": "in an open session. Use `/skill:design-taste-frontend` to invoke the skill explicitly."
      },
      {
        "command": "/skill:design-taste-frontend",
        "description": "to invoke the skill explicitly."
      },
      {
        "command": "/scripts",
        "description": "/look.mjs\" --assets images"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-animate-emil-kowalski",
    "name": "Animate — Emil Kowalski",
    "url": "https://github.com/emilkowalski/skills/tree/main/skills/animate",
    "kind": "skill" as const,
    "description": "Осмысленные анимации интерфейса, длительности, easing и прерываемое движение.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add emilkowalski/skills"
      },
      {
        "command": "/emil:emil-design-eng",
        "description": ", `/emil:improve-animations review`, and so on. Claude still picks them up on its own when your request matches."
      },
      {
        "command": "/emil:improve-animations",
        "description": ", and so on. Claude still picks them up on its own when your request matches."
      },
      {
        "command": "/animate",
        "description": "is now part of `/emil-design-eng`, and `/review-animations` is `/improve-animations review`. If you installed with `npx skills`, update and remove the old copies:"
      },
      {
        "command": "/emil-design-eng",
        "description": ", and `/review-animations` is `/improve-animations review`. If you installed with `npx skills`, update and remove the old copies:"
      },
      {
        "command": "/review-animations",
        "description": "is `/improve-animations review`. If you installed with `npx skills`, update and remove the old copies:"
      },
      {
        "command": "/improve-animations",
        "description": ". If you installed with `npx skills`, update and remove the old copies:"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-unslop-damir-sokolovsky",
    "name": "Unslop — Damir Sokolovsky",
    "url": "https://github.com/heydamir/unslop",
    "kind": "skill" as const,
    "description": "Находить признаки шаблонного ИИ-интерфейса и дорабатывать его под конкретный продукт.",
    "commands": [
      {
        "command": "/reload-plugins",
        "description": "in one that is already open."
      },
      {
        "command": "/plugin",
        "description": "."
      },
      {
        "command": "/unslop",
        "description": "keeps running it instead of the plugin."
      },
      {
        "command": "/unslop:unslop",
        "description": "if another skill already has that name. In Codex, type `$unslop` the same way. Or just ask in your own words and the agent picks the skill up by itself."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-huashu-design",
    "name": "Huashu Design",
    "url": "https://github.com/alchaincyf/huashu-design",
    "kind": "skill" as const,
    "description": "Создание интерактивных HTML-прототипов, редактируемых PPTX, инфографики и анимации через ИИ-агента.",
    "commands": [
      {
        "command": "/slides",
        "description": "静态 dashboard + cinematic overlay 双层架构"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн сайтов и интерфейсов"
  },
  {
    "id": "cat-hyperframes",
    "name": "HyperFrames",
    "url": "https://github.com/heygen-com/hyperframes",
    "kind": "skill" as const,
    "description": "Создание видео из HTML/CSS, сцен, графики и тайминга.",
    "commands": [
      {
        "command": "/style-sampling",
        "description": "](skills/style-sampling) for five proven series styles                                                                 |"
      },
      {
        "command": "/reverse-any-video",
        "description": "](skills/reverse-any-video)                                                                                                      |"
      },
      {
        "command": "/hyperframes",
        "description": "](skills/hyperframes) with the [catalog](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme) |"
      },
      {
        "command": "/slideshow",
        "description": "](skills/slideshow)                                                                                                                      |"
      },
      {
        "command": "/figma",
        "description": "](skills/figma)                                                                                                                              |"
      },
      {
        "command": "/remotion-to-hyperframes",
        "description": "](skills/remotion-to-hyperframes)                                                                                          |"
      },
      {
        "command": "/plugin",
        "description": ", then select"
      },
      {
        "command": "/hyperframes:hyperframes",
        "description": ". See the [plugin guide](docs/guides/plugins.mdx)"
      },
      {
        "command": "/agent-wrapped",
        "description": "install on demand. Without the picker (a script or a CI job), `npx hyperframes skills update` installs exactly the core set, whereas `skills add --all` installs all 10 published skills, community skills included. The six"
      },
      {
        "command": "/hyperframes-cli",
        "description": "The HyperFrames CLI by job — scaffold, check, look at frames, edit the timeline, preview, render locally or in the cloud, share, project history — plus reading its JSON and recovering from build or render failures."
      },
      {
        "command": "/hyperframes-registry",
        "description": "About 450 ready-made blocks and components installed as editable source — transitions, overlays, titles, kinetic type, captions, charts, maps, 3D, camera moves. Use before hand-building any named visual; also for hyperfr"
      },
      {
        "command": "/media-use",
        "description": "Get or make any media for a video — music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades and looks — with HeyGen or free local tools, and mix placed audio"
      },
      {
        "command": "/output",
        "description": ".mp4` (about 240 MB of `.mp4` files). If you're cloning the full repo for development, install Git LFS first:"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Графика видео и контент"
  },
  {
    "id": "cat-marketing-skills-image",
    "name": "Marketing Skills — image",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/image",
    "kind": "skill" as const,
    "description": "Подготовка и доработка маркетинговых изображений.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Графика видео и контент"
  },
  {
    "id": "cat-marketing-skills-video",
    "name": "Marketing Skills — video",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/video",
    "kind": "skill" as const,
    "description": "Работа с видео для маркетинговых задач.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Графика видео и контент"
  },
  {
    "id": "cat-youtube-agent-skill",
    "name": "YouTube Agent Skill",
    "url": "https://github.com/Jakeschincariol/youtube-agent-skill",
    "kind": "skill" as const,
    "description": "Сценарии, хуки, заголовки, задания на обложки и анализ материалов канала.",
    "commands": [
      {
        "command": "/yt-script",
        "description": "works."
      },
      {
        "command": "/plugin",
        "description": "marketplace add Jakeschincariol/youtube-agent-skill"
      },
      {
        "command": "/yt-retention",
        "description": "and `/yt-edit`, but the"
      },
      {
        "command": "/yt-edit",
        "description": ", but the"
      },
      {
        "command": "/yt-package",
        "description": "Title and thumbnail as one pairing, linted for truncation, duplication and vagueness."
      },
      {
        "command": "/yt-comment",
        "description": "The comment section triaged into four piles, then replies in your voice. Says which one to pin."
      },
      {
        "command": "/yt-plan",
        "description": "A week that fits the hours you actually have. One anchor, one cheap one, three Shorts."
      },
      {
        "command": "/yt-viral",
        "description": "What is working in your niche, ranked by multiple over each channel's own median."
      },
      {
        "command": "/yt-shorts",
        "description": "The Shorts already inside a long video, with a new first line written for each."
      },
      {
        "command": "/yt-seo",
        "description": "The description, the tags that are worth having, and the three queries this should win."
      },
      {
        "command": "/yt-chapters",
        "description": "Chapters from a transcript, validated against YouTube's own rules so they render."
      },
      {
        "command": "/yt-audit",
        "description": "The whole channel, ending in ONE fix rather than twenty."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Графика видео и контент"
  },
  {
    "id": "cat-voicestudio",
    "name": "VoiceStudio — аудиопроцессы агента",
    "url": "https://github.com/debpalash/VoiceStudio",
    "kind": "skill" as const,
    "description": "Создавать озвучку, дубляж и другие аудиоматериалы через агента и локальные модели.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Графика видео и контент"
  },
  {
    "id": "cat-marketing-skills",
    "name": "Marketing Skills",
    "url": "https://github.com/coreyhaines31/marketingskills",
    "kind": "skill" as const,
    "description": "Тексты, SEO, конверсия, исследования аудитории и измерение маркетинга.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-seo-audit",
    "name": "seo-audit",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit",
    "kind": "skill" as const,
    "description": "Разбор SEO-проблем и приоритетов исправления.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-ai-seo",
    "name": "ai-seo",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo",
    "kind": "skill" as const,
    "description": "Оптимизация содержимого для поиска с ответами ИИ.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-site-architecture",
    "name": "site-architecture",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/site-architecture",
    "kind": "skill" as const,
    "description": "Структура страниц, навигации и внутренних ссылок.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-schema",
    "name": "schema",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema",
    "kind": "skill" as const,
    "description": "Структурированные данные страниц.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-copywriting",
    "name": "copywriting",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting",
    "kind": "skill" as const,
    "description": "Тексты страниц и офферов.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-cro",
    "name": "cro",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/cro",
    "kind": "skill" as const,
    "description": "Поиск препятствий конверсии на страницах и в формах.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-customer-research",
    "name": "customer-research",
    "url": "https://github.com/coreyhaines31/marketingskills/tree/main/skills/customer-research",
    "kind": "skill" as const,
    "description": "Подготовка и анализ исследования клиентов.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add coreyhaines31/marketingskills"
      },
      {
        "command": "/plugins",
        "description": ""
      },
      {
        "command": "/cro",
        "description": ""
      },
      {
        "command": "/emails",
        "description": ""
      },
      {
        "command": "/seo-audit",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-claude-seo",
    "name": "Claude SEO",
    "url": "https://github.com/AgriciDaniel/claude-seo",
    "kind": "skill" as const,
    "description": "Комплексный процесс SEO-аудита и работы с сайтом.",
    "commands": [
      {
        "command": "/seo",
        "description": "in Claude Code to see every command:"
      },
      {
        "command": "/plugin",
        "description": "marketplace add AgriciDaniel/claude-seo"
      },
      {
        "command": "/scripts",
        "description": ", start Codex with `CLAUDE_PLUGIN_ROOT` set to the installed copy. Codex keeps one folder per installed version, so the path is `~/.codex/plugins/cache/agricidaniel-claude-seo/claude-seo/<version>/`, where `<version>` is"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-geo-optimizer-skill",
    "name": "GEO Optimizer Skill",
    "url": "https://github.com/Auriti-Labs/geo-optimizer-skill",
    "kind": "skill" as const,
    "description": "Проверять доступность страниц AI-ботам, структуру, метаданные и разметку, готовить исправления.",
    "commands": [
      {
        "command": "/llms",
        "description": ".txt"
      },
      {
        "command": "/plugin",
        "description": "marketplace add Auriti-Labs/geo-optimizer-skill"
      },
      {
        "command": "/ai",
        "description": "from your built routes at build time, and never overwrites hand-curated files. geoready.dev builds with it. Install it from npm:"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-claude-ads",
    "name": "Claude Ads",
    "url": "https://github.com/AgriciDaniel/claude-ads",
    "kind": "skill" as const,
    "description": "Аудит и планирование рекламных кампаний поддерживаемых платформ.",
    "commands": [
      {
        "command": "/plugin",
        "description": "install paid-ads --marketplace agricidaniel/claude-ads"
      },
      {
        "command": "/claude-ads",
        "description": "to `/paid-ads:*`. See [Upgrading from v2](#upgrading-from-v2) for the exact steps, or for how to stay on v2."
      },
      {
        "command": "/paid-ads",
        "description": ". See [Upgrading from v2](#upgrading-from-v2) for the exact steps, or for how to stay on v2."
      },
      {
        "command": "/paid-ads:ads",
        "description": "(for example `/paid-ads:ads audit google`)"
      },
      {
        "command": "/ads",
        "description": "(Codex uses `$ads`)"
      },
      {
        "command": "/ads-cockpit",
        "description": "opens a local terminal workbench to inspect a finished audit run, its evidence, operator insights (Top Wasted Spend and Platform vs Blended MER), missing inputs, baseline diffs, report receipts, and formula-safe Google A"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-item",
    "name": "Яндекс.Директ — документация и навигационный навык",
    "url": "https://github.com/VKirill/yandex-direct-docs",
    "kind": "skill" as const,
    "description": "Поиск по Markdown-копии справки Директа.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-openseo-agent-skills",
    "name": "OpenSEO Agent Skills",
    "url": "https://openseo.so/docs/skills",
    "kind": "skill" as const,
    "description": "Повторяемые SEO-процессы: семантика, кластеризация, анализ конкурентов, аудит и отчёты.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинг реклама и SEO"
  },
  {
    "id": "cat-playwright-cli-skill",
    "name": "Playwright CLI Skill",
    "url": "https://github.com/microsoft/playwright-cli/blob/main/skills/playwright-cli/SKILL.md",
    "kind": "skill" as const,
    "description": "Действия агента в браузере, снимки состояния и воспроизведение дефектов.",
    "commands": [
      {
        "command": "/sign",
        "description": "(in|up)/i\""
      },
      {
        "command": "/analytics",
        "description": "/**\" --abort"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов ERP и CRM"
  },
  {
    "id": "cat-mobile-automation-skill",
    "name": "Mobile Automation Skill",
    "url": "https://github.com/mobile-next/mobile-mcp/blob/main/skills/mobile-automation/SKILL.md",
    "kind": "skill" as const,
    "description": "Управление подключёнными мобильными устройствами.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов ERP и CRM"
  },
  {
    "id": "cat-web-audit-launch-audit",
    "name": "Web Audit и launch-audit",
    "url": "https://github.com/haraldalder-vibemogger/web-audit",
    "kind": "skill" as const,
    "description": "Проверка готовности веб-проекта к запуску и сбор списка замечаний.",
    "commands": [
      {
        "command": "/launch-audit",
        "description": "в корне проекта, задаёт вопросы, прогоняет автоматические проверки по коду, сверяет проект с требованиями законодательства ЕС / США / РФ и выдаёт отчёт `LAUNCH_AUDIT.md` с вердиктом «готов / не готов», списком блокеров и"
      },
      {
        "command": "/privacy",
        "description": "не равно соответствию GDPR; скилл проверяет артефакты, а не правовые основания, договоры с процессорами, уведомление РКН, лицензии."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов ERP и CRM"
  },
  {
    "id": "cat-qaskills",
    "name": "QASkills",
    "url": "https://qaskills.sh/",
    "kind": "skill" as const,
    "description": "Поиск навыков для E2E, API, unit, accessibility, performance и CI/CD.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов ERP и CRM"
  },
  {
    "id": "cat-security-audit-cloudflare",
    "name": "Security Audit — Cloudflare",
    "url": "https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/SKILL.md",
    "kind": "skill" as const,
    "description": "Провести аудит с независимой проверкой находок и структурированным отчётом.",
    "commands": [
      {
        "command": "/security-audit-skill",
        "description": "/<repo-name>/run-<N>`, where `<N>` is the next unused integer. Use a directory inside the target only when the user explicitly selects it and the parent verifies that version control ignores the whole directory. Otherwis"
      },
      {
        "command": "/run-",
        "description": "<N>`, where `<N>` is the next unused integer. Use a directory inside the target only when the user explicitly selects it and the parent verifies that version control ignores the whole directory. Otherwise stop and reques"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов ERP и CRM"
  },
  {
    "id": "cat-superpowers",
    "name": "Superpowers",
    "url": "https://github.com/obra/superpowers",
    "kind": "skill" as const,
    "description": "Планирование, разработка через тесты, отладка и проверка результата.",
    "commands": [
      {
        "command": "/plugin",
        "description": "install superpowers@claude-plugins-official"
      },
      {
        "command": "/plugins",
        "description": "install https://github.com/obra/superpowers"
      },
      {
        "command": "/add-plugin",
        "description": "superpowers"
      },
      {
        "command": "/marketplace",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-agent-skills-addy-osmani",
    "name": "Agent Skills — Addy Osmani",
    "url": "https://github.com/addyosmani/agent-skills",
    "kind": "skill" as const,
    "description": "Инженерные процессы от требований до выпуска и сопровождения.",
    "commands": [
      {
        "command": "/spec",
        "description": "/plan          /build        /test         /review       /ship"
      },
      {
        "command": "/plan",
        "description": "/build        /test         /review       /ship"
      },
      {
        "command": "/build",
        "description": "/test         /review       /ship"
      },
      {
        "command": "/review",
        "description": "/ship"
      },
      {
        "command": "/ship",
        "description": "Faster is safer"
      },
      {
        "command": "/constraints",
        "description": "Decide it once, enforce it everywhere"
      },
      {
        "command": "/webperf",
        "description": "Measure before you optimize"
      },
      {
        "command": "/a11y",
        "description": "Automation is a smoke test; manual verification completes the audit"
      },
      {
        "command": "/code-simplify",
        "description": "Clarity over cleverness"
      },
      {
        "command": "/agent-skills:review",
        "description": "."
      },
      {
        "command": "/plugin",
        "description": "marketplace add addyosmani/agent-skills"
      },
      {
        "command": "/spec-driven-development",
        "description": ", …) instead. See [docs/copilot-setup.md](docs/copilot-setup.md)."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-ponytail",
    "name": "Ponytail",
    "url": "https://github.com/DietrichGebert/ponytail",
    "kind": "skill" as const,
    "description": "Сокращение ненужного кода и переиспользование существующих решений.",
    "commands": [
      {
        "command": "/ponytail-review",
        "description": "finding from the benchmark: the change renamed a field, and an untouched file, src/routes/feed.js, now crashes. Must fix: the Atom feed now crashes on every request, with what this is, the problem, the fix, and what happ"
      },
      {
        "command": "/ponytail-audit",
        "description": "from the benchmark on a warehouse stock repo: 1 must fix, office batches with 1,200 fail completely; 2 must fix, the import silently skips bad rows; 3 must fix, a mistyped SKU in an office batch is silently ignored; 4 sh"
      },
      {
        "command": "/ponytail-task-to-pr",
        "description": "takes a task (a ticket, an issue, or requirements you discussed with the agent) and brings back a reviewed PR. It restates the plan and waits for your go. Then it works in its own worktree and branch, so you can run seve"
      },
      {
        "command": "/ponytail",
        "description": "hides it, the same command brings it back. Needs Claude Code 2.1.290 or later, in the terminal or the desktop app. It does not show in the VS Code chat panel, cloud sessions or `claude -p`."
      },
      {
        "command": "/plugin",
        "description": "marketplace add DietrichGebert/ponytail"
      },
      {
        "command": "/hooks",
        "description": "in Codex, trust its two lifecycle hooks, and start a new thread."
      },
      {
        "command": "/ponytail-debt",
        "description": "Harvest the shortcut: comments you've deferred into a ledger, so \"later\" doesn't become \"never\"."
      },
      {
        "command": "/ponytail-gain",
        "description": "Show the measured impact scoreboard (less code, less cost, more speed) from the benchmark."
      },
      {
        "command": "/ponytail-help",
        "description": "Quick reference for the commands above."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-everything-claude-code-ecc",
    "name": "Everything Claude Code и ECC",
    "url": "https://github.com/affaan-m/ECC",
    "kind": "skill" as const,
    "description": "Изучать инженерные процессы, hooks, память и примеры настройки агента.",
    "commands": [
      {
        "command": "/plugin",
        "description": "to verify that `ecc@ecc` is enabled."
      },
      {
        "command": "/ecc:configure-ecc",
        "description": "is the namespaced in-Claude reconfiguration skill. It delegates to the same safe setup flow, but it is available only after the plugin is installed and cannot replace Claude Code's built-in `/plugin` command during a fir"
      },
      {
        "command": "/plan",
        "description": ", `/tdd`, `/security-review`, `/build-fix`, and `/refactor` prompts, and `.vscode/settings.json` enables `chat.promptFiles`. GitHub Copilot CLI additionally discovers the `.agents/skills/` subset from a plain clone with "
      },
      {
        "command": "/tdd",
        "description": ", `/security-review`, `/build-fix`, and `/refactor` prompts, and `.vscode/settings.json` enables `chat.promptFiles`. GitHub Copilot CLI additionally discovers the `.agents/skills/` subset from a plain clone with no setup"
      },
      {
        "command": "/security-review",
        "description": ", `/build-fix`, and `/refactor` prompts, and `.vscode/settings.json` enables `chat.promptFiles`. GitHub Copilot CLI additionally discovers the `.agents/skills/` subset from a plain clone with no setup; see [Platform Supp"
      },
      {
        "command": "/build-fix",
        "description": ", and `/refactor` prompts, and `.vscode/settings.json` enables `chat.promptFiles`. GitHub Copilot CLI additionally discovers the `.agents/skills/` subset from a plain clone with no setup; see [Platform Support](#platform"
      },
      {
        "command": "/refactor",
        "description": "prompts, and `.vscode/settings.json` enables `chat.promptFiles`. GitHub Copilot CLI additionally discovers the `.agents/skills/` subset from a plain clone with no setup; see [Platform Support](#platform-support) for the "
      },
      {
        "command": "/mcp",
        "description": "command or CLI-managed MCP setup for live Claude Code server changes; Claude Code persists those choices in `~/.claude.json`. For repo-local MCP access, copy desired MCP server definitions from `mcp-configs/mcp-servers.j"
      },
      {
        "command": "/multi-plan",
        "description": ", `/multi-execute`, `/multi-backend`, `/multi-frontend`, and `/multi-workflow`, you must also install the `ccg-workflow` runtime. Choose and review an exact release using the [upstream CCG installation guide](https://git"
      },
      {
        "command": "/multi-execute",
        "description": ", `/multi-backend`, `/multi-frontend`, and `/multi-workflow`, you must also install the `ccg-workflow` runtime. Choose and review an exact release using the [upstream CCG installation guide](https://github.com/fengshao12"
      },
      {
        "command": "/multi-backend",
        "description": ", `/multi-frontend`, and `/multi-workflow`, you must also install the `ccg-workflow` runtime. Choose and review an exact release using the [upstream CCG installation guide](https://github.com/fengshao1227/ccg-workflow#re"
      },
      {
        "command": "/multi-frontend",
        "description": ", and `/multi-workflow`, you must also install the `ccg-workflow` runtime. Choose and review an exact release using the [upstream CCG installation guide](https://github.com/fengshao1227/ccg-workflow#readme), then initial"
      },
      {
        "command": "/multi-workflow",
        "description": ", you must also install the `ccg-workflow` runtime. Choose and review an exact release using the [upstream CCG installation guide](https://github.com/fengshao1227/ccg-workflow#readme), then initialize that installed runt"
      },
      {
        "command": "/astra-review",
        "description": "sends Claude-written code to GPT-6-Astra for an independent cross-provider review. It runs the locally installed [Codex CLI](https://github.com/openai/codex) with your ChatGPT login (`codex login`); no OpenAI API key is "
      },
      {
        "command": "/ecc:plan",
        "description": ", create a feature branch, then `tdd-workflow` |"
      },
      {
        "command": "/code-review",
        "description": "for an in-session checklist review |"
      },
      {
        "command": "/ecc:review-pr",
        "description": "for a review by specialized agents |"
      },
      {
        "command": "/ecc:issue-review",
        "description": "(plugin) or `/issue-review <number>` (manual install) to verify it against the code and draft a reply |"
      },
      {
        "command": "/issue-review",
        "description": "(manual install) to verify it against the code and draft a reply |"
      },
      {
        "command": "/refactor-clean",
        "description": "refactor-cleaner"
      },
      {
        "command": "/context-budget",
        "description": "and remove rules you do not need"
      },
      {
        "command": "/save-session",
        "description": "or `/learn-eval` |"
      },
      {
        "command": "/learn-eval",
        "description": "Extract, evaluate, and save patterns"
      },
      {
        "command": "/resume-session",
        "description": ""
      },
      {
        "command": "/security-scan",
        "description": "with a reviewed scanner, or installed `agentshield scan --path .` |"
      },
      {
        "command": "/update-docs",
        "description": "doc-updater"
      },
      {
        "command": "/go-review",
        "description": "go-reviewer"
      },
      {
        "command": "/python-review",
        "description": "python-reviewer"
      },
      {
        "command": "/eval",
        "description": "live in `legacy-command-shims/` for explicit opt-in only."
      },
      {
        "command": "/ecc:pr",
        "description": "main (plugin) or /pr main (manual)   -> push the branch and open a pull request against main; pass the repository's actual base branch"
      },
      {
        "command": "/pr",
        "description": "main (manual)   -> push the branch and open a pull request against main; pass the repository's actual base branch"
      },
      {
        "command": "/test-coverage",
        "description": "> verify 80%+ coverage"
      },
      {
        "command": "/quality-gate",
        "description": "Verification gate"
      },
      {
        "command": "/learn",
        "description": "Extract patterns mid-session (Longform Guide)"
      },
      {
        "command": "/checkpoint",
        "description": "Save verification state (Longform Guide)"
      },
      {
        "command": "/setup-pm",
        "description": "Configure package manager"
      },
      {
        "command": "/go-test",
        "description": "Go TDD workflow"
      },
      {
        "command": "/go-build",
        "description": "Fix Go build errors"
      },
      {
        "command": "/skill-create",
        "description": "Generate skills from git history"
      },
      {
        "command": "/instinct-status",
        "description": "View learned instincts"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-cli-anything",
    "name": "CLI-Anything",
    "url": "https://github.com/HKUDS/CLI-Anything",
    "kind": "skill" as const,
    "description": "Создание структурированных CLI-интерфейсов для работы агента с программами.",
    "commands": [
      {
        "command": "/cli-anything",
        "description": "command syntax in the docs."
      },
      {
        "command": "/plugin",
        "description": "marketplace add HKUDS/CLI-Anything"
      },
      {
        "command": "/cli-anything:cli-anything",
        "description": "."
      },
      {
        "command": "/cli-anything:refine",
        "description": ")."
      },
      {
        "command": "/reload-plugins",
        "description": ""
      },
      {
        "command": "/help",
        "description": "(CLI-Anything help/commands should appear)"
      },
      {
        "command": "/reload",
        "description": "in Pi or restart Pi to activate."
      },
      {
        "command": "/cli-anything:test",
        "description": "Run tests for a CLI harness |"
      },
      {
        "command": "/cli-anything:validate",
        "description": "Validate a CLI harness |"
      },
      {
        "command": "/cli-anything:list",
        "description": "List all CLI-Anything tools |"
      },
      {
        "command": "/cli-anything-refine",
        "description": ", `/cli-anything-test`, `/cli-anything-validate`, and `/cli-anything-list`."
      },
      {
        "command": "/cli-anything-test",
        "description": ", `/cli-anything-validate`, and `/cli-anything-list`."
      },
      {
        "command": "/cli-anything-validate",
        "description": ", and `/cli-anything-list`."
      },
      {
        "command": "/cli-anything-list",
        "description": "."
      },
      {
        "command": "/skills",
        "description": "/SKILL.md`, and the REPL banner prefers the repo-root canonical file when present, falling back to the packaged copy otherwise."
      },
      {
        "command": "/agent-harness",
        "description": ""
      },
      {
        "command": "/refine",
        "description": "one or more times is often needed to push the CLI's performance and coverage to production quality."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-rea",
    "name": "REA — исследование приложений",
    "url": "https://github.com/morluto/rea",
    "kind": "skill" as const,
    "description": "Давать агенту наблюдения о поведении и внутреннем устройстве приложений и бинарников.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-skills-for-real-engineers-matt-pocock",
    "name": "Skills For Real Engineers — Matt Pocock",
    "url": "https://github.com/mattpocock/skills",
    "kind": "skill" as const,
    "description": "Интервью по идее или плану (Grill Me) и фиксация терминов и архитектурных решений в документации (Grill with Docs).",
    "commands": [
      {
        "command": "/skills",
        "description": "/engineering/domain-modeling --copy"
      },
      {
        "command": "/setup-matt-pocock-skills",
        "description": ""
      },
      {
        "command": "/triage",
        "description": "uses labels)"
      },
      {
        "command": "/grill-me",
        "description": "](./skills/productivity/grill-me/SKILL.md) - for non-code uses"
      },
      {
        "command": "/grill-with-docs",
        "description": "](./skills/engineering/grill-with-docs/SKILL.md) - same as [`/grill-me`](./skills/productivity/grill-me/SKILL.md), but adds more goodies (see below)"
      },
      {
        "command": "/tdd",
        "description": "](./skills/engineering/tdd/SKILL.md) skill** you can slot into any project. It encourages red-green-refactor and gives the agent plenty of guidance on what makes good and bad tests."
      },
      {
        "command": "/diagnosing-bugs",
        "description": "](./skills/engineering/diagnosing-bugs/SKILL.md)** skill that wraps best debugging practices into a disciplined loop, gated phase by phase."
      },
      {
        "command": "/to-spec",
        "description": "](./skills/engineering/to-spec/SKILL.md) quizzes you about which modules you're touching before creating a spec"
      },
      {
        "command": "/improve-codebase-architecture",
        "description": "](./skills/engineering/improve-codebase-architecture/SKILL.md) surveys a codebase for deepening opportunities and hands you the candidates. I recommend running it on your codebase once every few days. It is a survey, not"
      },
      {
        "command": "/code-review",
        "description": "before committing."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка ревью и работа агента"
  },
  {
    "id": "cat-obsidian-skills",
    "name": "Obsidian Skills",
    "url": "https://github.com/kepano/obsidian-skills",
    "kind": "skill" as const,
    "description": "Работа агента с заметками и открытыми форматами Obsidian.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-obsidian-markdown",
    "name": "obsidian-markdown",
    "url": "https://github.com/kepano/obsidian-skills/tree/main/skills/obsidian-markdown",
    "kind": "skill" as const,
    "description": "Создание заметок со ссылками, свойствами и callout-блоками.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-obsidian-bases",
    "name": "obsidian-bases",
    "url": "https://github.com/kepano/obsidian-skills/tree/main/skills/obsidian-bases",
    "kind": "skill" as const,
    "description": "Представления, фильтры и формулы в файлах Bases.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-json-canvas",
    "name": "json-canvas",
    "url": "https://github.com/kepano/obsidian-skills/tree/main/skills/json-canvas",
    "kind": "skill" as const,
    "description": "Доски с узлами, группами и связями в формате JSON Canvas.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-obsidian-cli",
    "name": "obsidian-cli",
    "url": "https://github.com/kepano/obsidian-skills/tree/main/skills/obsidian-cli",
    "kind": "skill" as const,
    "description": "Работа с базой Obsidian через командный интерфейс.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-defuddle",
    "name": "defuddle",
    "url": "https://github.com/kepano/obsidian-skills/tree/main/skills/defuddle",
    "kind": "skill" as const,
    "description": "Получение основного содержимого веб-страницы без лишней навигации.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add obsidianmd/obsidian-skills"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Заметки документы и базы знаний"
  },
  {
    "id": "cat-skills-cli-skills-sh",
    "name": "Skills CLI и skills.sh",
    "url": "https://github.com/vercel-labs/skills",
    "kind": "skill" as const,
    "description": "Поиск навыков для совместимых ИИ-агентов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-skillselion",
    "name": "Skillselion",
    "url": "https://skillselion.com/",
    "kind": "skill" as const,
    "description": "Поиск Agent Skills, MCP и коллекций по категориям.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-hermes-skills-hub",
    "name": "Hermes Skills Hub",
    "url": "https://hermes-agent.nousresearch.com/docs/skills/",
    "kind": "skill" as const,
    "description": "Поиск и подключение навыков в экосистеме Hermes.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-claude-skills-hub",
    "name": "Claude Skills Hub",
    "url": "https://claudeskills.info/",
    "kind": "skill" as const,
    "description": "Поиск карточек навыков и исходных SKILL.md.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-claude-code-marketplaces",
    "name": "Claude Code Marketplaces",
    "url": "https://claudemarketplaces.com/",
    "kind": "skill" as const,
    "description": "Поиск навыков, MCP и коллекций для Claude Code.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-claude-skills-ru",
    "name": "Claude Skills RU",
    "url": "https://claudeskills.ru/",
    "kind": "skill" as const,
    "description": "Русскоязычный поиск и знакомство с навыками.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-awesome-claude-skills",
    "name": "Awesome Claude Skills",
    "url": "https://awesome-skills.com/",
    "kind": "skill" as const,
    "description": "Обзор навыков и категорий задач.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-build-with-claude",
    "name": "Build with Claude",
    "url": "https://buildwithclaude.com/",
    "kind": "skill" as const,
    "description": "Навыки, плагины, команды, hooks и MCP.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-claude-plugins",
    "name": "Claude Plugins",
    "url": "https://claude-plugins.dev/",
    "kind": "skill" as const,
    "description": "Поиск плагинов и Agent Skills с ссылками на GitHub.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-claudskills",
    "name": "ClaudSkills",
    "url": "https://claudskills.com/",
    "kind": "skill" as const,
    "description": "Поиск готовых навыков по описаниям задач.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-creatorskills",
    "name": "CreatorSkills",
    "url": "https://creatorskills.co/",
    "kind": "skill" as const,
    "description": "Workflows для сценариев, обложек, перепаковки контента и работы с аудиторией.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Где искать дополнительные навыки"
  },
  {
    "id": "cat-clean-your-tv",
    "name": "Clean Your TV — инструкция агента",
    "url": "https://github.com/Gathin23/cleanyourtv/blob/main/PROMPT.md",
    "kind": "skill" as const,
    "description": "Помочь агенту настроить совместимый Android TV или Google TV через ADB.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструкции для бытовых задач агента"
  },
  {
    "id": "cat-caleb-ralston-workbook",
    "name": "Личный бренд — Caleb Ralston Workbook",
    "url": "https://calebralston.com/workbook",
    "kind": "skill" as const,
    "description": "Дать методическую основу для помощника по позиционированию, контенту и организации работы над брендом.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Источники для собственного навыка"
  },
  {
    "id": "cat-argus",
    "name": "Argus",
    "url": "https://github.com/Ray-lea/Argus",
    "kind": "project" as const,
    "description": "Во время рендера компьютер завис, а к моменту открытия диспетчера задач нагрузка уже упала. Если Argus в это время собирал историю, выберите нужные минуты на графике и посмотрите, какие процессы тогда занимали процессор и память.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Windows и файлы"
  },
  {
    "id": "cat-rustyfiles",
    "name": "RustyFiles",
    "url": "https://github.com/gelenmedya/rustyfiles",
    "kind": "project" as const,
    "description": "В папке съёмки вперемешку лежат видео, фотографии и архивы. Откройте исходники и папку отбора в двух панелях. Пробел показывает превью, а ZIP, 7z и RAR можно просматривать как папки.",
    "commands": [
      {
        "command": "/select",
        "description": "and `shell:` paths work. Mica, dark mode and the"
      },
      {
        "command": "/ve",
        "description": "/f"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Windows и файлы"
  },
  {
    "id": "cat-deskdive",
    "name": "DeskDive",
    "url": "https://github.com/lymvista/DeskDive",
    "kind": "project" as const,
    "description": "У настольной программы нет удобного экспорта через API. Агент может работать с интерфейсом по снимкам экрана, нажимать кнопки и вводить текст. Для задачи «покажи, кто загружал процессор» достаточно доступа на чтение в Argus.",
    "commands": [
      {
        "command": "/recording",
        "description": "active until stopped |"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Управление компьютером и интеграции"
  },
  {
    "id": "cat-reverse-api-engineer",
    "name": "Reverse API Engineer",
    "url": "https://github.com/kalil0321/reverse-api-engineer",
    "kind": "project" as const,
    "description": "У команды есть собственная панель заказов, но нет описания старой интеграции. Программа сохраняет журнал запросов браузера в формате HAR. Модель по этому журналу составляет черновик кода, который обращается к уже существующему серверу. Если у сервиса есть официальный API, начните с его документации.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Управление компьютером и интеграции"
  },
  {
    "id": "cat-sculta",
    "name": "Sculta",
    "url": "https://github.com/wrong-nebula/sculta",
    "kind": "project" as const,
    "description": "Для анимации нужен корпус устройства, который можно повернуть и показать сбоку. Sculta строит геометрию по командам. В GLB сохраняется сама модель, а PNG позволяет быстро оценить её форму. Движение камеры и свет можно настроить позже в 3D-сцене.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Трёхмерная графика"
  },
  {
    "id": "cat-answerthepublic",
    "name": "AnswerThePublic",
    "url": "https://answerthepublic.com/",
    "kind": "link" as const,
    "description": "Если на странице есть только описание услуги, соберите вопросы клиентов о цене, сроках и сравнении вариантов. Так проще увидеть, какие ответы понадобятся до заявки.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "SEO и контент"
  },
  {
    "id": "cat-n8n",
    "name": "n8n",
    "url": "https://github.com/n8n-io/n8n",
    "kind": "project" as const,
    "description": "Визуальные цепочки автоматизации, интеграции сервисов и шаги с ИИ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-autogpt",
    "name": "AutoGPT",
    "url": "https://github.com/Significant-Gravitas/AutoGPT",
    "kind": "project" as const,
    "description": "Сборка и запуск автоматизированных агентов и рабочих процессов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-prompts-chat",
    "name": "prompts.chat",
    "url": "https://github.com/f/prompts.chat",
    "kind": "project" as const,
    "description": "Примеры промптов и отправные точки для постановки задач ИИ.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add f/prompts.chat"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-stable-diffusion-webui",
    "name": "Stable Diffusion WebUI",
    "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
    "kind": "project" as const,
    "description": "Веб-интерфейс для генерации и обработки изображений моделями Stable Diffusion.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-dify",
    "name": "Dify",
    "url": "https://github.com/langgenius/dify",
    "kind": "project" as const,
    "description": "Сборка приложений с ИИ, workflow и поиском по собственным документам.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-open-webui",
    "name": "Open WebUI",
    "url": "https://github.com/open-webui/open-webui",
    "kind": "project" as const,
    "description": "Единый веб-интерфейс для общения с локальными и совместимыми облачными моделями.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-langchain",
    "name": "LangChain",
    "url": "https://github.com/langchain-ai/langchain",
    "kind": "project" as const,
    "description": "Программная сборка приложений с моделями, инструментами и контекстом.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-system-prompts-and-models-of-ai-tools",
    "name": "System Prompts and Models of AI Tools",
    "url": "https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools",
    "kind": "project" as const,
    "description": "Сторонняя коллекция текстов, заявленных как системные промпты известных ИИ-инструментов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-comfyui",
    "name": "ComfyUI",
    "url": "https://github.com/Comfy-Org/ComfyUI",
    "kind": "project" as const,
    "description": "Узловые графы генерации и обработки изображений и другого поддерживаемого моделями медиа.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-generative-ai-for-beginners",
    "name": "Generative AI for Beginners",
    "url": "https://github.com/microsoft/generative-ai-for-beginners",
    "kind": "project" as const,
    "description": "Учебные материалы Microsoft по созданию приложений с генеративным ИИ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-gemini-cli",
    "name": "Gemini CLI",
    "url": "https://github.com/google-gemini/gemini-cli",
    "kind": "project" as const,
    "description": "ИИ-агент для работы с кодом и инструментами из терминала.",
    "commands": [
      {
        "command": "/help",
        "description": ", `/chat`, etc)."
      },
      {
        "command": "/chat",
        "description": ", etc)."
      },
      {
        "command": "/bug",
        "description": "command to report issues directly from the CLI."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-llms-from-scratch",
    "name": "LLMs from Scratch",
    "url": "https://github.com/rasbt/LLMs-from-scratch",
    "kind": "project" as const,
    "description": "Учебная реализация языковой модели по шагам на PyTorch.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-ragflow",
    "name": "RAGFlow",
    "url": "https://github.com/infiniflow/ragflow",
    "kind": "project" as const,
    "description": "Извлечение информации из документов и RAG — ответы с опорой на найденный контекст.",
    "commands": [
      {
        "command": "/ragflow-native-libs",
        "description": "`, and writes the cl100k vocabulary, DeepDoc models, and embedding tokenizer assets under `deps/`. It is a Python script; `uv run` installs its declared dependencies (`requests` and `huggingface-hub`) automatically. Skip"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-unsloth",
    "name": "Unsloth",
    "url": "https://github.com/unslothai/unsloth",
    "kind": "project" as const,
    "description": "Инструменты запуска и дообучения поддерживаемых языковых и других моделей.",
    "commands": [
      {
        "command": "/abs",
        "description": "/path` | Install to a custom location (`C:\\path` on Windows). |"
      },
      {
        "command": "/v1",
        "description": ". It is optional and never blocks setup:"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-llamafactory",
    "name": "LlamaFactory",
    "url": "https://github.com/hiyouga/LlamaFactory",
    "kind": "project" as const,
    "description": "Единый инструментарий для дообучения языковых и мультимодальных моделей.",
    "commands": [
      {
        "command": "/preview",
        "description": "/deepLearning/nlp/llama_factory)"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-autogen",
    "name": "AutoGen",
    "url": "https://github.com/microsoft/autogen",
    "kind": "project" as const,
    "description": "Программирование взаимодействия нескольких агентов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-crewai",
    "name": "CrewAI",
    "url": "https://github.com/crewAIInc/crewAI",
    "kind": "project" as const,
    "description": "Организация агентов с ролями, задачами и совместным процессом.",
    "commands": [
      {
        "command": "/plugin",
        "description": "marketplace add crewAIInc/skills"
      },
      {
        "command": "/reload-plugins",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Популярные проекты для ИИ и автоматизации"
  },
  {
    "id": "cat-apache-airflow",
    "name": "Apache Airflow",
    "url": "https://github.com/apache/airflow",
    "kind": "project" as const,
    "description": "Планирование и наблюдение за программно описанными цепочками обработки данных.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-haystack",
    "name": "Haystack",
    "url": "https://github.com/deepset-ai/haystack",
    "kind": "project" as const,
    "description": "Модульные конвейеры поиска, RAG и приложений с LLM.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-12-factor-agents",
    "name": "12 Factor Agents",
    "url": "https://github.com/humanlayer/12-factor-agents",
    "kind": "project" as const,
    "description": "Инженерные принципы создания надёжных приложений с агентами.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-rocketride",
    "name": "RocketRide",
    "url": "https://github.com/rocketride-org/rocketride-server",
    "kind": "project" as const,
    "description": "Движок конвейеров ИИ с расширяемыми узлами и интеграциями.",
    "commands": [
      {
        "command": "/assign",
        "description": "on any open issue and it's yours. No permissions or membership needed."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-omnigent",
    "name": "Omnigent",
    "url": "https://github.com/omnigent-ai/omnigent",
    "kind": "project" as const,
    "description": "Оркестрация разных инструментов и оболочек ИИ-агентов.",
    "commands": [
      {
        "command": "/omnigent",
        "description": "`."
      },
      {
        "command": "/v1beta",
        "description": "or a model operation."
      },
      {
        "command": "/debate",
        "description": "and the heads critique each other for a few"
      },
      {
        "command": "/tools",
        "description": ", use"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-flyte",
    "name": "Flyte",
    "url": "https://github.com/flyteorg/flyte",
    "kind": "project" as const,
    "description": "Распределённое выполнение ML-процессов и задач с типизированными интерфейсами.",
    "commands": [
      {
        "command": "/predict",
        "description": "\")"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-trigger-dev",
    "name": "Trigger.dev",
    "url": "https://github.com/triggerdotdev/trigger.dev",
    "kind": "project" as const,
    "description": "Длительные фоновые задачи, workflow и процессы с ИИ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-hatchet",
    "name": "Hatchet",
    "url": "https://github.com/hatchet-dev/hatchet",
    "kind": "project" as const,
    "description": "Движок фоновых задач и устойчивых многошаговых процессов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-inngest",
    "name": "Inngest",
    "url": "https://github.com/inngest/inngest",
    "kind": "project" as const,
    "description": "Событийные и многошаговые фоновые процессы с сохранением состояния.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-txtai",
    "name": "txtai",
    "url": "https://github.com/neuml/txtai",
    "kind": "project" as const,
    "description": "Семантический поиск, индексация и процессы обработки языковых данных.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-polyaxon",
    "name": "Polyaxon",
    "url": "https://github.com/polyaxon/polyaxon",
    "kind": "project" as const,
    "description": "Организация экспериментов, заданий и инфраструктуры ML.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-instill-core",
    "name": "Instill Core",
    "url": "https://github.com/instill-ai/instill-core",
    "kind": "project" as const,
    "description": "Обработка неструктурированных данных, модели и конвейеры ИИ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Автоматизация данных и фоновых процессов"
  },
  {
    "id": "cat-playwright",
    "name": "Playwright",
    "url": "https://github.com/microsoft/playwright",
    "kind": "project" as const,
    "description": "Автоматические сценарии браузера в Chromium, Firefox и WebKit.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-playwright-cli",
    "name": "Playwright CLI",
    "url": "https://github.com/microsoft/playwright-cli",
    "kind": "project" as const,
    "description": "Управление браузером командами и готовый навык для ИИ-агента.",
    "commands": [
      {
        "command": "/analytics",
        "description": "/**\" --abort # abort matching requests"
      },
      {
        "command": "/sign",
        "description": "(in|up)/i\""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-playwright-mcp",
    "name": "Playwright MCP",
    "url": "https://github.com/microsoft/playwright-mcp",
    "kind": "project" as const,
    "description": "Доступ агента к браузеру через MCP.",
    "commands": [
      {
        "command": "/mcp",
        "description": "add"
      },
      {
        "command": "/add-mcp",
        "description": "in the Warp prompt and paste the standard config from above:"
      },
      {
        "command": "/messages",
        "description": "', res);"
      },
      {
        "command": "/error",
        "description": "/i\" for case-insensitive. Provide either text or regex, not both."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-mobile-next-mobile-mcp",
    "name": "Mobile Next mobile-mcp",
    "url": "https://github.com/mobile-next/mobile-mcp",
    "kind": "project" as const,
    "description": "Управление Android и iOS, эмуляторами и реальными устройствами через MCP.",
    "commands": [
      {
        "command": "/mobile-mirror",
        "description": "to see the device's live screen in a side pane, then tap, type and press Home/Back without leaving the terminal."
      },
      {
        "command": "/plugin",
        "description": "marketplace add mobile-next/mobile-mcp"
      },
      {
        "command": "/mcp",
        "description": "add"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-responsively-app",
    "name": "Responsively App",
    "url": "https://github.com/responsively-org/responsively-app",
    "kind": "project" as const,
    "description": "Одновременный просмотр страницы на нескольких размерах экрана.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-eruda",
    "name": "Eruda",
    "url": "https://github.com/liriliri/eruda",
    "kind": "project" as const,
    "description": "Отладочная консоль внутри мобильной веб-страницы.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-vconsole",
    "name": "vConsole",
    "url": "https://github.com/Tencent/vConsole",
    "kind": "project" as const,
    "description": "Компактная консоль диагностики мобильных веб-приложений.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-puppeteer",
    "name": "Puppeteer",
    "url": "https://github.com/puppeteer/puppeteer",
    "kind": "project" as const,
    "description": "Программное управление Chrome и Firefox, снимки страниц и автоматизация браузера.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-storybook",
    "name": "Storybook",
    "url": "https://github.com/storybookjs/storybook",
    "kind": "project" as const,
    "description": "Разработка и документирование компонентов в изоляции.",
    "commands": [
      {
        "command": "/mcp",
        "description": ""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-jest",
    "name": "Jest",
    "url": "https://github.com/jestjs/jest",
    "kind": "project" as const,
    "description": "Автоматические проверки JavaScript-кода.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Тестирование сайтов и ERP или CRM"
  },
  {
    "id": "cat-flutter",
    "name": "Flutter",
    "url": "https://github.com/flutter/flutter",
    "kind": "project" as const,
    "description": "Создание приложений с общей кодовой базой и собственным UI framework.",
    "commands": [
      {
        "command": "/build",
        "description": "?repo=flutter)"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-react-native",
    "name": "React Native",
    "url": "https://github.com/react/react-native",
    "kind": "project" as const,
    "description": "Создание нативных приложений с подходами React.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-expo",
    "name": "Expo",
    "url": "https://github.com/expo/expo",
    "kind": "project" as const,
    "description": "Инструменты и framework для приложений на React Native.",
    "commands": [
      {
        "command": "/packages",
        "description": ") All the source code for Expo modules, if you want to edit a library or just see how it works this is where you'll find it."
      },
      {
        "command": "/apps",
        "description": ") This is where you can find Expo projects which are linked to the development modules. You'll do most of your testing in here."
      },
      {
        "command": "/templates",
        "description": ") The template projects you get when you run `npx create-expo-app"
      },
      {
        "command": "/react-native-lab",
        "description": ") This is our fork of `react-native` used to build Expo Go."
      },
      {
        "command": "/guides",
        "description": ") In-depth tutorials for advanced topics like contributing to the client."
      },
      {
        "command": "/tools",
        "description": ") contain build and configuration tools."
      },
      {
        "command": "/template-files",
        "description": ") contains templates for files that require private keys. They are populated using the keys in `template-files/keys.json`."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-ionic-framework",
    "name": "Ionic Framework",
    "url": "https://github.com/ionic-team/ionic-framework",
    "kind": "project" as const,
    "description": "UI-компоненты для мобильных и веб-приложений на веб-технологиях.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-framework7",
    "name": "Framework7",
    "url": "https://github.com/framework7io/framework7",
    "kind": "project" as const,
    "description": "Компоненты и взаимодействия для приложений с мобильным интерфейсом.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-vant",
    "name": "Vant",
    "url": "https://github.com/youzan/vant",
    "kind": "project" as const,
    "description": "Библиотека компонентов мобильного веб-интерфейса на Vue.",
    "commands": [
      {
        "command": "/en-",
        "description": "US/quickstart)."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-ant-design-mobile",
    "name": "Ant Design Mobile",
    "url": "https://github.com/ant-design/ant-design-mobile",
    "kind": "project" as const,
    "description": "Компоненты мобильного веб-интерфейса для React.",
    "commands": [
      {
        "command": "/unpkg",
        "description": ".com/antd-mobile/umd/antd-mobile.js?label=gzip%20size&compression=gzip)](https://unpkg.com/browse/antd-mobile@5/umd/antd-mobile.js) [![Commit Activity](https://img.shields.io/github/commit-activity/m/ant-design/ant-desig"
      },
      {
        "command": "/package",
        "description": ".json). No need to prepare development environment."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-swiper",
    "name": "Swiper",
    "url": "https://github.com/nolimits4web/swiper",
    "kind": "project" as const,
    "description": "Слайдеры и карусели с поддержкой жестов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-tailwind-css",
    "name": "Tailwind CSS",
    "url": "https://github.com/tailwindlabs/tailwindcss",
    "kind": "project" as const,
    "description": "Стилизация интерфейсов утилитарными CSS-классами.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Разработка мобильных интерфейсов"
  },
  {
    "id": "cat-responsive-html-email-template",
    "name": "Responsive HTML Email Template",
    "url": "https://github.com/leemunroe/responsive-html-email-template",
    "kind": "project" as const,
    "description": "Простой адаптивный шаблон HTML-письма.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Письма и мобильные среды разработки"
  },
  {
    "id": "cat-android-debug-database",
    "name": "Android Debug Database",
    "url": "https://github.com/amitshekhariitbhu/Android-Debug-Database",
    "kind": "project" as const,
    "description": "Диагностика баз данных и shared preferences нативного Android-приложения.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Письма и мобильные среды разработки"
  },
  {
    "id": "cat-docker-android",
    "name": "Docker Android",
    "url": "https://github.com/budtmo/docker-android",
    "kind": "project" as const,
    "description": "Среда Android в Docker для автоматизации и воспроизводимых проверок.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Письма и мобильные среды разработки"
  },
  {
    "id": "cat-unsection",
    "name": "Unsection",
    "url": "https://www.unsection.com/",
    "kind": "link" as const,
    "description": "Подбирать референсы отдельных секций: первого экрана, преимуществ, тарифов, отзывов, FAQ и других блоков.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-navbar-gallery",
    "name": "Navbar Gallery",
    "url": "https://www.navbar.gallery/",
    "kind": "link" as const,
    "description": "Найти примеры навигации: обычной шапки, dropdown, мега-меню, боковой панели и полноэкранного меню.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-footer",
    "name": "Footer",
    "url": "https://www.footer.design/",
    "kind": "link" as const,
    "description": "Подобрать оформление и структуру подвала сайта: сетки, типографику, карточки и анимированные примеры.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-cta-gallery",
    "name": "CTA.gallery",
    "url": "https://www.cta.gallery/",
    "kind": "link" as const,
    "description": "Посмотреть, как оформляют призывы к действию: кнопки, формы, подписки, покупки и блоки тарифов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-404s",
    "name": "404s",
    "url": "https://www.404s.design/",
    "kind": "link" as const,
    "description": "Найти идеи для страницы ошибки 404: минимализм, типографику, иллюстрации и интерактивные решения.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-bento-grids",
    "name": "Bento Grids",
    "url": "https://bentogrids.com/",
    "kind": "link" as const,
    "description": "Подбирать бенто-композиции: карточные сетки для преимуществ, функций продукта и портфолио.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-60fps",
    "name": "60fps",
    "url": "https://60fps.design/",
    "kind": "link" as const,
    "description": "Изучать реальные микровзаимодействия и UI-анимации: жесты, переходы, загрузку и состояния компонентов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-motionsites",
    "name": "MotionSites",
    "url": "https://motionsites.ai/",
    "kind": "link" as const,
    "description": "Подбирать готовые промпты, шаблоны и визуальные направления для ИИ-конструкторов сайтов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-minimax-music-3",
    "name": "MiniMax Music 3",
    "url": "https://huggingface.co/MiniMaxAI/MiniMax-Music3",
    "kind": "link" as const,
    "description": "Создавать песни с вокалом по описанию и тексту, в том числе композиции длительностью до пяти минут.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-codex",
    "name": "Codex: запуск без интерактивного чата",
    "url": "https://learn.chatgpt.com/docs/non-interactive-mode",
    "kind": "link" as const,
    "description": "Запускать задачи ИИ-разработчика из скриптов, CI и собственных обработчиков событий через codex exec.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-claude-code",
    "name": "Claude Code: программный запуск",
    "url": "https://code.claude.com/docs/en/headless",
    "kind": "link" as const,
    "description": "Вызывать Claude Code из скрипта через claude -p и получать текстовый или структурированный результат.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-gmail-api",
    "name": "Gmail API: уведомления о новых событиях",
    "url": "https://developers.google.com/workspace/gmail/api/guides/push",
    "kind": "link" as const,
    "description": "Получать события почтового ящика через Google Cloud Pub/Sub и запускать собственную обработку писем.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-genp-themythologist",
    "name": "GenP — TheMythologist",
    "url": "https://github.com/TheMythologist/GenP",
    "kind": "project" as const,
    "description": "Справка об исходниках и автоматических сборках AutoIt-патчера проверок лицензирования Adobe Creative Cloud.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-system-design-primer-donne-martin",
    "name": "System Design Primer — Donne Martin",
    "url": "https://github.com/donnemartin/system-design-primer",
    "kind": "project" as const,
    "description": "Разобраться в согласованности данных, базах, кешах, очередях, масштабировании и отказоустойчивости.",
    "commands": [
      {
        "command": "/someoperation",
        "description": "?data=anId"
      },
      {
        "command": "/anotheroperation",
        "description": ""
      },
      {
        "command": "/someresources",
        "description": "/anId"
      },
      {
        "command": "/signup",
        "description": "**POST** /persons |"
      },
      {
        "command": "/persons",
        "description": "/1234 |"
      },
      {
        "command": "/resign",
        "description": "<br/>{<br/>\"personid\": \"1234\"<br/>} | **DELETE** /persons/1234 |"
      },
      {
        "command": "/items",
        "description": "/456<br/>{<br/>\"key\": \"value\"<br/>} |"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-clean-your-tv-gathin",
    "name": "Clean Your TV — Gathin",
    "url": "https://github.com/Gathin23/cleanyourtv",
    "kind": "project" as const,
    "description": "Убрать лишние пакеты и рекламные элементы с Android TV или Google TV и настроить минималистичный домашний экран.",
    "commands": [
      {
        "command": "/tv",
        "description": ".json; edit those, not this -->"
      },
      {
        "command": "/debloat",
        "description": ".txt                                    # Android TV"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений октября"
  },
  {
    "id": "cat-opendesign",
    "name": "OpenDesign",
    "url": "https://github.com/nexu-io/open-design",
    "kind": "project" as const,
    "description": "Создавать прототипы сайтов и приложений, презентации и анимацию как открытая альтернатива Claude Design.",
    "commands": [
      {
        "command": "/stream",
        "description": "` gives you the same loop (no process spawn) — paste `baseUrl` + `apiKey` + `model`, with presets for OpenAI, Atlas Cloud, Anthropic, Azure OpenAI, Google Gemini, Ollama, LM Studio, vLLM, or any OpenAI-compatible endpoin"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-open-codesign",
    "name": "Open CoDesign",
    "url": "https://github.com/OpenCoworkAI/open-codesign",
    "kind": "project" as const,
    "description": "Делать прототипы и презентации в настольном приложении с экспортом в HTML, PDF и PPTX.",
    "commands": [
      {
        "command": "/open-codesign",
        "description": "`, or the custom folder in Settings → Workspace):"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-chatterbox-multilingual-v3",
    "name": "Chatterbox Multilingual V3",
    "url": "https://github.com/resemble-ai/chatterbox",
    "kind": "project" as const,
    "description": "Локальная русская озвучка и межъязыковое клонирование голоса.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-f5-tts",
    "name": "F5-TTS",
    "url": "https://github.com/SWivid/F5-TTS",
    "kind": "project" as const,
    "description": "Синтез речи по образцу голоса, тексту образца и новому тексту.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-fish-speech",
    "name": "Fish Speech",
    "url": "https://github.com/fishaudio/fish-speech",
    "kind": "project" as const,
    "description": "Межъязыковое клонирование голоса с управлением паузами и эмоциями по текстовым тегам.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-pxc-photocraft",
    "name": "PxC для PhotoCraft",
    "url": "https://github.com/phil-haderer/pxc",
    "kind": "project" as const,
    "description": "Локальная генеративная заливка, расширение кадра и удаление объектов через ComfyUI с добавлением результата в PhotoCraft новым слоем.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-agents-md",
    "name": "AGENTS.md",
    "url": "https://agents.md/",
    "kind": "link" as const,
    "description": "Открытый Markdown-формат инструкций для ИИ-агентов: команды запуска и проверок, правила проекта и отдельные правила для подпроектов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "дополнений ноября–декабря (после 8 ноября 2026)"
  },
  {
    "id": "cat-awesome-design-md",
    "name": "Awesome DESIGN.md",
    "url": "https://github.com/VoltAgent/awesome-design-md",
    "kind": "project" as const,
    "description": "открытая MIT-коллекция файлов DESIGN.md для ИИ-агентов. Количество материалов меняется; права на товарные знаки, исходные изображения и шрифты брендов не переходят вместе с MIT-лицензией документов. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-refero-styles",
    "name": "Refero Styles",
    "url": "https://styles.refero.design/",
    "kind": "link" as const,
    "description": "публичные разборы дизайна сайтов и DESIGN.md для ИИ-агентов; экспериментальный раздел Refero. Просмотр доступен без оплаты на дату проверки; основная библиотека скриншотов Refero имеет отдельные платные тарифы. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-impeccable-paul-bakaus",
    "name": "Impeccable — Paul Bakaus",
    "url": "https://github.com/pbakaus/impeccable",
    "kind": "project" as const,
    "description": "дизайн-навык, команды аудита и доработки интерфейсов, 61 детерминированное правило проверки типичных AI-паттернов. Текущая поставка включает CLI/движок и интеграции с hooks; перед установкой проверяйте состав и область изменений. Apache-2.0. Официальный сайт. Проверено 16 сентября 2026 года.",
    "commands": [
      {
        "command": "/audit",
        "description": "as its own shortcut."
      },
      {
        "command": "/skills",
        "description": "or type `$impeccable` instead of the slash command."
      },
      {
        "command": "/hooks",
        "description": "and approve the project hook (again after an update that changes it). In Hermes Agent, the hook is a plugin: run `hermes plugins enable impeccable-design-hook` once. In DeepSeek Harness the hook is a bundle shipped insid"
      },
      {
        "command": "/plugin",
        "description": ", then open `/plugin` and install Impeccable."
      },
      {
        "command": "/devin",
        "description": "/skills/` |"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-apple",
    "name": "Apple",
    "url": "https://getdesign.md/apple/design-md",
    "kind": "link" as const,
    "description": "премиальный минимализм и крупная продуктовая фотография. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-linear",
    "name": "Linear",
    "url": "https://getdesign.md/linear.app/design-md",
    "kind": "link" as const,
    "description": "точный минималистичный интерфейс для цифрового сервиса. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-stripe",
    "name": "Stripe",
    "url": "https://getdesign.md/stripe/design-md",
    "kind": "link" as const,
    "description": "финансовый сервис, лёгкая типографика и градиенты. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-slack",
    "name": "Slack",
    "url": "https://getdesign.md/slack/design-md",
    "kind": "link" as const,
    "description": "дружелюбный интерфейс сервиса для бизнеса. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-vercel",
    "name": "Vercel",
    "url": "https://getdesign.md/vercel/design-md",
    "kind": "link" as const,
    "description": "строгая чёрно-белая эстетика для разработчиков. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-runway",
    "name": "Runway",
    "url": "https://getdesign.md/runwayml/design-md",
    "kind": "link" as const,
    "description": "кинематографичный сайт творческого ИИ-продукта. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-shopify",
    "name": "Shopify",
    "url": "https://getdesign.md/shopify/design-md",
    "kind": "link" as const,
    "description": "современный дизайн интернет-магазина. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-nike",
    "name": "Nike",
    "url": "https://getdesign.md/nike/design-md",
    "kind": "link" as const,
    "description": "крупная типографика и полноэкранные изображения. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-ferrari",
    "name": "Ferrari",
    "url": "https://getdesign.md/ferrari/design-md",
    "kind": "link" as const,
    "description": "контрастная премиальная подача. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-nintendo-2001",
    "name": "Nintendo 2001",
    "url": "https://getdesign.md/nintendo-2001/design-md",
    "kind": "link" as const,
    "description": "ретро-интерфейс начала двухтысячных. Просмотр страницы открыт; полный файл/дополнительные материалы могут быть платными.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-screensdesign",
    "name": "ScreensDesign",
    "url": "https://screensdesign.com/",
    "kind": "link" as const,
    "description": "библиотека скриншотов, записей экранов и сценариев мобильных приложений: от первого запуска до действий после покупки. Подходит для изучения меню, настроек, онбординга, подписок и переходов между экранами; есть Animation Explorer.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Дизайн-референсы и системы дизайна"
  },
  {
    "id": "cat-atheros-ai-builder-bento-grid",
    "name": "Atheros AI Builder — Bento Grid",
    "url": "https://builder.atheros.ai/components/bento-grid",
    "kind": "link" as const,
    "description": "готовая адаптивная сетка из девяти карточек для HTML/CSS/JS и React, с перестроением на 480/768/1024px и настройкой через дизайн-токены. На странице компонент бесплатный, полн",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-skiper-ui",
    "name": "Skiper UI",
    "url": "https://skiper-ui.com/",
    "kind": "link" as const,
    "description": "анимированные компоненты и эффекты для shadcn/ui. Есть бесплатные компоненты и платные наборы Pro; тарифы и лицензия выбранного компонента определяют условия использования. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-cult-ui",
    "name": "Cult UI",
    "url": "https://www.cult-ui.com/",
    "kind": "link" as const,
    "description": "открытые нишевые анимированные компоненты для shadcn/ui, которые добавляются исходным кодом через registry; отдельные блоки и шаблоны Cult Pro платные. Проверено 12 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-watermelon-ui",
    "name": "Watermelon UI",
    "url": "https://ui.watermelon.sh/",
    "kind": "link" as const,
    "description": "открытые компоненты, карточки, списки и блоки интерфейса с примерами исходного кода. Сайт заявляет бесплатное использование для сообщества; зависимости и лицензии конкретных компонентов проверяйте отдельно. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-ali-imam",
    "name": "Ali Imam",
    "url": "https://aliimam.in/",
    "kind": "link" as const,
    "description": "паттерны, градиенты и компоненты интерфейса с просмотром и копированием кода. Старый адрес aliimam.vercel.app возвращает 404; актуальная библиотека размещена на сайте автора. Условия конкретных наборов проверяйте перед распространением. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-bklit-ui",
    "name": "Bklit UI",
    "url": "https://bklit.com/",
    "kind": "link" as const,
    "description": "интерактивные и анимированные графики для React, добавляемые исходным кодом через shadcn registry; полезны для дашбордов. Компоненты имеют MIT-лицензию, но код редактора Bklit Studio — отдельную проприетарную лицензию. Репозиторий и разделение лицензий. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-kokonut-ui",
    "name": "Kokonut UI",
    "url": "https://kokonutui.com/",
    "kind": "link" as const,
    "description": "более 100 открытых компонентов для React, Tailwind CSS и Motion: кнопки, карточки, поля и эффекты. Базовая библиотека MIT; отдельный Kokonut UI Pro платный. Это готовый код под конкретный стек, а не универсальные переходы для любой нейросети. Репозиторий. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-aceternity-ui",
    "name": "Aceternity UI",
    "url": "https://ui.aceternity.com/",
    "kind": "link" as const,
    "description": "анимированные компоненты для React/Next.js, Tailwind CSS и Motion: фоны, карточки и hero-блоки. Бесплатный Sparkles настраивает цвет, размер, скорость и плотность частиц; также доступны Background Ripple, Beams, Glowing Stars и Shooting Stars.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-pure-css-radar-codepen",
    "name": "Pure CSS Radar — CodePen",
    "url": "https://codepen.io/internetchris/pen/BamEma",
    "kind": "link" as const,
    "description": "минимальный радар без JavaScript и WebGL: два HTML-элемента, CSS-градиенты и вращение луча через transform. Подходит как лёгкая основа для мобильного интерфейса; условия коммерческого копирования автор отдельно не указал, поэтому используйте как референс и перепишите стили под проект.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-css-particle-float-purecss-com",
    "name": "CSS Particle Float — PureCSS.com",
    "url": "https://purecss.com/examples/particle-float/",
    "kind": "link" as const,
    "description": "фоновые частицы без JavaScript, анимирующие только transform и opacity; это не вызывает перерасчёт компоновки на каждом кадре. Для телефонов сохраняйте низкую плотность элементов и добавляйте prefers-reduced-motion. Проверено 29 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-morphicons",
    "name": "morphicons",
    "url": "https://www.morphicons.com/",
    "kind": "link" as const,
    "description": "MIT-библиотека для плавного превращения одной контурной SVG-иконки в другую с пружинной анимацией; работает с Lucide, Tabler, Heroicons Outline, собственными SVG-путями, React, Vue, Svelte, React Native, Astro и обычным JavaScript.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-termcn",
    "name": "termcn",
    "url": "https://www.termcn.dev/",
    "kind": "link" as const,
    "description": "открытые компоненты терминального интерфейса для React на Ink и OpenTUI, распространяемые через shadcn registry. Подходит для CLI-приложений, а не для обычной веб-вёрстки. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-transitions",
    "name": "Transitions",
    "url": "https://transitions.dev/",
    "kind": "link" as const,
    "description": "публичная библиотека примеров переходов интерфейса для ИИ-агентов. Просмотр примеров открыт; условия копирования конкретного исходного кода следует проверять на странице примера. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-anime-js",
    "name": "Anime.js",
    "url": "https://animejs.com/",
    "kind": "link" as const,
    "description": "бесплатный MIT-движок JavaScript-анимаций: CSS, SVG, таймлайны, прокрутка и движение по траектории. Подходит для эффектов на лендингах; утверждение о «тысячах готовых анимаций» не подтверждено. Репозиторий. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-gsap",
    "name": "GSAP",
    "url": "https://gsap.com/",
    "kind": "link" as const,
    "description": "профессиональная JavaScript-библиотека для таймлайнов, scroll-анимаций, SVG, Canvas и любых изменяемых свойств. Коммерческие сайты разрешены без оплаты, но стандартная лицензия ограничивает визуальные no-code конструкторы, конкурирующие с Webflow. Проверено 12 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-spline",
    "name": "Spline",
    "url": "https://spline.design/",
    "kind": "link" as const,
    "description": "браузерный редактор совместных интерактивных 2D- и 3D-сцен с анимацией и экспортом на web, iOS и Android. Бесплатный тариф ограничивает число файлов и добавляет водяной знак к web-экспорту; расширенные экспорты платные. Проверено 12 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-shadergradient",
    "name": "ShaderGradient",
    "url": "https://shadergradient.co/",
    "kind": "link" as const,
    "description": "визуальный редактор и MIT-библиотека для настраиваемых движущихся 3D-градиентов в React, Framer и Figma. React-версия зависит от Three.js и React Three Fiber; проверяйте совместимость версий и нагрузку WebGL. Проверено 12 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Компоненты, стили и анимации"
  },
  {
    "id": "cat-pomelli",
    "name": "Pomelli",
    "url": "https://labs.google.com/pomelli/about",
    "kind": "link" as const,
    "description": "анализирует сайт и создаёт идеи кампаний, изображения и материалы для социальных сетей.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-stitch",
    "name": "Stitch",
    "url": "https://stitch.withgoogle.com/",
    "kind": "link" as const,
    "description": "превращает описание, изображение или набросок в интерфейс, рабочий прототип и код; умеет работать с DESIGN.md. Экспериментальный сервис: бесплатный доступ ограничен квотами и доступностью аккаунта.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-opal",
    "name": "Opal",
    "url": "https://opal.google/",
    "kind": "link" as const,
    "description": "конструктор небольших ИИ-приложений и многошаговых процессов без программирования. Не является полной заменой n8n или Make для критической автоматизации. Экспериментальный доступ, страны и квоты ограничены; официальный FAQ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-google-antigravity",
    "name": "Google Antigravity",
    "url": "https://antigravity.google/",
    "kind": "link" as const,
    "description": "среда агентной разработки. Есть Individual за $0 с недельными ограничениями, а подписки Google AI Pro/Ultra повышают лимиты; корпоративное использование имеет отдельные условия. Официальные тарифы. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-mixboard",
    "name": "Mixboard",
    "url": "https://mixboard.google.com/",
    "kind": "link" as const,
    "description": "доска идей для генерации, смешивания и редактирования изображений. Экспериментальный доступ; доступность страны и текущие квоты проверяйте перед работой.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-disco-gentabs",
    "name": "Disco / GenTabs",
    "url": "https://labs.google/disco",
    "kind": "link" as const,
    "description": "превращает открытые вкладки в интерактивные приложения; ранний эксперимент с ограниченным доступом.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-gemini-notebook-notebooklm",
    "name": "Gemini Notebook / NotebookLM",
    "url": "https://notebook.google.com/",
    "kind": "link" as const,
    "description": "сервис переименован в Gemini Notebook: исследования, конспекты и ответы по загруженным источникам. Есть бесплатный Standard и платные уровни с повышенными лимитами. Уровни доступа. Приложение требует входа в Google; доступ конкретного аккаунта не проверялся. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-learn-your-way",
    "name": "Learn Your Way",
    "url": "https://learnyourway.withgoogle.com/",
    "kind": "link" as const,
    "description": "превращает учебные материалы в адаптивные уроки, карты знаний и тесты. Демонстрация исследовательского продукта; доступ к полному набору функций не гарантирован.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-google-flow-music",
    "name": "Google Flow Music",
    "url": "https://support.google.com/flow/answer/17083868?hl=en",
    "kind": "link" as const,
    "description": "создание песен и музыкальных материалов. Есть бесплатные возможности и кредиты; расширенные лимиты зависят от подписки и страны. Условия Google. Старый домен flowmusic.google не прошёл проверку TLS из среды проверки. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-google-ai-studio",
    "name": "Google AI Studio",
    "url": "https://aistudio.google.com/",
    "kind": "link" as const,
    "description": "среда для проверки моделей Gemini и создания прототипов ИИ-приложений; есть бесплатные квоты.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-jules",
    "name": "Jules",
    "url": "https://jules.google/",
    "kind": "link" as const,
    "description": "агент-разработчик для GitHub, который самостоятельно готовит изменения и запросы на объединение кода. Бесплатный вводный уровень ограничен; Google AI Pro/Ultra повышают лимиты.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-code-wiki",
    "name": "Code Wiki",
    "url": "https://codewiki.google/",
    "kind": "link" as const,
    "description": "автоматически создаёт документацию и схемы публичных репозиториев.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-firebase-studio",
    "name": "Firebase Studio",
    "url": "https://firebase.studio/",
    "kind": "link" as const,
    "description": "облачная среда разработки; публичная страница заявляет три бесплатных рабочих пространства в preview, дополнительные условия — у Google Developer Program.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-gemini-code-assist",
    "name": "Gemini Code Assist",
    "url": "https://codeassist.google/",
    "kind": "link" as const,
    "description": "помощник для редактора кода: есть бесплатный доступ для индивидуальных разработчиков и отдельные платные редакции для организаций. Лимиты агентных запросов отличаются от автодополнения. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Инструменты Google с искусственным интеллектом"
  },
  {
    "id": "cat-screen-studio",
    "name": "Screen Studio",
    "url": "https://screen.studio/",
    "kind": "link" as const,
    "description": "запись демонстраций и обучающих роликов на macOS: автоматические зумы, сглаживание курсора, оформление кадра и экспорт до 4K/60 fps. Windows не поддерживается, ближайших планов выпуска нет. Сейчас $29 в месяц или $9 в месяц на годовом плане; новые разовые лицензии больше не продаются.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-recordly",
    "name": "Recordly",
    "url": "https://recordly.dev/",
    "kind": "link" as const,
    "description": "бесплатная запись экрана и редактор демо для Windows, macOS и Linux: предложения зумов по движению курсора, сглаживание, оформление кадра, таймлайн и расширения. В репозитории сейчас заявлена AGPL-3.0; LICENSE.md дополнительно содержит условия об имени и атрибуции. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-clipchat",
    "name": "ClipChat",
    "url": "https://clipchat.ai/",
    "kind": "link" as const,
    "description": "принимает готовый трек, анализирует его секции и готовит раскадровку и AI-клип; бесплатный режим ограничен планом сцен и коротким стартовым рендером, полный клип платный, базовый вывод 480p. Публичные страницы показывают разные цены, поэтому итог проверять в checkout. Проверено 2 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-grok-imagine",
    "name": "Grok Imagine",
    "url": "https://grok.com/imagine",
    "kind": "link" as const,
    "description": "создание изображений и коротких видео. Доступ в приложении зависит от аккаунта, подписки и текущих квот; безлимитное бесплатное видео не заявляется. API оплачивается отдельно по модели, длительности и качеству результата. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-google-flow",
    "name": "Google Flow",
    "url": "https://flow.google.com/",
    "kind": "link" as const,
    "description": "создание и редактирование видео; бесплатные/стартовые квоты и платные лимиты зависят от страны, возраста и аккаунта. Перед работой проверьте доступ и расход кредитов на выбранную модель. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-kling-ai",
    "name": "Kling AI",
    "url": "https://kling.ai/",
    "kind": "link" as const,
    "description": "генерация видео и изображений. Есть бесплатный доступ с ограничениями и платные планы; ежедневные бонусы и доступные модели могут меняться. Не считать бонусные кредиты постоянной бесплатной квотой. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-vidu",
    "name": "Vidu",
    "url": "https://www.vidu.com/",
    "kind": "link" as const,
    "description": "генерация видео с сохранением объектов и персонажей. Есть стартовые пробные кредиты; платные планы и API имеют отдельные условия. Тарифы приложения, тарифы API. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-qwen-chat",
    "name": "Qwen Chat",
    "url": "https://qwen.ai/qwenchat",
    "kind": "link" as const,
    "description": "создание видео непосредственно внутри ИИ-чата; лимиты меняются. Бесплатность и квоты зависят от функции; постоянный бесплатный видеогенератор не гарантируется.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-item-2",
    "name": "Шедеврум",
    "url": "https://shedevrum.ai/",
    "kind": "link" as const,
    "description": "работа с русскими запросами и бесплатная генерация; коммерческие права проверять отдельно. При проверке главная страница требовала входа; доступ аккаунта и коммерческие права отдельно не тестировались.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание видео и запись экрана"
  },
  {
    "id": "cat-mixkit",
    "name": "Mixkit",
    "url": "https://mixkit.co/",
    "kind": "link" as const,
    "description": "стоковое видео, музыка, звуковые эффекты и шаблоны монтажа для Premiere Pro, After Effects, Final Cut Pro и DaVinci Resolve. Полезен для перебивок, фонов, переходов, титров и озвучивания действий.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Монтаж видео: материалы, цвет и графика"
  },
  {
    "id": "cat-freshluts",
    "name": "FreshLUTs",
    "url": "https://freshluts.com/",
    "kind": "link" as const,
    "description": "библиотека LUT для цветовой обработки видео: подбор по gamma, оттенку, яркости и стилю, включая Rec.709, Sony S-Log, Canon C-Log и Panasonic V-Log. Полезна для согласования цвета кадров и поиска художественного образа; LUT нужно подбирать под исходный материал.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Монтаж видео: материалы, цвет и графика"
  },
  {
    "id": "cat-lottiefiles",
    "name": "LottieFiles — бесплатные анимации",
    "url": "https://lottiefiles.com/free-animations",
    "kind": "link" as const,
    "description": "стрелки, галочки, загрузчики, конфетти и другая графика для роликов, сайтов и приложений; есть Lottie JSON/dotLottie и инструменты экспорта. Публичные Free-анимации под Lottie Simple License допускают коммерческое использование без обязательной атрибуции.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Монтаж видео: материалы, цвет и графика"
  },
  {
    "id": "cat-qwen3-tts-base-voicedesign",
    "name": "Qwen3-TTS — Base и VoiceDesign",
    "url": "https://github.com/QwenLM/Qwen3-TTS",
    "kind": "project" as const,
    "description": "локальная озвучка на русском и других языках: Base 1.7B переносит голос из образца, VoiceDesign 1.7B создаёт голос по описанию. Код и эти веса — Apache-2.0; нужны вычислительные ресурсы. Это модели речи для видеопроизводства; кадры ролика собираются отдельно. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-edge-tts-python",
    "name": "edge-tts — Python",
    "url": "https://github.com/rany2/edge-tts",
    "kind": "project" as const,
    "description": "озвучка через онлайн-сервис чтения Microsoft Edge, в том числе голоса ru-RU-SvetlanaNeural и ru-RU-DmitryNeural. Клиент работает без API-ключа; основной код LGPLv3, отдельный модуль MIT. Веса не скачиваются, текст передаётся Microsoft.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-msedge-tts-node-js",
    "name": "msedge-tts — Node.js",
    "url": "https://github.com/Migushthe2nd/MsEdgeTTS",
    "kind": "project" as const,
    "description": "MIT-клиент Edge Read Aloud для Node.js: озвучка текста и поток аудио. Подходит к сборке видео на JavaScript; использовался для черновой речи. Сам клиент бесплатный, но требует доступного онлайн-сервиса Microsoft и соблюдения его условий. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-ffmpeg",
    "name": "FFmpeg",
    "url": "https://github.com/FFmpeg/FFmpeg",
    "kind": "project" as const,
    "description": "локальная сборка MP4 из кадров, монтаж, субтитры, изменение громкости и приглушение музыки под речью; ffprobe проверяет параметры медиа. Бесплатный код, LGPL/GPL зависят от состава сборки. Это инструмент обработки видео, без генеративной модели и платы за каждый экспорт.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-pillow",
    "name": "Pillow",
    "url": "https://github.com/python-pillow/Pillow",
    "kind": "project" as const,
    "description": "бесплатная библиотека Python для рисования текста, графиков, изображений и контрольных листов кадров. Подходит для программной анимации с последующим экспортом FFmpeg; в расчётах можно использовать NumPy. Лицензия HPND; шрифты и исходные изображения имеют собственные условия.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-openvoice-v2",
    "name": "OpenVoice V2",
    "url": "https://github.com/myshell-ai/OpenVoice",
    "kind": "project" as const,
    "description": "перенос тембра голоса и преобразование готовой речи; веса V2, код и модель MIT. Русский не входит в шесть нативно поддерживаемых языков V2: качество зависит и от исходной озвучки. CPU-преобразование проверялось, но эта связка не прошла отбор для итоговой русской озвучки.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-piper",
    "name": "Piper — локальная озвучка",
    "url": "https://github.com/OHF-Voice/piper1-gpl",
    "kind": "project" as const,
    "description": "локальный синтез речи, подходящий в том числе для CPU. Актуальный движок GPL-3.0, у голосов отдельные лицензии; русский Denis medium обучен на датасете CC0. Испытанная русская дорожка не прошла проверку разборчивости — перед озвучкой рекламы нужен свой тест. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-wavmark",
    "name": "WavMark",
    "url": "https://github.com/wavmark/wavmark",
    "kind": "project" as const,
    "description": "MIT-инструмент встраивания и распознавания цифрового водяного знака в аудио; веса M4869/WavMark. Использовался в цепочке OpenVoice. Это маркировка звука, а не синтезатор голоса; сохранность метки после монтажа нужно проверять. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-parselmouth-praat-python",
    "name": "Parselmouth — Praat для Python",
    "url": "https://github.com/YannickJadoul/Parselmouth",
    "kind": "project" as const,
    "description": "GPL-3.0-интерфейс к Praat: анализ высоты тона, интенсивности и обработка речи. Полезен для измерения интонации и экспериментов с озвучкой; генеративных весов нет. Ручная правка высоты может испортить естественность и требует прослушивания. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Reels: озвучка, модели и сборка видео кодом"
  },
  {
    "id": "cat-suno",
    "name": "Suno",
    "url": "https://suno.com/",
    "kind": "link" as const,
    "description": "генерация музыки из текста и аудио. Бесплатный план ограничен кредитами и не даёт коммерческих прав. Скачивания также ограничены; коммерческое использование регулируется платным планом и текущими условиями. Тарифы, условия скачиваний. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание музыки и выпуск треков"
  },
  {
    "id": "cat-freshtunes",
    "name": "FreshTunes",
    "url": "https://freshtunes.com/pricing",
    "kind": "link" as const,
    "description": "дистрибуция музыки: бесплатный план для одного артиста, Pro для расширенных возможностей. На бесплатном плане комиссии по Content ID, UGC и авторским роялти составляют 20%; это не бесплатность всех денежных операций. Сроки модерации и выплат зависят от тарифа. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Создание музыки и выпуск треков"
  },
  {
    "id": "cat-grok-imagine-image-2-0",
    "name": "Grok Imagine Image 2.0 — официальный анонс",
    "url": "https://x.ai/news/grok-imagine-image-2",
    "kind": "link" as const,
    "description": "облачная генерация и редактирование изображений: выделение области, удаление фона с прозрачностью, до пяти входных изображений и smart resize. Работает в Quality Mode на Grok Imagine; доступ и квоты зависят от условий сервиса, открытые локальные веса не представлены в анонсе.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Генерация и редактирование изображений"
  },
  {
    "id": "cat-qwen-image-2-1",
    "name": "Qwen-Image 2.1",
    "url": "https://huggingface.co/Qwen/Qwen-Image-2.1",
    "kind": "link" as const,
    "description": "единая локальная модель для генерации и редактирования растровых изображений: нативное разрешение 2K, до десяти референсов и настоящий RGBA с прозрачностью. Официально поддерживаются Diffusers, ComfyUI и локальный API через vLLM-Omni.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Генерация и редактирование изображений"
  },
  {
    "id": "cat-arrow-2-quiverai",
    "name": "Arrow 2 — QuiverAI",
    "url": "https://quiver.ai/models/",
    "kind": "link" as const,
    "description": "облачная модель для генерации, редактирования, векторизации и микроанимации настоящего редактируемого SVG; до 14 референсов. arrow-2 подходит для большинства задач, arrow-2-telos — для сложной геометрии, плотных иллюстраций и технических схем.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Генерация и редактирование изображений"
  },
  {
    "id": "cat-ollama",
    "name": "Ollama — выбор видеокарты",
    "url": "https://docs.ollama.com/gpu#gpu-selection",
    "kind": "link" as const,
    "description": "при нескольких NVIDIA GPU можно ограничить Ollama выбранной картой через CUDA_VISIBLE_DEVICES; UUID из nvidia-smi -L надёжнее порядкового номера. Позволяет выделить одну карту моделям, а другую оставить графическим приложениям. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Оборудование для локальных нейросетей"
  },
  {
    "id": "cat-aorus-rtx-5060-ti-ai-box",
    "name": "AORUS RTX 5060 Ti AI BOX",
    "url": "https://www.gigabyte.com/Graphics-Card/GV-N506TIXEB-16GD",
    "kind": "link" as const,
    "description": "внешняя видеокарта с 16 ГБ GDDR7 и Thunderbolt 5 для совместимых ноутбуков и ПК. Обычного USB-C недостаточно; поддержка внешних GPU через USB4 зависит от конкретного компьютера. В системных требованиях указана Windows 11 25H2 или новее.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Оборудование для локальных нейросетей"
  },
  {
    "id": "cat-qwen3-8-2-4t-a95b",
    "name": "Qwen3.8-2.4T-A95B",
    "url": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B",
    "kind": "link" as const,
    "description": "опубликованные веса модели Alibaba: 2,4 трлн параметров всего, 95 млрд активных; нативный контекст 262 144 токена с расширением до 1 010 000. Открытый checkpoint работает только с текстом и обязательным thinking; облачная Qwen3.8-Max добавляет vision и другие функции.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-ministral-3-3b-ollama",
    "name": "Ministral 3 3B в Ollama",
    "url": "https://ollama.com/library/ministral-3:3b",
    "kind": "link" as const,
    "description": "компактная модель Mistral для текста и изображений, с поддержкой JSON и вызова инструментов; загрузка Q4_K_M — 3,0 ГБ. Кандидат для локального извлечения полей документов; Apache-2.0. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-phi-4-mini-ollama",
    "name": "Phi-4 Mini в Ollama",
    "url": "https://ollama.com/library/phi4-mini",
    "kind": "link" as const,
    "description": "текстовая модель Microsoft на 3,8 млрд параметров для ограниченных вычислительных ресурсов; загрузка — 2,5 ГБ. В официальной карточке русский указан среди поддерживаемых языков; лицензия MIT. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-gemma-3-4b-ollama",
    "name": "Gemma 3 4B в Ollama",
    "url": "https://ollama.com/library/gemma3:4b",
    "kind": "link" as const,
    "description": "модель Google для текста и изображений; загрузка Q4_K_M — 3,3 ГБ. Кандидат для разбора изображений документов и работы с извлечённым текстом; действуют Gemma Terms of Use. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-llama-3-2-3b-ollama",
    "name": "Llama 3.2 3B в Ollama",
    "url": "https://ollama.com/library/llama3.2:3b",
    "kind": "link" as const,
    "description": "компактная текстовая модель Meta для инструкций, извлечения знаний и суммаризации; загрузка Q4_K_M — 2,0 ГБ. Русский не входит в восемь официально поддерживаемых языков; Llama 3.2 Community License. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-granite-4-3b-ollama",
    "name": "Granite 4 3B в Ollama",
    "url": "https://ollama.com/library/granite4:3b",
    "kind": "link" as const,
    "description": "текстовая модель IBM для извлечения данных, классификации и бизнес-приложений; загрузка Q4_K_M — 2,1 ГБ. Русский отсутствует в официальном списке поддерживаемых языков; Apache-2.0. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-lfm2-5-8b-a1b-ollama",
    "name": "LFM2.5 8B-A1B в Ollama",
    "url": "https://ollama.com/library/lfm2.5",
    "kind": "link" as const,
    "description": "модель Liquid AI с акцентом на скорость локального выполнения, инструменты и структурированный вывод; загрузка — 5,2 ГБ. По карточке разработчика, содержит 8,3 млрд параметров всего и 1,5 млрд активных; русский не входит в заявленные десять языков.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-kimi-k3-ollama",
    "name": "Kimi K3 в Ollama",
    "url": "https://ollama.com/library/kimi-k3",
    "kind": "link" as const,
    "description": "модель Moonshot для кода, анализа и мультимодальных агентных задач на 2,8 трлн параметров. В каталоге доступен только облачный тег kimi-k3:cloud: это удалённое выполнение с оплатой по токенам, а не локальная модель для видеокарты с 8 ГБ. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-qwen3-4b-ollama",
    "name": "Qwen3 4B в Ollama",
    "url": "https://ollama.com/library/qwen3:4b",
    "kind": "link" as const,
    "description": "компактная текстовая модель, кандидат для извлечения полей и классификации документов; загрузка Q4_K_M — 2,5 ГБ. Qwen3 1.7B занимает 1,4 ГБ и подходит для проверки более лёгкого варианта на простых задачах. Apache-2.0; скорость и точность нужно сравнивать на своих документах.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-qwen3-5-2b-ollama",
    "name": "Qwen3.5 2B в Ollama",
    "url": "https://ollama.com/library/qwen3.5:2b",
    "kind": "link" as const,
    "description": "локальная модель для текста и изображений, загрузка Q8_0 — 2,7 ГБ; вариант 4B в Q4_K_M — 3,4 ГБ. Apache-2.0. Размер загрузки не равен полному расходу VRAM: дополнительно нужны память контекста и рабочие буферы. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-ollama-gpu",
    "name": "Ollama: диагностика загрузки на GPU",
    "url": "https://docs.ollama.com/faq#how-can-i-tell-if-my-model-was-loaded-onto-the-gpu",
    "kind": "link" as const,
    "description": "команда ollama ps показывает размещение модели в GPU/CPU; управление рассуждениями позволяет отключить thinking у поддерживающих это моделей через think: false в API. Скрытие текста рассуждений само по себе не отключает их генерацию. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-kimi-k2-5",
    "name": "Kimi K2.5 — официальная карточка",
    "url": "https://huggingface.co/moonshotai/Kimi-K2.5",
    "kind": "link" as const,
    "description": "модель Moonshot AI для текста, изображений, кода и агентных задач, 1 трлн параметров всего и 32 млрд активных; для быстрого локального запуска на видеокарте с 8 ГБ не подходит. Modified MIT; в каталоге Ollama отмечена как снятая с обслуживания 31 июля 2026 года. Проверено 20 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-lm-studio",
    "name": "LM Studio",
    "url": "https://lmstudio.ai/",
    "kind": "link" as const,
    "description": "бесплатное для дома и работы приложение для локального запуска моделей в форматах GGUF и MLX; после загрузки модели чат и локальный API могут работать полностью офлайн. Для Windows нужен процессор с AVX2, а фактические требования к RAM и VRAM зависят от размера модели и контекста.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-qwen3-8-27b",
    "name": "Qwen3.8-27B — официальный релиз",
    "url": "https://huggingface.co/Qwen/Qwen3.8-27B",
    "kind": "link" as const,
    "description": "открытая мультимодальная модель Alibaba на 27 млрд параметров с нативным контекстом 262 тыс. токенов и лицензией Apache-2.0.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-qwen3-8-27b-uncensored-gguf",
    "name": "Qwen3.8-27B-Uncensored-GGUF",
    "url": "https://huggingface.co/JonathanColetti/Qwen3.8-27B-Uncensored-GGUF",
    "kind": "link" as const,
    "description": "сторонняя, неофициальная версия Qwen3.8-27B с существенно уменьшенным, но не полностью удалённым поведением отказа; файл Q4_K_M занимает 16,8 ГБ.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-opencode-lm-studio",
    "name": "OpenCode: подключение LM Studio",
    "url": "https://opencode.ai/docs/providers/#lm-studio",
    "kind": "link" as const,
    "description": "официальная схема подключения локальной модели через OpenAI-совместимый API. Перед агентной работой обязательно настройте permissions: по умолчанию большинство действий разрешено, поэтому опасные команды, внешние каталоги, публикацию кода и сетевые операции следует переводить в режим запроса или зап",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-sakana-chat",
    "name": "Sakana Chat",
    "url": "https://chat.sakana.ai/",
    "kind": "link" as const,
    "description": "бесплатный японский чат с поиском в интернете; доступ ограничен Японией. Региональные ограничения и доступ аккаунта не проверялись входом в сервис.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-plamo",
    "name": "PLaMo",
    "url": "https://plamo.preferredai.jp/",
    "kind": "link" as const,
    "description": "японские языковые модели и инструменты перевода. Демо требует авторизации; актуальная бесплатная квота без входа не подтверждена. Условия API, демо и локальных моделей следует проверять отдельно. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-rinna-models",
    "name": "rinna models",
    "url": "https://huggingface.co/rinna/models",
    "kind": "link" as const,
    "description": "карточки японских моделей для самостоятельного запуска. Веса доступны у разработчика, но лицензии различаются между моделями; проверьте карточку выбранной модели и требования к оборудованию. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-line-works-ainote",
    "name": "LINE WORKS AiNote",
    "url": "https://line-works.com/ainote/",
    "kind": "link" as const,
    "description": "расшифровка и конспектирование встреч для японского рынка. Есть коммерческие планы и пробные/ограниченные предложения; актуальные квоты и региональная доступность требуют уточнения на сайте. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Локальные модели и ИИ-сервисы"
  },
  {
    "id": "cat-firecrawl",
    "name": "Firecrawl",
    "url": "https://www.firecrawl.dev/",
    "kind": "link" as const,
    "description": "поиск, обход и извлечение страниц в Markdown, HTML или структурированные данные через API и MCP. Бесплатный тариф без банковской карты — 1 000 кредитов в месяц: до 1 000 базовых страниц или 500 поисковых запросов, два одновременных запроса; сложные режимы могут расходовать больше. Тарифы.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачный поиск и извлечение данных с сайтов"
  },
  {
    "id": "cat-jina-reader",
    "name": "Jina Reader",
    "url": "https://jina.ai/reader/",
    "kind": "link" as const,
    "description": "преобразует публичные страницы в текст для моделей. Доступ без ключа и пробные токены ограничены; платные API и коммерческая лицензия на самостоятельный запуск моделей — разные продукты. Точный лимит зависит от endpoint и типа ключа; проверяйте текущую таблицу на странице сервиса.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачный поиск и извлечение данных с сайтов"
  },
  {
    "id": "cat-tavily",
    "name": "Tavily",
    "url": "https://www.tavily.com/",
    "kind": "link" as const,
    "description": "поиск и извлечение данных для ИИ-агентов. Бесплатный тариф включает 1 000 API-кредитов в месяц без банковской карты; стоимость запроса зависит от операции. Тарифы. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачный поиск и извлечение данных с сайтов"
  },
  {
    "id": "cat-apify",
    "name": "Apify",
    "url": "https://apify.com/",
    "kind": "link" as const,
    "description": "платформа парсеров и автоматизаций. Free включает $5 платформенного использования в месяц без карты; конкретные Actors и прокси расходуют этот баланс по своим ставкам. Тарифы. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачный поиск и извлечение данных с сайтов"
  },
  {
    "id": "cat-browse-ai",
    "name": "Browse AI",
    "url": "https://www.browse.ai/",
    "kind": "link" as const,
    "description": "no-code парсер и мониторинг сайтов. Бесплатный план: 50 кредитов в месяц, два домена и неограниченное число роботов; сложные сайты могут расходовать больше кредитов. Условия. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачный поиск и извлечение данных с сайтов"
  },
  {
    "id": "cat-mirofish",
    "name": "MiroFish",
    "url": "https://github.com/666ghj/MiroFish",
    "kind": "project" as const,
    "description": "строит граф по документам, создаёт персонажей и моделирует их взаимодействие в средах Twitter/Reddit; полезен для поиска возражений и сценариев реакции на оффер. Вход — PDF/MD/TXT и описание задачи; автоматический разбор лендинга по URL не подтверждён.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Маркетинговые гипотезы и симуляция аудитории"
  },
  {
    "id": "cat-posthog",
    "name": "PostHog",
    "url": "https://posthog.com/product-analytics",
    "kind": "link" as const,
    "description": "аналитика событий, воронок и удержания пользователей, записи сессий, feature flags и эксперименты; поддерживает запросы из Codex через MCP. Постоянный бесплатный тариф без карты: один проект, 1 млн событий, 5 000 записей сессий и 1 млн запросов feature flags в месяц.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Продуктовая аналитика и мониторинг"
  },
  {
    "id": "cat-datadog",
    "name": "Datadog",
    "url": "https://www.datadoghq.com/",
    "kind": "link" as const,
    "description": "мониторинг серверов, приложений, логов и угроз безопасности. Cloud SIEM анализирует подключённые логи и обнаруживает подозрительные события; другие security-модули имеют отдельные функции и оплату.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Продуктовая аналитика и мониторинг"
  },
  {
    "id": "cat-oracle-cloud-always-free",
    "name": "Oracle Cloud Always Free",
    "url": "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm",
    "kind": "link" as const,
    "description": "бессрочная бесплатная квота в домашнем регионе: по актуальной документации до 2 ARM OCPU и 12 ГБ RAM суммарно, 200 ГБ блочных дисков и 10 ТБ исходящего трафика в месяц. Старые публикации про 4 OCPU и 24 ГБ устарели.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачные серверы: бесплатные квоты и стартовые гранты"
  },
  {
    "id": "cat-yandex-cloud",
    "name": "Yandex Cloud — стартовый грант",
    "url": "https://yandex.cloud/ru/docs/getting-started/usage-grant",
    "kind": "link" as const,
    "description": "новым физлицам и бизнес-аккаунтам из РФ дают от 4 000 ₽ на 60 дней при привязке карты во время создания первого платежного аккаунта; это временный грант, а не постоянная бесплатная виртуальная машина. Проверено 27 августа 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачные серверы: бесплатные квоты и стартовые гранты"
  },
  {
    "id": "cat-yandex-cloud-boost",
    "name": "Yandex Cloud Boost",
    "url": "https://yandex.cloud/ru/cloud-boost",
    "kind": "link" as const,
    "description": "программа для новых продуктовых IT-компаний с MVP: 50 000 ₽ на шесть месяцев на уровне Start и до 1 млн ₽ на два месяца для миграции; участвуют только ИП и юрлица, физлица не подходят. На Compute Cloud и ряд инфраструктурных сервисов можно потратить только четверть гранта.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачные серверы: бесплатные квоты и стартовые гранты"
  },
  {
    "id": "cat-cloud-ru-evolution-free-tier",
    "name": "Cloud.ru Evolution Free Tier",
    "url": "https://cloud.ru/docs/virtual-machines/ug/topics/overview__free-tier",
    "kind": "link" as const,
    "description": "существующим старым аккаунтам доступна бессрочная ВМ 2 vCPU, 4 ГБ RAM и 30 ГБ SSD NVMe, но аккаунты, зарегистрированные после 30 июня 2026 года, новую бесплатную ВМ создать не могут; публичный IP оплачивается отдельно.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачные серверы: бесплатные квоты и стартовые гранты"
  },
  {
    "id": "cat-mws-cloud-platform",
    "name": "MWS Cloud Platform — приветственный грант",
    "url": "https://mws.ru/docs/cloud-platform/billing/general/welcome-grant.html",
    "kind": "link" as const,
    "description": "после первого пополнения от 500 ₽ начисляет 3 000 бонусов физлицам либо 10 000 ИП и юрлицам; бонусы действуют три календарных месяца и подходят для Compute, дисков и других облачных сервисов, кроме CDN. Проверено 27 августа 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Облачные серверы: бесплатные квоты и стартовые гранты"
  },
  {
    "id": "cat-google-search-console-mcp-aminforou",
    "name": "Google Search Console MCP — AminForou",
    "url": "https://github.com/AminForou/mcp-gsc",
    "kind": "project" as const,
    "description": "одна из открытых реализаций GSC MCP: запросы, страницы, клики, показы, CTR, средние позиции и проверка индексации для AI-ассистента. MIT; нужны доступ к своему ресурсу Search Console и Google API.",
    "commands": [
      {
        "command": "/full",
        "description": "/path/to/client_secrets.json\""
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "SEO и видимость в ИИ-поиске"
  },
  {
    "id": "cat-openseo",
    "name": "OpenSEO",
    "url": "https://github.com/every-app/open-seo",
    "kind": "project" as const,
    "description": "MIT-приложение для семантики, позиций, конкурентов, ссылок и аудита. MCP подключает SEO-данные к совместимым агентам и уже включает работу с Google Search Console. Облако: $10/месяц с $10 использования, проба $0,50; примерно $0,05 относится к поиску ключевых слов, другие операции стоят иначе.",
    "commands": [
      {
        "command": "/simple-issue-description",
        "description": "which helps."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "SEO и видимость в ИИ-поиске"
  },
  {
    "id": "cat-item-3",
    "name": "Яндекс.Директ — справка и база для навыка",
    "url": "https://yandex.ru/support/direct/ru/",
    "kind": "link" as const,
    "description": "первичный источник по кампаниям, стратегиям, таргетингам, объявлениям и аналитике Директа. Справка Метрики — цели, отчёты, атрибуция и веб-аналитика.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Яндекс.Директ и контекстная реклама"
  },
  {
    "id": "cat-chatgpt-work-codex",
    "name": "Модели в ChatGPT Work и Codex",
    "url": "https://learn.chatgpt.com/docs/models",
    "kind": "link" as const,
    "description": "выбор GPT-6.1 Sol, Astra и Luna, уровней рассуждения и поддерживаемых клиентов. GPT-6.1 Sol доступна в Work/Codex по мере развёртывания, а не в обычном Chat. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-muse-code-meta",
    "name": "Muse Code — Meta",
    "url": "https://dev.meta.ai/docs/muse-code",
    "kind": "link" as const,
    "description": "агент для терминала и CI на Muse Spark: работа с исходниками, командами, подагентами и workflows. Доступ к модели — через аккаунт или API с отдельной оплатой. Поддерживает Windows, macOS и Linux; workflows доступны не во всех сборках, voice input и session messaging на Windows отсутствуют.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-context7-upstash",
    "name": "Context7 — Upstash",
    "url": "https://github.com/upstash/context7",
    "kind": "project" as const,
    "description": "документация и примеры для конкретных версий библиотек через MCP или CLI с навыками. Снижает риск использования устаревших API, но не гарантирует отсутствие ошибок модели.",
    "commands": [
      {
        "command": "/login",
        "description": ". use context7"
      },
      {
        "command": "/supabase",
        "description": "/supabase for API and docs."
      },
      {
        "command": "/mongodb",
        "description": ", `/vercel/next.js`)."
      },
      {
        "command": "/vercel",
        "description": ")."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-omniroute",
    "name": "OmniRoute",
    "url": "https://github.com/diegosouzapw/OmniRoute",
    "kind": "project" as const,
    "description": "MIT-шлюз для Claude Code, Codex и других клиентов: маршрутизация запросов, переключение моделей и fallback между сотнями интеграций. Вероятное исправление «OmniRoll» из расшифровки.",
    "commands": [
      {
        "command": "/v1",
        "description": "API, along with your paid keys and any custom OpenAI-compatible or Anthropic endpoint. It picks a route for each request and moves to the next provider when one hits its limit. It tracks every quota, so you know what is "
      },
      {
        "command": "/dashboard",
        "description": "/free-tiers.\"/>"
      },
      {
        "command": "/combo",
        "description": "/skill /memory)"
      },
      {
        "command": "/skill",
        "description": "/memory)"
      },
      {
        "command": "/memory",
        "description": ")"
      },
      {
        "command": "/a2a",
        "description": "`                | JSON-RPC 2.0 tasks, synchronous or streamed over SSE, across 6 skills         |"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-graffiti-amazopic",
    "name": "Graffiti — amazopic",
    "url": "https://github.com/amazopic/graffiti",
    "kind": "project" as const,
    "description": "локальная структурная карта кода и запросы через CLI/MCP: связи файлов, функций и вызовов, семь поддерживаемых языков. Сам граф строится без LLM/API; экономия контекста зависит от проекта, карту нужно обновлять.",
    "commands": [
      {
        "command": "/carts",
        "description": "/{}\"   # who breaks if this changes?"
      },
      {
        "command": "/map",
        "description": ".json    # each service's published map"
      },
      {
        "command": "/orders",
        "description": "/{id}\" }],"
      },
      {
        "command": "/system-walkthrough",
        "description": ">"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-grok-bot",
    "name": "Grok Bot — официальный обзор",
    "url": "https://docs.x.ai/grok-bot/overview",
    "kind": "link" as const,
    "description": "постоянные ИИ-помощники с облачным компьютером, браузером, файлами и терминалом; подходят для исследования, воспроизведения ошибок на тестовом стенде и подготовки проверяемых результатов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-telegram-dictator",
    "name": "Telegram Dictator",
    "url": "https://macos.telegram.org/dictator/",
    "kind": "link" as const,
    "description": "Персональный помощник с поиском по разрешённым чатам и подключением MCP. Нужен Mac с Apple silicon и macOS 14 или новее. Запросы к облачной модели получает её провайдер. Настройка. Проверено 13 декабря 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-yandex-ai-studio-telegram",
    "name": "Yandex AI Studio — публикация агента в Telegram",
    "url": "https://aistudio.yandex.ru/ru/docs/ai-studio/operations/agents/publish-agent-telegram",
    "kind": "link" as const,
    "description": "Облачный агент с инструментами MCP работает через бота без Mac. По умолчанию бот отвечает всем. До подключения CRM ограничьте доступ. Вызовы модели тарифицируются. Проверено 13 декабря 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-24-mcp",
    "name": "Битрикс24 — официальный MCP для внешних ИИ-агентов",
    "url": "https://helpdesk.bitrix24.ru/open/26952788/",
    "kind": "link" as const,
    "description": "Инструкция для администратора и сотрудника по подключению через OAuth или токен. Для порталов .ru нужна подписка BitrixGPT + Маркетплейс. Список операций проверьте в подключённом клиенте. Проверено 13 декабря 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-amocrm",
    "name": "amoCRM — авторизация для интеграций",
    "url": "https://www.amocrm.ru/developers/content/oauth/step-by-step",
    "kind": "link" as const,
    "description": "Как подключить собственный сервис к API v4 для работы с контактами, сделками и задачами. Токены храните вне переписки. Проверено 13 декабря 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-openai-devday-2026",
    "name": "OpenAI DevDay 2026 — официальный обзор",
    "url": "https://learn.chatgpt.com/docs/whats-new/devday-2026",
    "kind": "link" as const,
    "description": "анонсы от 29 сентября 2026 года с переходами к настройке dots, Work, Space, Codex Cloud и плагинов. Анонс не гарантирует немедленный доступ: функции зависят от тарифа, региона, версии клиента и настроек рабочего пространства. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-dots",
    "name": "Dots — постоянный облачный агент",
    "url": "https://learn.chatgpt.com/docs/dots",
    "kind": "link" as const,
    "description": "агент со своим облачным компьютером и браузером; приложения подключаются отдельно. Постепенный доступ для Pro 100/200/500 у пользователей старше 18 лет вне ЕЭЗ, Великобритании и Швейцарии, а также Business Premium и Enterprise; в Enterprise требуется включение администратором.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-fast-astra-ultrafast",
    "name": "Fast и Astra Ultrafast: скорость и расход лимита",
    "url": "https://learn.chatgpt.com/docs/agent-configuration/speed",
    "kind": "link" as const,
    "description": "Ultrafast генерирует токены до восьми раз быстрее Standard; это не ускорение всей задачи в восемь раз. В Codex/Work нужен Pro $500 или подходящий Enterprise/Edu; включённая квота расходуется в 8 раз быстрее, платные кредиты — в 6 раз. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-codex-cloud",
    "name": "Codex Cloud — облачные окружения",
    "url": "https://learn.chatgpt.com/docs/environments/cloud-environments",
    "kind": "link" as const,
    "description": "настройка репозиториев, зависимостей и инструментов для задач, продолжающихся при спящем компьютере. Запуск через Work in > Cloud с опубликованным окружением; локальная задача сама в облако не переносится. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-plugin-extensions-chatgpt",
    "name": "Plugin Extensions — интерфейсы внутри ChatGPT",
    "url": "https://developers.openai.com/plugins/build/extensions",
    "kind": "link" as const,
    "description": "разработка панелей, представлений файлов и элементов интерфейса поверх MCP-плагина. Упоминания в поле ввода поддерживаются только настольным клиентом; веб-расширения для Free и Go ещё заявлены как coming soon. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-chatgpt-space",
    "name": "ChatGPT Space — страницы и совместная работа",
    "url": "https://learn.chatgpt.com/docs/space",
    "kind": "link" as const,
    "description": "общее место для страниц, файлов и материалов команды; редактирование с ChatGPT и доступ для соавторов. Нужен аккаунт с включённой Space; права исходных подключённых файлов сохраняются отдельно. Проверено 2 октября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-codex-2",
    "name": "Codex: подключение провайдеров",
    "url": "https://developers.openai.com/codex/config-advanced",
    "kind": "link" as const,
    "description": "официальная документация по пользовательскому config.toml, внешним API и локальным моделям. Другой провайдер использует собственные квоты и условия; это не сброс лимита подписки ChatGPT.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-deepseek-harness",
    "name": "DeepSeek Harness",
    "url": "https://github.com/deepseek-ai/deepseek-harness",
    "kind": "project" as const,
    "description": "открытая MIT-платформа ИИ-агента с Web UI, рабочими пространствами, файловыми и PowerShell-инструментами, навыками, плагинами и субагентами.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-deepseek-super-agent-dsh-superagent-prototype",
    "name": "DeepSeek Super-agent — dsh-superagent-prototype",
    "url": "https://github.com/deepseek-ai/dsh-superagent-prototype",
    "kind": "project" as const,
    "description": "MIT-прототип агента для одного GitHub-репозитория: получает разрешённые запросы из GitHub и опционально Feishu, выполняет задачи в отдельных сессиях и может создавать pull request. Это дополнение к DeepSeek Harness; модель подключается отдельно через настроенного провайдера.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Настройка ИИ-агентов"
  },
  {
    "id": "cat-pocket-tts-kyutai",
    "name": "Pocket TTS — Kyutai",
    "url": "https://github.com/kyutai-labs/pocket-tts",
    "kind": "project" as const,
    "description": "локальный синтез речи и клонирование голоса на CPU, 100 млн параметров. Заявленные примерно 6× real-time измерены на MacBook Air M4 и не гарантируются любым процессором. Русский отсутствует в официальном списке языков.",
    "commands": [
      {
        "command": "/pocket-tts",
        "description": "generate --text \"Hello world.\" --voice marius"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-kimi-k3-in-c-fareed-khan",
    "name": "kimi-k3-in-c — Fareed Khan",
    "url": "https://github.com/FareedKhan-dev/kimi-k3-in-c",
    "kind": "project" as const,
    "description": "Apache-2.0-движок CPU-инференса Kimi K3 на C99 со стримингом весов с диска; лицензия модели отдельная. 176 КБ — движок, checkpoint занимает 1,56 ТБ, требуется около 1,7 ТБ свободного диска.",
    "commands": [
      {
        "command": "/k3model",
        "description": "trunk ~/k3trunk --preset laptop \\"
      },
      {
        "command": "/k3trunk",
        "description": "preset laptop \\"
      },
      {
        "command": "/help",
        "description": ", `/reset`, and `/exit`. It prints the complete"
      },
      {
        "command": "/reset",
        "description": ", and `/exit`. It prints the complete"
      },
      {
        "command": "/exit",
        "description": ". It prints the complete"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-onlook",
    "name": "Onlook",
    "url": "https://github.com/onlook-dev/onlook",
    "kind": "project" as const,
    "description": "визуальный редактор исходников Next.js + Tailwind с интерфейсом в духе Figma: перемещение элементов, стили и отступы сохраняются в код. Apache-2.0. Сайт, локальная настройка, самостоятельное размещение.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-desktop-commander-mcp",
    "name": "Desktop Commander MCP",
    "url": "https://github.com/wonderwhy-er/DesktopCommanderMCP",
    "kind": "project" as const,
    "description": "MIT-сервер доступа ИИ к файлам, терминалу и процессам. В текущем Codex эти основные возможности уже доступны. Remote MCP полезен для веб-ассистента без доступа к компьютеру; сервис находится в beta, реализация закрыта, команды и результаты передаются через сервер Desktop Commander.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-strix-usestrix",
    "name": "Strix — usestrix",
    "url": "https://github.com/usestrix/strix",
    "kind": "project" as const,
    "description": "Apache-2.0-инструмент автономного ИИ-пентеста: анализирует исходники, пытается запустить приложение, тестирует веб/API, формирует доказательства и исправления. Нужны Docker и доступ к LLM; облачная платформа и вычисления имеют отдельные условия.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-jev-ultrafast-browser-use",
    "name": "Jev Ultrafast — Browser Use",
    "url": "https://github.com/browser-use/jev-ultrafast",
    "kind": "project" as const,
    "description": "MIT-агент браузера, выбирающий действия по структуре страницы. Требует TypeSafe API и API текстовой модели; бесплатность кода не означает бесплатные вызовы. Поиск Google Flights за 7,1 секунды — демонстрация автора, а не гарантия скорости на всех сайтах; облачная версия предлагается через waitlist.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-compositor",
    "name": "Compositor",
    "url": "https://github.com/robbietilton/Compositor",
    "kind": "project" as const,
    "description": "бесплатный MIT-редактор изображений для macOS 26: слои, маски, кривые, цветокоррекция, ретушь и удаление фона. Для сборки нужен Xcode 26; версия Windows не заявлена. Это молодой проект, полнота совместимости с Photoshop/PSD не подтверждена. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-j-a-r-v-i-s-adewaskar",
    "name": "J.A.R.V.I.S. — adewaskar",
    "url": "https://github.com/adewaskar/jarvis",
    "kind": "project" as const,
    "description": "экспериментальный голосовой интерфейс в стиле Iron Man поверх Claude Code: активация голосом, озвучивание, визуальные панели и подключённые MCP-инструменты. Код MIT; по README требуется действующий доступ к Claude Code, вычисления идут на серверах Anthropic.",
    "commands": [
      {
        "command": "/health",
        "description": "and picks the best available:"
      },
      {
        "command": "/stt",
        "description": "endpoint."
      },
      {
        "command": "/img",
        "description": "and `/media`, both SSRF-guarded), so hotlink-blocked news"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-utopia-deeplethe",
    "name": "Utopia — DeepLethe",
    "url": "https://github.com/deeplethe/utopia",
    "kind": "project" as const,
    "description": "self-hosted база знаний с поиском по документам, связями между сущностями и историей фактов; Rust + PostgreSQL/pgvector, Apache-2.0. Есть API загрузки и синхронизации и MCP для агентов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-rybbit",
    "name": "Rybbit",
    "url": "https://github.com/rybbit-io/rybbit",
    "kind": "project" as const,
    "description": "открытая веб- и продуктовая аналитика без cookies: UTM, события, цели, воронки и записи сессий. Self-hosted версия под AGPL-3.0 требует собственного сервера и обслуживания; для работы с Яндекс.Директом разумно использовать дополнительно к Метрике. Установка, различия с облаком.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-voicebox",
    "name": "Voicebox",
    "url": "https://github.com/jamiepine/voicebox",
    "kind": "project" as const,
    "description": "локальная открытая студия для клонирования голоса, синтеза речи, расшифровки через Whisper и подключения агентов по MCP; есть готовая версия для Windows. Поддержка зависит от выбранного движка: 50 голосов Kokoro не означают 50 голосов на всех 23 языках.",
    "commands": [
      {
        "command": "/v1",
        "description": "/audio/speech` and `GET /v1/models`, so any OpenAI TTS client works by changing only the base URL"
      },
      {
        "command": "/transcribe",
        "description": "API. Running on MLX (Apple Silicon) or PyTorch (CUDA / ROCm / DirectML / CPU) depending on your platform. NVIDIA Parakeet TDT 0.6B v3 is available as a second engine wherever you pick a transcription model."
      },
      {
        "command": "/speak",
        "description": "` for anything that doesn't speak MCP — ACP, A2A, shell scripts, custom harnesses."
      },
      {
        "command": "/mcp",
        "description": "(Streamable HTTP) + bundled stdio shim binary         |"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-speaches",
    "name": "Speaches",
    "url": "https://github.com/speaches-ai/speaches",
    "kind": "project" as const,
    "description": "самостоятельный сервер распознавания и синтеза речи с совместимым с OpenAI API, потоковой расшифровкой и faster-whisper; подходит как голосовой backend приложения и запускается через Docker. Не публикуйте его порт напрямую в интернете: добавьте авторизацию, ограничение запросов и обратный прокси.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-faster-whisper",
    "name": "faster-whisper",
    "url": "https://github.com/SYSTRAN/faster-whisper",
    "kind": "project" as const,
    "description": "MIT-реализация Whisper на CTranslate2: локальная расшифровка, пословные метки для субтитров и сверка озвучки со сценарием. Для Reels использовались small и large-v3; поддерживаются CPU и GPU. Совпадение текста не подтверждает правильность ударений и естественность речи.",
    "commands": [
      {
        "command": "/cublas",
        "description": "/lib:\" + os.path.dirname(nvidia.cudnn.__path__[0]) + \"/cudnn/lib\")')"
      },
      {
        "command": "/cudnn",
        "description": "/lib\")')"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-coqui-tts-idiap",
    "name": "Coqui TTS — поддерживаемый форк Idiap",
    "url": "https://github.com/idiap/coqui-ai-TTS",
    "kind": "project" as const,
    "description": "библиотека локального синтеза, код MPL-2.0. Покрытие примерно 1100 языков относится к набору отдельных моделей Fairseq, а XTTS-v2 клонирует голос примерно по шести секундам записи и поддерживает 17 языков, включая русский.",
    "commands": [
      {
        "command": "/fairseq",
        "description": "/vits`."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-camofox-browser",
    "name": "camofox-browser",
    "url": "https://github.com/jo-inc/camofox-browser",
    "kind": "project" as const,
    "description": "браузер с программным интерфейсом для ИИ-агентов; необходимо защищать доступ и соблюдать правила сайтов.",
    "commands": [
      {
        "command": "/openapi",
        "description": "](http://localhost:9377/openapi.json) and interactive docs at [`/docs`](http://localhost:9377/docs)"
      },
      {
        "command": "/tabs",
        "description": "/:tabId/extract` with a JSON Schema that maps properties to snapshot refs via `x-ref"
      },
      {
        "command": "/youtube",
        "description": "endpoint. Without it, the endpoint falls back to a slower browser-based method."
      },
      {
        "command": "/plugins",
        "description": "/tools`."
      },
      {
        "command": "/nix",
        "description": "; the executable must come from a Camoufox bundle that includes `properties.json`, `version.json`, and `fontconfig/`."
      },
      {
        "command": "/health",
        "description": "as `503` with `launchState: \"install_error\"` and remediation. Install the browser ahead of time with `npm run fetch-bin` (or `npx camoufox fetch`) when running without network access or with `CAMOFOX_SKIP_DOWNLOAD=1`. Th"
      },
      {
        "command": "/sessions",
        "description": "/:userId/cookies"
      },
      {
        "command": "/report",
        "description": "with `/heartbeat` (e.g. `https://your-relay.example.com/report` -> `https://your-relay.example.com/heartbeat`)."
      },
      {
        "command": "/heartbeat",
        "description": "(e.g. `https://your-relay.example.com/report` -> `https://your-relay.example.com/heartbeat`)."
      },
      {
        "command": "/stats",
        "description": "returns `404`; missing or invalid bearer tokens return `401`."
      },
      {
        "command": "/server",
        "description": ".js`)"
      },
      {
        "command": "/start",
        "description": "Start browser engine"
      },
      {
        "command": "/stop",
        "description": "Stop browser engine"
      },
      {
        "command": "/r",
        "description": ")"
      },
      {
        "command": "/act",
        "description": "wait for the mouse wheel to settle before scrolling the window with `scrollBy` instead | `2500` |"
      },
      {
        "command": "/source",
        "description": "` on the endpoint returns the deployed commit hash and sha256 so you can compare against the repo. The reporter ([`lib/reporter.js` L28-290](lib/reporter.js#L28-L290)) applies paranoid anonymization: private domains are "
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-camoufox",
    "name": "Camoufox",
    "url": "https://github.com/daijro/camoufox",
    "kind": "project" as const,
    "description": "браузер на основе Firefox с защитой от цифрового отпечатка для законной автоматизации и тестирования.",
    "commands": [
      {
        "command": "/dist",
        "description": "/app/dist\" camoucat-builder --target linux --arch x86_64"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-vibe-trading",
    "name": "Vibe-Trading",
    "url": "https://github.com/HKUDS/Vibe-Trading",
    "kind": "project" as const,
    "description": "исследования финансовых рынков и проверка торговых идей; не гарантирует прибыль.",
    "commands": [
      {
        "command": "/resume",
        "description": ". If another global trading halt takes effect while you’re deciding, your confirmation leaves it in place."
      },
      {
        "command": "/desk",
        "description": "replaces `/swarm`. Existing reports remain available. All seats and retries for a step share its budget."
      },
      {
        "command": "/swarm",
        "description": ". Existing reports remain available. All seats and retries for a step share its budget."
      },
      {
        "command": "/alpha-zoo",
        "description": ". |"
      },
      {
        "command": "/paper-trading",
        "description": ". Use `/journal` and `/shadow` in the CLI to review your trades. |"
      },
      {
        "command": "/journal",
        "description": "and `/shadow` in the CLI to review your trades. |"
      },
      {
        "command": "/shadow",
        "description": "in the CLI to review your trades. |"
      },
      {
        "command": "/portfolio",
        "description": "for holdings and proposed allocation changes. [Broker support](#broker-support-at-a-glance) |"
      },
      {
        "command": "/correlation",
        "description": "for market regimes. |"
      },
      {
        "command": "/scheduled",
        "description": ". |"
      },
      {
        "command": "/dcf",
        "description": "to see how a valuation changes with the discount rate and terminal growth. Use `/comps` for peer multiples, or build a linked three-statement model and export the results to Excel. |"
      },
      {
        "command": "/comps",
        "description": "for peer multiples, or build a linked three-statement model and export the results to Excel. |"
      },
      {
        "command": "/help",
        "description": "at the prompt to browse commands or use these shortcuts during research."
      },
      {
        "command": "/history",
        "description": "List saved sessions."
      },
      {
        "command": "/show",
        "description": "Inspect the results of a saved run. |"
      },
      {
        "command": "/pine",
        "description": "Show the run’s existing Pine Script file. |"
      },
      {
        "command": "/runs",
        "description": "/{run_id}` to inspect its results."
      },
      {
        "command": "/sessions",
        "description": "` |"
      },
      {
        "command": "/messages",
        "description": "` |"
      },
      {
        "command": "/events",
        "description": "` |"
      },
      {
        "command": "/mcp-public",
        "description": "(#1178)"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-fincept-terminal",
    "name": "Fincept Terminal",
    "url": "https://github.com/Fincept-Corporation/FinceptTerminal",
    "kind": "project" as const,
    "description": "настольный терминал финансовой аналитики. В README заявлена AGPL-3.0-or-later и отдельная платная Enterprise-редакция, но LICENSE всё ещё содержит коммерческие ограничения и требование отдельной лицензии. Эти источники противоречат друг другу: бесплатность бизнес-использования не подтверждена.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-open-generative-ai",
    "name": "Open Generative AI",
    "url": "https://github.com/Anil-matcha/Open-Generative-AI",
    "kind": "project" as const,
    "description": "единый интерфейс для создания изображений и видео; сторонние модели и программные интерфейсы могут быть платными.",
    "commands": [
      {
        "command": "/mo",
        "description": ""
      },
      {
        "command": "/venv",
        "description": "/bin/python`), click **Save**, then **Check** — it runs `wgp.py --dry-run` on a test task. Each generation runs Wan2GP's headless CLI (`wgp.py --process settings.json`); weights download automatically the first time a mo"
      },
      {
        "command": "/packages",
        "description": "/Vibe-Workflow/packages/workflow-builder: no such file or directory`."
      },
      {
        "command": "/studio",
        "description": ""
      },
      {
        "command": "/result",
        "description": "` until status is `completed"
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-tinacms",
    "name": "TinaCMS",
    "url": "https://github.com/tinacms/tinacms",
    "kind": "project" as const,
    "description": "открытая система управления содержимым с Markdown и визуальным редактированием. Код Apache-2.0; условия облака и хостинга отдельные.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-dioxus",
    "name": "Dioxus",
    "url": "https://github.com/DioxusLabs/dioxus",
    "kind": "project" as const,
    "description": "фреймворк и набор инструментов для создания веб-, настольных и мобильных приложений на Rust. Код доступен бесплатно; Rust-фреймворк, а не самостоятельный язык программирования.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-system-informer",
    "name": "System Informer",
    "url": "https://github.com/winsiderss/systeminformer",
    "kind": "project" as const,
    "description": "диагностика процессов, ресурсов, сети и подозрительного поведения в Windows.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-carriersim",
    "name": "CarrierSIM",
    "url": "https://github.com/ios-bundles/CarrierSIM",
    "kind": "project" as const,
    "description": "экспериментальный скрипт для iOS 27, который без джейлбрейка привязывает SIM по IMSI к встроенному подписанному операторскому профилю и может открыть VoWiFi, EVS и часть 5G-диапазонов.",
    "commands": [
      {
        "command": "/wifi-runs",
        "description": ". Скрипт правила git не меняет."
      },
      {
        "command": "/add-driver",
        "description": "usbaapl64.inf /install` из папки с распакованными файлами. Затем перезагрузите компьютер."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "GitHub-репозитории"
  },
  {
    "id": "cat-fail2ban",
    "name": "Fail2Ban",
    "url": "https://github.com/fail2ban/fail2ban",
    "kind": "project" as const,
    "description": "классическая защита от перебора: читает журналы, обнаруживает повторные неудачные входы и временно блокирует IP через firewall. Подходит как простой вариант для одного VPS. Не заменяет SSH-ключи и отключение парольного входа.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Безопасность VPS и защита от брутфорса"
  },
  {
    "id": "cat-crowdsec",
    "name": "CrowdSec",
    "url": "https://github.com/crowdsecurity/crowdsec",
    "kind": "project" as const,
    "description": "обнаруживает атаки по журналам и использует коллективную репутацию вредоносных IP. Сам движок только принимает решения; для реальной блокировки нужен подходящий firewall bouncer для iptables или nftables.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Безопасность VPS и защита от брутфорса"
  },
  {
    "id": "cat-endlessh-go",
    "name": "endlessh-go",
    "url": "https://github.com/shizunge/endlessh-go",
    "kind": "project" as const,
    "description": "необязательная SSH-ловушка: удерживает автоматических ботов в очень медленном соединении. Это дополнительный honeypot, а не основная защита; перед использованием настоящий SSH нужно безопасно перенести с порта 22 и проверить firewall.",
    "commands": [
      {
        "command": "/health",
        "description": ". (default \"51000\")"
      },
      {
        "command": "/metrics",
        "description": "by default. The port and entry point can be changed via CLI arguments."
      }
    ],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Безопасность VPS и защита от брутфорса"
  },
  {
    "id": "cat-manus",
    "name": "Manus — генератор сайтов",
    "url": "https://manus.im/tools/ai-website-generator",
    "kind": "link" as const,
    "description": "облачный AI-агент для создания сайтов и веб-приложений по описанию; кандидат для прототипов. Есть ограниченные бесплатные кредиты и платные планы, а не безлимитный бесплатный сервис. Официальные условия. Обещание профессионального результата без проверки не подтверждено.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Другие полезные сервисы"
  },
  {
    "id": "cat-ai-sdk-agents",
    "name": "AI SDK Agents",
    "url": "https://www.aisdkagents.com/",
    "kind": "link" as const,
    "description": "готовые блоки для ИИ-чатов, работы с инструментами, документами и согласования действий. Есть бесплатные примеры, полный доступ платный; на дату проверки сайт указывает цену от $149. Вызовы моделей и внешних API оплачиваются отдельно. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Другие полезные сервисы"
  },
  {
    "id": "cat-relic",
    "name": "Relic",
    "url": "https://relic.so/",
    "kind": "link" as const,
    "description": "управление секретами проекта с локальным шифрованием по заявлению разработчика. Free: один проект без совместного доступа и CI/CD; Pro добавляет командную работу и интеграции. Это описание продукта, а не независимая проверка его безопасности. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Другие полезные сервисы"
  },
  {
    "id": "cat-vibecode-moe",
    "name": "vibecode.moe",
    "url": "https://vibecode.moe/",
    "kind": "link" as const,
    "description": "сторонний платный API-шлюз к нескольким моделям с оплатой по токенам. Это посредник, а не официальный тариф OpenAI/Anthropic; условия происхождения моделей, хранения данных и доступности требуют отдельной проверки. Проверено 22 сентября 2026 года.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Другие полезные сервисы"
  },
  {
    "id": "cat-github-radar",
    "name": "GitHub Radar",
    "url": "https://t.me/GitHubRadar",
    "kind": "link" as const,
    "description": "Telegram-подборка новых открытых проектов; перед установкой проверяйте официальный репозиторий, лицензию и активность.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Другие полезные сервисы"
  },
  {
    "id": "cat-codrops-seam-transitions",
    "name": "Codrops Seam Transitions",
    "url": "https://github.com/codrops/SeamTransitions",
    "kind": "project" as const,
    "description": "Исходники переходов между hero и следующим блоком на GSAP, WebGL и Canvas. Для атмосферной дымки смотрите вариант Mist. У GSAP отдельная лицензия.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-codrops-webzibition",
    "name": "Codrops Webzibition",
    "url": "https://tympanus.net/codrops/webzibition/",
    "kind": "link" as const,
    "description": "Готовые сайты для подбора композиции, навигации, скролл-сценария и подачи кейсов.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-codrops-creative-hub",
    "name": "Codrops Creative Hub",
    "url": "https://tympanus.net/codrops/hub/",
    "kind": "link" as const,
    "description": "Поиск эффектов по тегам GSAP, WebGL, Three.js, hover, scroll и page transition. Проверяйте лицензию конкретного демо перед переносом кода.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-dominik-fojcik-bio",
    "name": "Dominik Fojcik — Bio",
    "url": "https://bio.fojcikdominik.com/",
    "kind": "link" as const,
    "description": "Компактное портфолио с фоном на WebGL2, который имитирует движение жидкости. Подходит как идея для первого экрана или страницы автора.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-dominik-fojcik-boring",
    "name": "Dominik Fojcik — BORING",
    "url": "https://immersive-website.fojcikdominik.com/",
    "kind": "link" as const,
    "description": "Эффект «окна в сцену» с трекингом головы на десктопе и реакцией на наклон телефона. Подходит для интерактивной витрины или промо.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-orchestrated",
    "name": "Orchestrated",
    "url": "https://orchestrated.nl/",
    "kind": "link" as const,
    "description": "Скролл ведёт через тёмный ландшафт со светящимися частицами к видео-кейсам. Публичная сборка использует Next.js, WebGL2 и Lenis. Идея для брендового hero, перехода в кейсы или отдельного промо.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-dgfx-kinetic-images",
    "name": "DGFX — Kinetic Images",
    "url": "https://github.com/DGFX/codrops-kinetic-images",
    "kind": "project" as const,
    "description": "Исходники трёх демо Tower, Paper и Spiral на Next.js и React Three Fiber. Подходят для изучения анимированных коллажей на 3D-геометрии. Лицензия репозитория не обнаружена. Демо · Туториал автора на Codrops.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Для веб-дизайнера — интерактивные сайты и эффекты"
  },
  {
    "id": "cat-cloudflare-warp-1-1-1-1-with-warp",
    "name": "Cloudflare WARP / 1.1.1.1 with WARP",
    "url": "https://one.one.one.one/",
    "kind": "link" as const,
    "description": "шифрованный туннель для повседневного подключения на Windows, macOS, Linux, Android и iOS. Для пользователей, которым нужна защита соединения; базовый WARP бесплатный, WARP+ — платный. Страну выбрать нельзя; WARP modes прямо исключает подмену страны.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-1-1-1-1-dns-families",
    "name": "Cloudflare 1.1.1.1 DNS и Families",
    "url": "https://one.one.one.one/dns/",
    "kind": "link" as const,
    "description": "публичный DNS для компьютера, телефона и роутера; есть DNS over HTTPS/TLS и семейная фильтрация. Для домашних пользователей и администраторов небольших сетей. DNS определяет адреса сайтов; смена DNS не туннелирует весь трафик и не меняет страну IP. Настройка и Families.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-free-dns-cdn-ssl-ddos",
    "name": "Cloudflare Free — DNS, CDN, SSL и DDoS",
    "url": "https://www.cloudflare.com/plans/free/",
    "kind": "link" as const,
    "description": "базовое ускорение и защита сайта: авторитетный DNS, CDN, Universal SSL и защита от DDoS. Для владельцев сайтов и разработчиков; домен можно оставить у своего регистратора. Домен и исходный хостинг оплачиваются отдельно.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-email-routing",
    "name": "Cloudflare Email Routing",
    "url": "https://www.cloudflare.com/products/email-routing/",
    "kind": "link" as const,
    "description": "принимать письма на адреса своего домена и пересылать в существующий ящик. Для экспертов, небольших проектов и бизнеса со своим доменом. Домен на DNS Cloudflare; до 200 правил на домен, письмо до 25 MiB. Это переадресация, а не полноценный ящик с исходящей почтой.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-workers",
    "name": "Cloudflare Workers",
    "url": "https://www.cloudflare.com/products/workers/",
    "kind": "link" as const,
    "description": "серверные функции для API, webhook, форм и ботов без отдельного VPS. Для разработчиков и интеграторов небольших проектов. Free: 100 000 запросов в сутки и 10 мс CPU на вызов. Это не постоянно работающий сервер; модели и внешние API оплачиваются отдельно.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-pages",
    "name": "Cloudflare Pages",
    "url": "https://www.cloudflare.com/products/pages/",
    "kind": "link" as const,
    "description": "публиковать лендинги, портфолио, документацию и статические сайты из Git или загрузки файлов. Для дизайнеров, маркетологов и разработчиков. Free: 500 сборок в месяц, до 20 000 файлов, один файл до 25 MiB. Pages Functions используют лимиты Workers. Собственный домен приобретается отдельно.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-d1",
    "name": "Cloudflare D1",
    "url": "https://developers.cloudflare.com/d1/",
    "kind": "link" as const,
    "description": "управляемая SQL-база на основе SQLite для сайтов, ботов и небольших приложений. Для разработчиков, которым нужна база рядом с Workers. Free: 5 ГБ суммарно, 5 млн прочитанных и 100 000 записанных строк в сутки. Считаются строки, а не число SQL-запросов; индексы влияют на расход.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-workers-kv",
    "name": "Cloudflare Workers KV",
    "url": "https://developers.cloudflare.com/kv/",
    "kind": "link" as const,
    "description": "хранилище ключ–значение для настроек, кеша и редко меняющихся данных. Для разработчиков небольших сайтов и сервисов. Free: 1 ГБ, 100 000 чтений и 1 000 записей в сутки. Изменения распространяются с задержкой; не выбирать KV для точных остатков, платежей и конкурентных счётчиков.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-r2",
    "name": "Cloudflare R2",
    "url": "https://developers.cloudflare.com/r2/",
    "kind": "link" as const,
    "description": "S3-совместимое хранение файлов, изображений и резервных копий. Для разработчиков и владельцев проектов с файлами. Квота Standard: 10 ГБ-месяцев хранения, 1 млн операций класса A и 10 млн класса B в месяц; исходящий трафик без платы R2.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-workers-ai",
    "name": "Cloudflare Workers AI",
    "url": "https://developers.cloudflare.com/workers-ai/",
    "kind": "link" as const,
    "description": "запускать доступные модели через Cloudflare API или Workers для ИИ-функций сайта и бота. Для разработчиков и авторов небольших ИИ-приложений. Бесплатно 10 000 Neurons в сутки — это вычислительная единица, не токены. Некоторые модели требуют платный способ оплаты даже при наличии дневной квоты.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-browser-run",
    "name": "Cloudflare Browser Run",
    "url": "https://developers.cloudflare.com/browser-run/",
    "kind": "link" as const,
    "description": "облачный браузер для скриншотов, PDF, извлечения страниц и автоматизации через API. Для разработчиков, QA и интеграторов. Free: 10 минут браузерного времени в сутки и до трёх одновременных браузеров. Это квота выполнения, а не бесплатный VPS с браузером.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-tunnel",
    "name": "Cloudflare Tunnel",
    "url": "https://developers.cloudflare.com/tunnel/",
    "kind": "link" as const,
    "description": "дать доступ к своему локальному сайту, webhook или внутреннему сервису через исходящее соединение cloudflared. Для разработчиков и администраторов; не является VPN для повседневного просмотра сайтов. Локальный сервис должен работать.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-access-zero-trust-free",
    "name": "Cloudflare Access / Zero Trust Free",
    "url": "https://developers.cloudflare.com/cloudflare-one/access-controls/applications/",
    "kind": "link" as const,
    "description": "поставить проверку личности и правила доступа перед внутренним приложением или админкой. Для небольших команд, разработчиков и владельцев внутренних сервисов. Zero Trust Free — до 50 пользователей. Нужны настройки приложения и политики допуска; не заменяет права внутри ERP/CRM.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-turnstile",
    "name": "Cloudflare Turnstile",
    "url": "https://developers.cloudflare.com/turnstile/",
    "kind": "link" as const,
    "description": "проверять обращения к формам и входу, снижая автоматический спам без привычных картинок-капч. Для разработчиков, маркетологов и владельцев сайтов. Free: до 20 виджетов, по 10 hostname на виджет, без лимита проверок.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-web-analytics",
    "name": "Cloudflare Web Analytics",
    "url": "https://www.cloudflare.com/web-analytics/",
    "kind": "link" as const,
    "description": "лёгкая статистика посещений и производительности сайта без аналитических cookies. Для владельцев лендингов, контентных сайтов и небольших проектов. Есть установка через JavaScript-сниппет без переноса DNS.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-redirect-rules",
    "name": "Cloudflare Redirect Rules",
    "url": "https://developers.cloudflare.com/rules/url-forwarding/",
    "kind": "link" as const,
    "description": "делать редиректы и короткие ссылки на своём домене, переносить старые URL. Для маркетологов, SEO-специалистов и владельцев сайтов. Free: 10 Single Redirects на зону; Bulk Redirects — до 10 000 URL на аккаунт.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  },
  {
    "id": "cat-cloudflare-radar-url-scanner",
    "name": "Cloudflare Radar URL Scanner",
    "url": "https://radar.cloudflare.com/scan",
    "kind": "link" as const,
    "description": "изучить редиректы, ресурсы и сведения о безопасности подозрительной страницы в отчёте. Для пользователей, маркетологов и специалистов по безопасности. Free / Radar: 5 000 публичных проверок в месяц.",
    "commands": [],
    "createdAt": "2026-12-20T00:00:00Z",
    "category": "Cloudflare: VPN, сайты и бесплатные сервисы"
  }
];
