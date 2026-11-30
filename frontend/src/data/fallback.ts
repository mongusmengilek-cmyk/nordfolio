import type { PortfolioData } from '../types'

export const fallbackPortfolio: PortfolioData = {
  profile: {
    id: 1,
    name: 'Монгуш Менгилек',
    role: 'Начинающий full-stack разработчик',
    headline: 'Делаю кропотливо, довожу до результата',
    short_bio:
      'Начинающий full-stack разработчик. Учусь каждый день, пишу код аккуратно и довожу задачи до конца — от идеи и интерфейса до работающего API.',
    long_bio:
      'Я только начинаю путь в разработке, но подхожу к делу серьёзно: разбираюсь в деталях, не бросаю задачи на полпути и стараюсь писать код, который будет понятен не только мне. Работаю с Python и Flask, собираю небольшие проекты от идеи до запуска. Мне важно не просто «сделать», а сделать так, чтобы этим было удобно пользоваться. Открыт для первых серьёзных проектов, стажировок и команд, где можно учиться и расти.',
    email: 'mongusmengilek@gmail.com',
    phone: '',
    location: 'Удалённо · работаю по всему миру',
    availability: 'Открыт для новых проектов',
    years_experience: 1,
    projects_count: 4,
    clients_count: 3,
  },
  socials: [
    {
      id: 1,
      label: 'GitHub',
      url: 'https://github.com/mongusmengilek-cmyk',
      icon: 'github',
      sort_order: 1,
    },
  ],
  skills: [
    { id: 1, name: 'React', category: 'Frontend', level: 75, years: '1 год', sort_order: 1 },
    { id: 2, name: 'HTML / CSS', category: 'Frontend', level: 80, years: '2 года', sort_order: 2 },
    { id: 3, name: 'JavaScript', category: 'Frontend', level: 70, years: '1 год', sort_order: 3 },
    { id: 4, name: 'TypeScript', category: 'Frontend', level: 50, years: '6 месяцев', sort_order: 4 },
    { id: 5, name: 'Python', category: 'Backend', level: 85, years: '2 года', sort_order: 5 },
    { id: 6, name: 'FastAPI', category: 'Backend', level: 70, years: '1 год', sort_order: 6 },
    { id: 7, name: 'Flask', category: 'Backend', level: 65, years: '1 год', sort_order: 7 },
    { id: 8, name: 'SQLAlchemy', category: 'Базы данных', level: 75, years: '1 год', sort_order: 8 },
    { id: 9, name: 'PostgreSQL', category: 'Базы данных', level: 60, years: '6 месяцев', sort_order: 9 },
    { id: 10, name: 'SQLite', category: 'Базы данных', level: 80, years: '1 год', sort_order: 10 },
    { id: 11, name: 'Админ-панель', category: 'Инструменты', level: 70, years: '6 месяцев', sort_order: 11 },
    { id: 12, name: 'Docker', category: 'Инструменты', level: 50, years: '3 месяца', sort_order: 12 },
    { id: 13, name: 'Git', category: 'Инструменты', level: 75, years: '1 год', sort_order: 13 },
  ],
  projects: [
    {
      id: 1,
      slug: 'tuvan-reserves',
      title: 'Заповедники Республики Тыва',
      category: 'Учебный',
      short_description:
        'Сайт о заповедниках, городах и озёрах Республики Тыва. Собран в виде exe-файла, который открывается на любом компьютере.',
      full_description:
        'Школьный проект, посвящённый природным достопримечательностям Тувы. Собрал информацию о заповедниках, городах и озёрах. Для удобной сдачи проекта я упаковал его в полноценный exe-файл: программа запускается на любом компьютере (Windows) без установки Python и дополнительных библиотек.',
      technologies: ['Python', 'HTML', 'CSS', 'EXE', 'PyInstaller', 'Tkinter'],
      year: 2025,
      featured: true,
      demo_url: '#',
      repo_url: '#',
      cover_variant: 'blue',
      metric: '',
      sort_order: 1,
    },
    {
      id: 2,
      slug: 'londa-salon',
      title: 'Лонда — сайт парикмахерской',
      category: 'Web',
      short_description:
        'Сайт салона красоты с онлайн-записью на услуги и каталогом. Клиент выбирает услугу, смотрит цены и записывается на удобное время.',
      full_description:
        'Разработал backend на Flask, подключил базу данных через SQLAlchemy, реализовал API для записи и вывода услуг, сверстал интерфейс. Клиент остался доволен результатом, но не купил домен для публикации.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'SQLAlchemy', 'API'],
      year: 2025,
      featured: true,
      demo_url: '#',
      repo_url: 'https://github.com/mongusmengilek-cmyk/londa',
      cover_variant: 'pink',
      metric: 'Первый коммерческий заказ',
      sort_order: 2,
    },
    {
      id: 3,
      slug: 'nordfolio',
      title: 'Nordfolio — моё портфолио',
      category: 'Web',
      short_description:
        'Собственный сайт-портфолио с адаптивным интерфейсом, тёмной и светлой темой и собственным API для хранения данных.',
      full_description:
        'Full-stack проект: React и TypeScript на фронтенде, FastAPI и SQLAlchemy на бэкенде, Docker и Nginx для запуска.',
      technologies: [
        'React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'SQLAlchemy', 'SQLite', 'Docker', 'Nginx', 'REST API',
      ],
      year: 2025,
      featured: true,
      demo_url: 'https://nordfolio-frontend.onrender.com',
      repo_url: 'https://github.com/mongusmengilek-cmyk/nordfolio.git',
      cover_variant: 'violet',
      metric: 'Собственный full-stack проект',
      sort_order: 3,
    },
    {
      id: 4,
      slug: 'conecargo',
      title: 'C/ONE — логистика из Китая',
      category: 'Web',
      short_description:
        'Сайт логистической компании с калькулятором таможенных платежей, блогом и комплексными решениями для бизнеса.',
      full_description:
        'Разработал интерфейс для компании, занимающейся доставкой и таможенным оформлением грузов из Китая. Реализовал интерактивный калькулятор, структурировал информацию об услугах, маркетплейсах и сертификации.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'REST API'],
      year: 2026,
      featured: true,
      demo_url: 'https://conecargo.ru',
      repo_url: '#',
      cover_variant: 'orange',
      metric: 'Коммерческий проект',
      sort_order: 4,
    },
  ],
  experiences: [
    {
      id: 1,
      company: 'Самообразование',
      role: 'Начинающий программист',
      period: '2024 — сейчас',
      description:
        'Самостоятельно изучаю full-stack разработку: Python, Flask, HTML, CSS, JavaScript. Делаю первые проекты для школы и клиентов.',
      achievements: [
        'Сделал школьный проект о заповедниках Тывы на оценку 5',
        'Выполнил первый коммерческий заказ — сайт для парикмахерской',
        'Освоил работу с API, SQLAlchemy и Docker на личном проекте',
      ],
      sort_order: 1,
    },
  ],
  services: [
    {
      id: 1,
      title: 'Разработка сайтов',
      description:
        'Делаю современные сайты под задачу: лендинги, визитки, сложные веб-приложения с личными кабинетами и админ-панелями.',
      icon: 'app',
      features: [
        'Frontend на React / TypeScript',
        'Backend на Python / FastAPI / Flask',
        'Базы данных (PostgreSQL / SQLite)',
        'Разработка админ-панелей',
        'Подключение REST API',
        'Вёрстка по макету или с нуля',
      ],
      sort_order: 1,
    },
  ],
  testimonials: [],
}
