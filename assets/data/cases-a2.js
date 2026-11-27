/* A. AI assistants & LLM systems (A3-A5) */
window.PORTFOLIO.cases.push(
    {
      id: "A3", cat: "A", status: "done",
      title: { ru: "QA интеграции OpenAI Responses API", ua: "QA інтеграції OpenAI Responses API", en: "QA of the OpenAI Responses API integration" },
      client: { ru: "Leeloo.ai, R&D", ua: "Leeloo.ai, R&D", en: "Leeloo.ai, R&D" },
      taskLabel: "context",
      task: {
        ru: "Платформа переходит с Assistants API на Responses API, а документации по новому провайдеру нет. Нужно доказать, что всё работает, до релиза.",
        ua: "Платформа переходить з Assistants API на Responses API, а документації щодо нового провайдера немає. Треба довести, що все працює, до релізу.",
        en: "The platform was moving from the Assistants API to the Responses API with no documentation for the new provider. It had to be proven working before release."
      },
      solution: {
        ru: ["Матрица на 90 тест-кейсов и эталонный тестовый ассистент: 11 функций и база знаний; 3 раунда в живом Telegram.", "Собственный MCP-сервер с неугадываемыми ответами доказывает, что модель реально вызывает инструмент, а не выдумывает результат.", "Найдена причина «молчания» ассистента: пустой список разрешённых моделей в OpenAI Project."],
        ua: ["Матриця на 90 тест-кейсів і еталонний тестовий асистент: 11 функцій і база знань; 3 раунди в живому Telegram.", "Власний MCP-сервер із невгадуваними відповідями доводить, що модель справді викликає інструмент, а не вигадує результат.", "Знайдено причину «мовчання» асистента: порожній список дозволених моделей в OpenAI Project."],
        en: ["A 90-case test matrix and a reference test assistant with 11 functions and a knowledge base; 3 rounds in live Telegram.", "A custom MCP server with unguessable answers proves the model really calls the tool instead of inventing a result.", "Found why the assistant went silent: an empty list of allowed models in the OpenAI Project."]
      },
      result: {
        ru: "Работают 11 из 11 функций платформы, web search, file search, code interpreter, MCP и vision. 2 бага уровня High переданы разработке, рекомендована модель для прода.",
        ua: "Працюють 11 з 11 функцій платформи, web search, file search, code interpreter, MCP і vision. 2 баги рівня High передано розробці, рекомендовано модель для продакшну.",
        en: "11 of 11 platform functions work, plus web search, file search, code interpreter, MCP and vision. 2 High-severity bugs filed to engineering; a production model recommended."
      },
      metric: { v: "90", l: { ru: "тест-кейсов в матрице", ua: "тест-кейсів у матриці", en: "test cases in the matrix" } },
      stack: ["OpenAI Responses API", "Stored Prompts", "Function calling", "Python + FastMCP", "ngrok", "Telegram", "Jira"]
    },
    {
      id: "A4", cat: "A", status: "done",
      title: { ru: "AI-контроль качества звонков отдела продаж", ua: "AI-контроль якості дзвінків відділу продажів", en: "AI quality control for sales calls" },
      client: { ru: "Leeloo.ai, отдел продаж", ua: "Leeloo.ai, відділ продажів", en: "Leeloo.ai, sales team" },
      task: {
        ru: "Ночная AI-оценка звонков была недостоверной: 66% звонков лучшего менеджера получали 100/100, встречались баллы вне шкалы, руководитель подтверждал лишь ~30% оценок. По таким цифрам нельзя коучить и сравнивать менеджеров.",
        ua: "Нічне AI-оцінювання дзвінків було недостовірним: 66% дзвінків найкращого менеджера отримували 100/100, траплялися бали поза шкалою, керівник підтверджував лише ~30% оцінок. За такими цифрами не можна коучити й порівнювати менеджерів.",
        en: "The nightly AI call scoring was unreliable: 66% of the top manager's calls scored 100/100, some scores were off the scale, and the head of sales agreed with only ~30% of them. You can't coach or compare reps on numbers like that."
      },
      solution: {
        ru: ["Сбор данных: n8n-воркфлоу Binotel → Whisper со словарём терминов → разметка ролей → AI-агент ведёт «Базу лидов» (ниша, цели, причина отклика) без выдумок. Работает ежедневно.", "Аудит оценщика: причина инфляции — единственный пример на 100 баллов в промпте.", "Новая архитектура «10 оценщиков + 10 критиков + арбитр», цитата из разговора под каждым баллом, калибровка на эталонных звонках."],
        ua: ["Збір даних: n8n-воркфлоу Binotel → Whisper зі словником термінів → розмітка ролей → AI-агент веде «Базу лідів» (ніша, цілі, причина відгуку) без вигадок. Працює щодня.", "Аудит оцінювача: причина інфляції — єдиний приклад на 100 балів у промпті.", "Нова архітектура «10 оцінювачів + 10 критиків + арбітр», цитата з розмови під кожним балом, калібрування на еталонних дзвінках."],
        en: ["Data collection: n8n workflow Binotel → Whisper with a term dictionary → speaker roles → an AI agent maintains a lead base (niche, goals, reason for reaching out) with no made-up facts. Runs daily.", "Scorer audit: the inflation came from a single 100-point example in the prompt.", "New architecture — 10 scorers + 10 critics + an arbiter, a quote from the call under every score, calibration on reference calls."]
      },
      result: {
        ru: "Совпадение с эталоном — 90% на уверенных звонках (84% на всех). Сильные звонки стабильно получают высший балл, слабые больше не получают ложных. Выбрана gpt-4.1-mini при temperature 0 вместо более дорогой модели.",
        ua: "Збіг з еталоном — 90% на впевнених дзвінках (84% на всіх). Сильні дзвінки стабільно отримують найвищий бал, слабкі більше не отримують хибних. Обрано gpt-4.1-mini при temperature 0 замість дорожчої моделі.",
        en: "90% agreement with the reference on confident calls (84% overall). Strong calls reliably get the top score; weak ones no longer get false highs. gpt-4.1-mini at temperature 0 chosen over a pricier model."
      },
      metric: { v: "90%", l: { ru: "совпадение с эталонной оценкой", ua: "збіг з еталонною оцінкою", en: "agreement with reference scores" } },
      stack: ["n8n", "Binotel API", "Whisper", "LLM agent chains", "Structured Output", "MySQL", "Google Sheets"]
    },
    /* UPD 2026-11-27 */
    {
      id: "A5", cat: "A", status: "done",
      title: { ru: "AI-агент продаж, подключённый к SaaS-платформе через хостинг и API", ua: "AI-агент продажів, підключений до SaaS-платформи через хостинг і API", en: "AI sales agent connected to a SaaS platform via hosting and API" },
      client: { ru: "SaaS-платформа мессенджер-маркетинга, отдел продаж", ua: "SaaS-платформа месенджер-маркетингу, відділ продажів", en: "Messenger-marketing SaaS platform, sales team" },
      task: {
        ru: "Лиды открывали оффер в мессенджер-боте и уходили, не оплатив; дожим был одним шаблонным сообщением. Нужен AI-агент, который сам ведёт живой диалог до оплаты или звонка — без доступа к коду платформы, только хостинг, её API, вебхуки и визуальный редактор воронок.",
        ua: "Ліди відкривали офер у месенджер-боті й ішли, не оплативши; дотиск був одним шаблонним повідомленням. Потрібен AI-агент, який сам веде живий діалог до оплати чи дзвінка — без доступу до коду платформи, лише хостинг, її API, вебхуки й візуальний редактор воронок.",
        en: "Leads opened an offer in a messenger bot and left without paying; the only follow-up was one templated message. The goal: an AI agent that holds a real conversation until payment or a call — with no access to the platform's code, only hosting, its API, webhooks and the visual funnel editor."
      },
      solution: {
        ru: ["Свой мост Claude ⇄ платформа на PHP (FTP-хостинг, cron): воронка платформы решает «когда» (пауза → «оплатил?» → видеокружок менеджера → старт агента), мост — «что сказать».", "Статусы только из фактов: события заказа и оплаты, ветка «оплата не прошла»; ответ на серию сообщений одним, кнопка оплаты только по просьбе, фильтр исходящих (код, утечки, чужие ссылки и реквизиты), передача менеджеру с резюме.", "MCP-коннектор для Claude руководителя продаж: база знаний с версиями и откатом, полные диалоги и выгрузка, настройки и бюджет, файлы моста — в песочнице, с ролями и проверкой синтаксиса.", "Технология: не RAG — без векторной базы и эмбеддингов; весь плейбук продаж целиком в системном промпте на каждом вызове, дёшево за счёт кэширования промпта (cache-augmented generation). Агент не в смысле «сам вызывает инструменты»: модель отдаёт структурированный JSON (сообщения, кнопка, поля CRM, теги, передача), а код проверяет и исполняет. Инструменты через MCP — на стороне управления."],
        ua: ["Власний міст Claude ⇄ платформа на PHP (FTP-хостинг, cron): воронка платформи вирішує «коли» (пауза → «оплатив?» → відеокружечок менеджера → старт агента), міст — «що сказати».", "Статуси лише з фактів: події замовлення й оплати, гілка «оплата не пройшла»; одна відповідь на серію повідомлень, кнопка оплати лише на прохання, фільтр вихідних (код, витоки, чужі посилання й реквізити), передача менеджеру з резюме.", "MCP-конектор для Claude керівника продажів: база знань із версіями й відкатом, повні діалоги й вивантаження, налаштування й бюджет, файли моста — у пісочниці, з ролями й перевіркою синтаксису.", "Технологія: не RAG — без векторної бази й ембедингів; увесь плейбук продажів цілком у системному промпті на кожному виклику, дешево завдяки кешуванню промпту (cache-augmented generation). Агент не в сенсі «сам викликає інструменти»: модель віддає структурований JSON (повідомлення, кнопка, поля CRM, теги, передача), а код перевіряє й виконує. Інструменти через MCP — на боці керування."],
        en: ["Own Claude ⇄ platform bridge in PHP (FTP hosting, cron): the platform's funnel decides “when” (pause → paid? → manager's video note → agent start), the bridge decides “what to say”.", "Statuses only from facts: order and payment events, a payment-failed branch; one answer per burst of messages, payment button only on request, an output guard (code, leaks, foreign links and payment details), hand-over to a manager with a summary.", "MCP connector for the head of sales' own Claude: knowledge base with versions and rollback, full dialogs and export, settings and budget, bridge files — sandboxed, with roles and a syntax check.", "Technology: not RAG — no vector database or embeddings; the whole sales playbook is in the system prompt on every call, made cheap by prompt caching (cache-augmented generation). An agent in the workflow sense, not an autonomous tool loop: the model returns structured JSON (messages, button, CRM fields, tags, hand-over), code validates and executes it. Tool use via MCP is on the management side."]
      },
      result: {
        ru: "Агент в продакшене в Telegram и WhatsApp, 24/7, ~$0,01 за ответ: рассылка на ~130 лидов обработана примерно за 10 минут и $2. 270 автотестов, каждое изменение — небольшим патчем с бэкапом и независимым ревью. Ведение передано отделу продаж: инструкцию и настройки правят сами через своего Claude. Метод переносится на CRM, helpdesk, e-commerce и конструкторы ботов.",
        ua: "Агент у продакшні в Telegram і WhatsApp, 24/7, ~$0,01 за відповідь: розсилку на ~130 лідів оброблено приблизно за 10 хвилин і $2. 270 автотестів, кожна зміна — невеликим патчем із бекапом і незалежним рев'ю. Ведення передано відділу продажів: інструкцію й налаштування правлять самі через свого Claude. Метод переноситься на CRM, helpdesk, e-commerce та конструктори ботів.",
        en: "The agent runs in production on Telegram and WhatsApp, 24/7, at ~$0.01 per reply: a ~130-lead broadcast was processed in about 10 minutes for $2. 270 automated tests, every change shipped as a small patch with a backup and an independent review. Ownership handed to the sales team: they tune the prompt and settings through their own Claude. The method ports to CRMs, helpdesks, e-commerce and bot builders."
      },
      metric: { v: "~$0.01", l: { ru: "за ответ агента", ua: "за відповідь агента", en: "per agent reply" } },
      stack: ["Claude API (Sonnet)", "Prompt caching / CAG", "Structured Output", "Guardrails", "PHP 8", "Webhooks", "REST API", "cron", "MCP", "OAuth 2.1 + PKCE"]
    },
);
