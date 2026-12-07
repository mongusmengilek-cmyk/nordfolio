import type { PortfolioData } from '../types'

function getExperienceText(startDateStr: string): string {
  const startDate = new Date(startDateStr);
  const now = new Date();
  
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (years === 0) {
    return `${months} мес.`;
  } else if (months === 0) {
    return `${years} г.`;
  } else {
    return `${years} г. ${months} мес.`;
  }
}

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
    projects_count: 3,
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
    { id: 1, name: 'Python', category: 'Backend', level: 75, years: getExperienceText('2024-01-01'), sort_order: 1 },
    { id: 2, name: 'Flask', category: 'Backend', level: 65, years: getExperienceText('2024-06-01'), sort_order: 2 },
    { id: 3, name: 'SQLAlchemy', category: 'Backend', level: 60, years: getExperienceText('2024-06-01'), sort_order: 3 },
    { id: 4, name: 'FastAPI', category: 'Backend', level: 55, years: getExperienceText('2025-01-01'), sort_order: 4 },
    { id: 5, name: 'API', category: 'Backend', level: 60, years: getExperienceText('2024-06-01'), sort_order: 5 },
    { id: 6, name: 'HTML / CSS', category: 'Frontend', level: 70, years: getExperienceText('2024-01-01'), sort_order: 6 },
    { id: 7, name: 'JavaScript', category: 'Frontend', level: 60, years: getExperienceText('2024-06-01'), sort_order: 7 },
    { id: 8, name: 'React', category: 'Frontend', level: 45, years: getExperienceText('2025-01-01'), sort_order: 8 },
    { id: 9, name: 'TypeScript', category: 'Frontend', level: 40, years: getExperienceText('2025-01-01'), sort_order: 9 },
    { id: 10, name: 'Docker', category: 'Data & DevOps', level: 50, years: getExperienceText('2025-01-01'), sort_order: 10 },
    { id: 11, name: 'Git', category: 'Инструменты', level: 65, years: getExperienceText('2024-06-01'), sort_order: 11 },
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
        'Школьный проект, посвящённый природным достопримечательностям Тувы. Собрал информацию о заповедниках, городах и озёрах. Для удобной сдачи проекта я упаковал его в полноценный exe-файл: программа запускается на любом компьютере (Windows) без установки Python и дополнительных библиотек. Внутри — интерфейс с вкладками и текстами.',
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
        'Backend на Flask, база данных через SQLAlchemy, API для записи и вывода услуг.',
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
        'React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'SQLAlchemy',
        'SQLite', 'Docker', 'Nginx', 'REST API',
      ],
      year: 2025,
      featured: true,
      demo_url: '#',
      repo_url: '#',
      cover_variant: 'violet',
      metric: 'Собственный full-stack проект',
      sort_order: 3,
    },
  ],
  experiences: [
    {
      id: 1,
      company: 'Основы',
      role: 'Начало пути',
      period: '2024',
      description: 'Изучил базу: Python, HTML, CSS, Git. Научился верстать простые страницы.',
      achievements: [
        'Написал первые скрипты на Python',
        'Сверстал первую веб-страницу',
        'Освоил работу с Git и GitHub',
      ],
      sort_order: 1,
    },
    {
      id: 2,
      company: 'Школьный проект',
      role: 'Первые реальные задачи',
      period: '2024 — 2025',
      description: 'Углубился в backend (Flask, SQLAlchemy). Начал делать проекты для школы.',
      achievements: [
        'Сдал школьный проект о заповедниках Тывы на оценку 5',
        'Упаковал проект в EXE-файл',
        'Изучил базы данных и работу с API',
      ],
      sort_order: 2,
    },
    {
      id: 3,
      company: 'Коммерция',
      role: 'Выход на рынок',
      period: `2025 — ${new Date().getFullYear()}`,
      description: 'Начал брать заказы. Сделал сайт для салона «Лонда». Изучаю React и Docker.',
      achievements: [
        'Выполнил первый коммерческий заказ',
        'Разработал full-stack портфолио (этот сайт)',
        'Освоил современный стек: React, TypeScript, Docker',
      ],
      sort_order: 3,
    },
  ],
  services: [
    {
      id: 1,
      title: 'Разработка сайтов',
      description:
        'Делаю сайты под задачу: лендинги, визитки, простые веб-приложения с формами и записью.',
      icon: 'app',
      features: [
        'Вёрстка по макету или с нуля',
        'Backend на Python / Flask',
        'Подключение базы данных и API',
      ],
      sort_order: 1,
    },
  ],
  testimonials: [],
}
