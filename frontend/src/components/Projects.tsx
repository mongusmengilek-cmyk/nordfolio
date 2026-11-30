import { useMemo, useState } from 'react'
import { ArrowUpRight, GitBranch, ChevronLeft, ChevronRight } from 'lucide-react'

import type { Project } from '../types'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface ProjectsProps {
  projects: Project[]
}

// --- КОМПОНЕНТ СЛАЙДЕРА ---
const ImageSlider = ({ images, category }: { images: string[], category: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div 
      style={{ 
        position: 'relative', 
        width: '100%', 
        height: '310px', 
        overflow: 'hidden',
        borderRadius: '18px 18px 0 0',
        backgroundColor: '#111'
      }}
    >
      <div 
        style={{
          width: '100%',
          height: '100%',
          backgroundImage: `url(${images[currentIndex]})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transition: 'background-image 0.3s ease-in-out'
        }}
      />
      
      <button 
        onClick={prevSlide}
        style={{
          position: 'absolute', top: '50%', left: '10px', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%',
          width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10
        }}
      >
        <ChevronLeft size={24} />
      </button>
      
      <button 
        onClick={nextSlide}
        style={{
          position: 'absolute', top: '50%', right: '10px', transform: 'translateY(-50%)',
          background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%',
          width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10
        }}
      >
        <ChevronRight size={24} />
      </button>
      
      <div className="project-visual__badge" style={{ position: 'absolute', top: '18px', left: '18px', zIndex: 10 }}>
        {category}
      </div>
    </div>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.slug === 'tuvan-reserves') {
    return <ImageSlider images={['/image1.png.png', '/image2.png', '/image3.png']} category={project.category} />
  }

  if (project.slug === 'londa-salon') {
    return (
      <ImageSlider 
        images={['/londa.png', '/londa2.png', '/londa3.png', '/londa4.png', '/londa5.png']} 
        category={project.category} 
      />
    )
  }

  if (project.slug === 'nordfolio') {
    return (
      <ImageSlider 
        images={['/nord.png', '/nord1.png', '/nord2.png']} 
        category={project.category} 
      />
    )
  }

  if (project.slug === 'conecargo') {
    return (
      <ImageSlider 
        images={['/pul.png', '/pul1.png', '/pul2.png']} 
        category={project.category} 
      />
    )
  }

  return (
    <div className={`project-visual project-visual--${project.cover_variant}`} aria-hidden="true">
      <div className="project-visual__noise" />
      <div className="project-visual__orb" />
      <div className="mock-window">
        <div className="mock-window__bar">
          <span /><span /><span />
          <i>{project.slug}.app</i>
        </div>
        <div className="mock-window__body">
          <div className="mock-sidebar">
            <b />
            <span /><span /><span /><span />
          </div>
          <div className="mock-content">
            <div className="mock-content__header">
              <span />
              <i />
            </div>
            <div className="mock-metric-row">
              <div><small /><strong /></div>
              <div><small /><strong /></div>
              <div><small /><strong /></div>
            </div>
            <div className="mock-chart">
              <span /><span /><span /><span /><span /><span /><span />
            </div>
          </div>
        </div>
      </div>
      <div className="project-visual__badge">{project.category}</div>
    </div>
  )
}

export function Projects({ projects }: ProjectsProps) {
  const categories = useMemo(
    () => ['Все', ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  )
  const [activeCategory, setActiveCategory] = useState('Все')

  const visibleProjects =
    activeCategory === 'Все'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section className="section section--muted projects" id="projects">
      <div className="container">
        <div className="projects__heading-row">
          <Reveal>
            <SectionHeading
              eyebrow="Избранные проекты"
              title="Работы, в которых дизайн решает бизнес-задачу"
              description="Мои лучшие проекты — от школьных работ до коммерческих заказов."
            />
          </Reveal>
          <Reveal className="projects__filters" delay={100}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={category === activeCategory ? 'is-active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} className="project-card" delay={(index % 2) * 80}>
              <ProjectVisual project={project} />
              <div className="project-card__body">
                <div className="project-card__meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.short_description}</p>
                
                {project.metric ? (
                  <div className="project-card__metric">↗ {project.metric}</div>
                ) : null}

                <div className="project-card__tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                
                {/* Блок с кнопками: Сайт и GitHub (скрыт только для Тывы) */}
                {project.slug !== 'tuvan-reserves' && (project.demo_url !== '#' || project.repo_url !== '#') && (
                  <div className="project-card__links" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    
                    {/* Кнопка "Открыть сайт" (показывается, если есть ссылка на демо) */}
                    {project.demo_url !== '#' ? (
                      <a 
                        href={project.demo_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="project-card__live-link"
                        style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        Открыть сайт
                        <ArrowUpRight size={16} />
                      </a>
                    ) : <span /> }

                    {/* Иконка GitHub (показывается, если есть ссылка на код) */}
                    {project.repo_url !== '#' && (
                      <a
                        className="project-card__icon-link"
                        href={project.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub проекта ${project.title}`}
                      >
                        <GitBranch size={18} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__cta">
          <div>
            <span>Есть похожая задача?</span>
            <strong>Давайте соберём продукт, которым вы будете гордиться.</strong>
          </div>
          <a className="button button--primary" href="#contact">
            Обсудить проект
            <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
