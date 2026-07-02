// Default resume content shipped with the site.
// Your edits made in the browser live in localStorage only. To update this
// published default: click the "data.js" button in the toolbar and replace
// this file with the downloaded one, then commit & push.
(function () {
  'use strict';

  const base = {
    en: {
      labels: {
        summary: 'Summary',
        experience: 'Experience',
        education: 'Education',
        skills: 'Skills',
        languages: 'Languages',
        achievements: 'Key achievements',
      },
      basics: {
        name: 'Ruslan Mirvelov',
        title: 'Data Analyst / BI Analyst',
        location: 'Moscow, Russia · open to relocation',
        contacts: [
          { label: 'Email', value: 'rus.marvel2000@gmail.com' },
          { label: 'Telegram', value: '@MirRappo' },
          { label: 'GitHub', value: 'github.com/CrabopuluS' },
          { label: 'Phone', value: '+7 903 227-41-06' },
        ],
      },
      summary:
        'Data analyst with 5+ years of experience turning raw operational data into decision-ready reporting for government and enterprise organizations. I build end-to-end ETL processes, automate manual reporting with Python and SQL, design executive dashboards in Superset, Power BI, and Tableau, and run A/B tests. Comfortable owning the full cycle — from stakeholder requirements to data models, pipelines, dashboards, and delivery.',
      experience: [
        {
          company: 'Rostelecom IT (largest telecom operator in Russia)',
          role: 'Data / BI Analyst',
          period: 'May 2026 – Present',
          bullets: [
            'Build new analytical reports end-to-end on the RT.DataVision BI platform — from raw source data through transformations and data models to production reports.',
            'Optimize and maintain existing reports and SQL scripts; reverse-engineer legacy logic to document and improve it.',
            'Support the migration of reporting off legacy data sources being decommissioned: assess affected reports and re-point data flows.',
            'Translate stakeholder reporting needs into technical requirements and delivery estimates.',
          ],
          achievements: [],
        },
        {
          company: 'Government of Moscow',
          role: 'Data Analyst',
          period: 'Nov 2024 – May 2026',
          bullets: [
            'Built and maintained ETL processes and data-quality checks preparing PostgreSQL and MongoDB data for management reporting and analytics.',
            'Developed SQL queries for data extraction, reconciliation, and analysis across city information systems.',
            'Designed Apache Superset dashboards used by city leadership to monitor key indicators and support data-driven decisions.',
            'Designed and supervised A/B tests for internal digital services: hypotheses, target and guardrail metrics, experiment validity.',
            'Analyzed business processes and user behavior in information systems, identified bottlenecks, and proposed optimizations.',
            'Documented analytical and business requirements in Jira and Confluence; owned tasks from specification to release acceptance.',
          ],
          achievements: [
            'Automated a 16-table reporting package into a self-updating dashboard, cutting preparation from 2 days of manual work to 10 minutes.',
            'Built a Telegram bot backed by a trained neural network that compiles daily snow-removal briefs in 20–30 minutes instead of 2–3 hours of analyst work.',
            'Introduced an AI-based solution for automated road-condition monitoring.',
          ],
        },
        {
          company: 'Ministry of Economic Development of Russia',
          role: 'Data Analyst',
          period: 'May 2021 – Nov 2024',
          bullets: [
            'Automated recurring statistics collection and reporting with Python and SQL on top of federal information systems.',
            'Built Power BI dashboards and interactive reports for ministry leadership and internal customers.',
            'Ran statistical analysis and hypothesis testing, including confidence-interval estimation.',
            'Contributed to the design and growth of an internal database integrated with federal information systems.',
            'Wrote technical and business requirements for contractors and internal development teams; participated in solution acceptance.',
            'Rolled out analytics tools across the department and trained colleagues to use them.',
          ],
          achievements: [
            'Saved ≈ ₽39M (~$400K) by building an internal database in-house instead of outsourcing it at the quoted contractor price.',
            'Represented the Ministry as a speaker at the All-Russian Forum of Control and Supervisory Authorities, presenting alongside leadership of the Prosecutor General’s Office and the Ministry of Digital Development.',
          ],
        },
      ],
      education: [
        {
          school: 'Plekhanov Russian University of Economics, Moscow',
          degree: 'Higher education (second degree) — “Captains” Business Faculty, State and Corporate Governance',
          year: '2026',
        },
        {
          school: 'Plekhanov Russian University of Economics, Moscow',
          degree: 'Bachelor’s degree — “Captains” Business Faculty, State and Corporate Governance',
          year: '2023',
        },
      ],
      skillGroups: [
        { name: 'Languages & databases', items: ['SQL', 'Python (pandas)', 'PostgreSQL', 'MySQL', 'ClickHouse', 'BigQuery', 'MongoDB'] },
        { name: 'BI & visualization', items: ['Apache Superset', 'Power BI', 'Tableau', 'Excel'] },
        { name: 'Data engineering', items: ['ETL design', 'Data-quality checks', 'REST API', 'JSON', 'Docker', 'Git'] },
        { name: 'Analytics', items: ['A/B testing', 'Product metrics', 'Statistics', 'KPI design', 'Jupyter'] },
      ],
      languages: [
        { name: 'Russian', level: 'native' },
        { name: 'English', level: 'C1 (Advanced)' },
      ],
    },

    ru: {
      labels: {
        summary: 'О себе',
        experience: 'Опыт работы',
        education: 'Образование',
        skills: 'Навыки',
        languages: 'Языки',
        achievements: 'Ключевые достижения',
      },
      basics: {
        name: 'Мирвелов Руслан',
        title: 'Аналитик данных / BI-аналитик',
        location: 'Москва',
        contacts: [
          { label: 'Телефон', value: '+7 (903) 227-41-06' },
          { label: 'Telegram', value: '@MirRappo' },
          { label: 'Email', value: 'ruslan.mirvelov@yandex.ru' },
          { label: 'GitHub', value: 'github.com/CrabopuluS' },
        ],
      },
      summary:
        'Аналитик данных с 5+ годами опыта в операционной и управленческой аналитике. Работаю с SQL, Python, Excel, Power BI/Tableau/Superset, PostgreSQL. Автоматизирую отчётность, строю дашборды, проверяю гипотезы, настраиваю ETL и анализ качества данных. Есть опыт подготовки аналитики для руководства и сопровождения data-driven решений.',
      experience: [
        {
          company: 'Ростелеком ИТ',
          role: 'Дата-аналитик / BI-аналитик',
          period: 'Май 2026 — настоящее время',
          bullets: [
            'Разрабатываю новые аналитические отчёты на BI-платформе RT.DataVision: полный цикл от сырых данных источника до готового отчёта.',
            'Оптимизирую и сопровождаю существующие отчёты и SQL-скрипты, разбираю и документирую legacy-логику.',
            'Участвую в миграции отчётности при выводе из эксплуатации legacy-источников данных: оцениваю затронутые отчёты и перенастраиваю потоки данных.',
            'Перевожу требования заказчиков в технические постановки и оценки трудозатрат.',
          ],
          achievements: [],
        },
        {
          company: 'Правительство Москвы',
          role: 'Аналитик',
          period: 'Ноябрь 2024 — Май 2026',
          bullets: [
            'Готовил аналитические отчёты, справки и презентационные материалы для руководства на основе данных из PostgreSQL и MongoDB.',
            'Разрабатывал SQL-запросы для выгрузки, сверки и анализа данных; готовил информацию для оперативной и управленческой отчётности.',
            'Настраивал ETL-процессы и проводил анализ качества данных для подготовки данных к отчётности и аналитике.',
            'Разрабатывал дашборды в Apache Superset для мониторинга показателей и поддержки data-driven решений руководства.',
            'Анализировал бизнес-процессы и работу пользователей в информационных системах, выявлял узкие места и формировал предложения по оптимизации.',
            'Проектировал и сопровождал A/B-тесты для внутренних цифровых сервисов: гипотезы, целевые и guardrail-метрики, корректность экспериментов.',
            'Формировал и описывал аналитические и бизнес-требования в Jira и Confluence, сопровождал задачи от постановки до приёмки и релиза.',
          ],
          achievements: [
            'Разработал автоматический дашборд, сокративший подготовку 16 отчётных таблиц с двух дней ручной работы до 10 минут.',
            'Разработал бота с обученной нейросетью, который формирует ежедневные справки по уборке снега за 20–30 минут вместо 2–3 часов работы специалиста.',
            'Внедрил ИИ-решение — автопилот-робота для мониторинга дорог.',
          ],
        },
        {
          company: 'Министерство экономического развития Российской Федерации',
          role: 'Аналитик',
          period: 'Май 2021 — Ноябрь 2024',
          bullets: [
            'Готовил аналитические справки, таблицы и отчёты для руководства на основе данных ведомственных информационных систем.',
            'Разрабатывал SQL-выгрузки и автоматизировал сбор статистики и регулярной отчётности с помощью Python.',
            'Строил дашборды и интерактивные отчёты в Power BI по запросам руководства и внутренних заказчиков.',
            'Проводил анализ данных, проверку гипотез и расчёт статистических показателей, включая доверительные интервалы.',
            'Участвовал в создании и развитии внутренней базы данных для интеграции с федеральными информационными системами.',
            'Формировал технические и бизнес-требования для подрядчиков и внутренних команд разработки, участвовал в согласовании решений и приёмке результатов.',
            'Внедрял аналитические инструменты в работу подразделения и обучал сотрудников их использованию.',
          ],
          achievements: [
            'Сэкономил около 39 млн ₽, реализовав внутреннюю базу данных силами органа вместо заказа у подрядчика.',
            'Выступил докладчиком от Минэкономразвития России на стратегической сессии Всероссийского форума контрольных (надзорных) органов — в одном ряду с руководителями Генпрокуратуры и Минцифры России.',
          ],
        },
      ],
      education: [
        {
          school: 'РЭУ им. Г.В. Плеханова, Москва',
          degree: 'Высшее (второй диплом) — факультет бизнеса «Капитаны», Государственное и корпоративное управление',
          year: '2026',
        },
        {
          school: 'РЭУ им. Г.В. Плеханова, Москва',
          degree: 'Бакалавр — факультет бизнеса «Капитаны», Государственное и корпоративное управление',
          year: '2023',
        },
      ],
      skillGroups: [
        { name: 'Языки и базы данных', items: ['SQL', 'Python (pandas)', 'PostgreSQL', 'MySQL', 'ClickHouse', 'BigQuery', 'MongoDB'] },
        { name: 'BI и визуализация', items: ['Apache Superset', 'Power BI', 'Tableau', 'Excel'] },
        { name: 'Инженерия данных', items: ['ETL', 'Контроль качества данных', 'REST API', 'JSON', 'Docker', 'Git'] },
        { name: 'Аналитика', items: ['A/B-тесты', 'Продуктовые метрики', 'Статистика', 'KPI', 'Jupyter Notebook'] },
      ],
      languages: [
        { name: 'Русский', level: 'родной' },
        { name: 'Английский', level: 'C1 — продвинутый' },
      ],
    },
  };

  // Variant tuned for the Anthropic Data Engineer opening: same facts,
  // ETL/pipeline/data-quality framing up front.
  const anthropic = structuredClone(base);
  anthropic.en.basics.title = 'Data Analyst / BI Engineer';
  anthropic.en.summary =
    'Data analyst with 5+ years of experience building multi-step ETL processes, data-quality checks, and company-wide reporting for large government and enterprise organizations. I translate stakeholder needs into technical requirements, automate manual reporting workflows with Python and SQL, and ship dashboards that leadership relies on daily. Full-cycle ownership: data models, pipelines, dashboards, delivery — with a self-serve analytics mindset.';

  window.RESUME_VARIANTS = [
    { id: 'general', name: 'General — Data Analyst', data: base },
    { id: 'anthropic', name: 'Anthropic — Data Engineer', data: anthropic },
  ];
})();
