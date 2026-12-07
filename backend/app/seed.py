from sqlalchemy import func, select
from sqlalchemy.orm import Session
from datetime import datetime

from app import models


def get_experience_text(start_date_str: str) -> str:
    start_date = datetime.strptime(start_date_str, "%Y-%m-%d")
    now = datetime.now()
    
    years = now.year - start_date.year
    months = now.month - start_date.month
    
    if months < 0:
        years -= 1
        months += 12
        
    if years == 0:
        return f"{months} мес."
    elif months == 0:
        return f"{years} г."
    else:
        return f"{years} г. {months} мес."


def seed_database(db: Session) -> None:
    """Fill a fresh database with portfolio content."""

    existing = db.scalar(select(func.count(models.Profile.id)))
    if existing:
        return

    # Автоматический подсчет стажа для заголовка (с 2024 года)
    current_year = datetime.now().year
    exp_years = current_year - 2024
    
    if exp_years == 0:
        exp_title = "Первый год в разработке"
    elif exp_years == 1:
        exp_title = "Второй год в разработке"
    else:
        exp_title = f"{exp_years + 1} года в разработке"

    db.add(
        models.Profile(
            name="Монгуш Менгилек",
            role="Начинающий full-stack разработчик",
            headline="Делаю кропотливо, довожу до результата",
            short_bio=(
                "Начинающий full-stack разработчик. Учусь каждый день, пишу код аккуратно "
                "и довожу задачи до конца — от идеи и интерфейса до работающего API."
            ),
            long_bio=(
                "Я только начинаю путь в разработке, но подхожу к делу серьёзно: разбираюсь "
                "в деталях, не бросаю задачи на полпути и стараюсь писать код, который будет "
                "понятен не только мне. Работаю с Python и Flask, собираю небольшие проекты "
                "от идеи до запуска. Мне важно не просто «сделать», а сделать так, чтобы этим "
                "было удобно пользоваться. Открыт для первых серьёзных проектов, стажировок "
                "и команд, где можно учиться и расти."
            ),
            email="mongusmengilek@gmail.com",
            phone="",
            location="Удалённо · работаю по всему миру",
            availability="Открыт для новых проектов",
            years_experience=1,
            projects_count=3,
            clients_count=3,
        )
    )

    db.add_all(
        [
            models.SocialLink(
                label="GitHub",
                url="https://github.com/mongusmengilek-cmyk",
                icon="github",
                sort_order=1,
            ),
        ]
    )

    skill_rows = [
        ("Python", "Backend", 75, get_experience_text("2024-01-01")),
        ("Flask", "Backend", 65, get_experience_text("2024-06-01")),
        ("SQLAlchemy", "Backend", 60, get_experience_text("2024-06-01")),
        ("FastAPI", "Backend", 55, get_experience_text("2025-01-01")),
        ("API", "Backend", 60, get_experience_text("2024-06-01")),
        ("HTML / CSS", "Frontend", 70, get_experience_text("2024-01-01")),
        ("JavaScript", "Frontend", 60, get_experience_text("2024-06-01")),
        ("React", "Frontend", 45, get_experience_text("2025-01-01")),
        ("TypeScript", "Frontend", 40, get_experience_text("2025-01-01")),
        ("Docker", "Data & DevOps", 50, get_experience_text("2025-01-01")),
        ("Git", "Инструменты", 65, get_experience_text("2024-06-01")),
    ]
    db.add_all(
        [
            models.Skill(
                name=name,
                category=category,
                level=level,
                years=years,
                sort_order=index,
            )
            for index, (name, category, level, years) in enumerate(skill_rows, start=1)
        ]
    )

    db.add_all(
        [
            models.Project(
                slug="tuvan-reserves",
                title="Заповедники Республики Тыва",
                category="Учебный",
                short_description=(
                    "Сайт о заповедниках, городах и озёрах Республики Тыва. "
                    "Собран в виде exe-файла, который открывается на любом компьютере."
                ),
                full_description=(
                    "Школьный проект, посвящённый природным достопримечательностям Тувы. "
                    "Собрал информацию о заповедниках, городах и озёрах. "
                    "Для удобной сдачи проекта я упаковал его в полноценный exe-файл: "
                    "программа запускается на любом компьютере (Windows) без установки Python и "
                    "дополнительных библиотек. Внутри — интерфейс с вкладками и текстами."
                ),
                technologies=["Python", "HTML", "CSS", "EXE", "PyInstaller", "Tkinter"],
                year=2025,
                featured=True,
                demo_url="#",
                repo_url="#",
                cover_variant="blue",
                metric="",
                sort_order=1,
            ),
            models.Project(
                slug="londa-salon",
                title="Лонда — сайт парикмахерской",
                category="Web",
                short_description=(
                    "Сайт салона красоты с онлайн-записью на услуги и каталогом. "
                    "Клиент выбирает услугу, смотрит цены и записывается на удобное время."
                ),
                full_description=(
                    "Разработал backend на Flask, подключил базу данных через SQLAlchemy, "
                    "реализовал API для записи и вывода услуг, сверстал интерфейс. "
                    "Клиент остался доволен результатом, но не купил домен для публикации."
                ),
                technologies=[
                    "HTML", "CSS", "JavaScript", "Python", "Flask", "SQLAlchemy", "API",
                ],
                year=2025,
                featured=True,
                demo_url="#",
                repo_url="https://github.com/mongusmengilek-cmyk/londa",
                cover_variant="pink",
                metric="Первый коммерческий заказ",
                sort_order=2,
            ),
            models.Project(
                slug="nordfolio",
                title="Nordfolio — моё портфолио",
                category="Web",
                short_description=(
                    "Собственный сайт-портфолио с адаптивным интерфейсом, тёмной и светлой "
                    "темой и собственным API для хранения данных."
                ),
                full_description=(
                    "Full-stack проект, в котором я собрал всё, что уже знаю: React и TypeScript "
                    "на фронтенде, FastAPI и SQLAlchemy на бэкенде, Docker для запуска и Nginx "
                    "как reverse proxy. Это тот самый сайт, который вы сейчас смотрите."
                ),
                technologies=[
                    "React", "TypeScript", "Vite", "FastAPI", "Python", "SQLAlchemy",
                    "SQLite", "Docker", "Nginx", "REST API",
                ],
                year=2025,
                featured=True,
                demo_url="#",
                repo_url="#",
                cover_variant="violet",
                metric="Собственный full-stack проект",
                sort_order=3,
            ),
        ]
    )

    db.add_all(
        [
            models.Experience(
                company="Основы",
                role="Начало пути",
                period="2024",
                description="Изучил базу: Python, HTML, CSS, Git. Научился верстать простые страницы.",
                achievements=[
                    "Написал первые скрипты на Python",
                    "Сверстал первую веб-страницу",
                    "Освоил работу с Git и GitHub",
                ],
                sort_order=1,
            ),
            models.Experience(
                company="Школьный проект",
                role="Первые реальные задачи",
                period="2024 — 2025",
                description="Углубился в backend (Flask, SQLAlchemy). Начал делать проекты для школы.",
                achievements=[
                    "Сдал школьный проект о заповедниках Тывы на оценку 5",
                    "Упаковал проект в EXE-файл",
                    "Изучил базы данных и работу с API",
                ],
                sort_order=2,
            ),
            models.Experience(
                company="Коммерция",
                role="Выход на рынок",
                period=f"2025 — {current_year}",
                description="Начал брать заказы. Сделал сайт для салона «Лонда». Изучаю React и Docker.",
                achievements=[
                    "Выполнил первый коммерческий заказ",
                    "Разработал full-stack портфолио (этот сайт)",
                    "Освоил современный стек: React, TypeScript, Docker",
                ],
                sort_order=3,
            ),
        ]
    )

    db.add_all(
        [
            models.Service(
                title="Разработка сайтов",
                description=(
                    "Делаю сайты под задачу: лендинги, визитки, простые веб-приложения "
                    "с формами и записью."
                ),
                icon="app",
                features=[
                    "Вёрстка по макету или с нуля",
                    "Backend на Python / Flask",
                    "Подключение базы данных и API",
                ],
                sort_order=1,
            ),
        ]
    )

    db.commit()
