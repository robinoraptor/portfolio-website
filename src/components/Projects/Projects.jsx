import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getProjects } from '../../content/projects'
import { useLanguage } from '../../context/LanguageContext'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { ProjectCard } from './ProjectCard'
import { ProjectDialog } from './ProjectDialog'
import styles from './Projects.module.css'

// The projects come from the folders in src/content/projects/ (see the README
// there). The featured ones are shown right away; the rest sit behind a button
// that unfolds them below, on the same page.
export function Projects() {
  const { t, language } = useLanguage()
  const reducedMotion = usePrefersReducedMotion()
  const [expanded, setExpanded] = useState(false)
  // The project whose window is open (its folder name; the project itself is looked
  // up in the current language, so the window follows a language switch).
  const [opened, setOpened] = useState(null)
  // After a window that was opened with the pointer, its card is rebuilt: some browsers
  // (Safari) otherwise keep it in its hover and focus state (orange outline, description
  // out) because they get no pointer-leave while the window covers the page.
  const [rebuilt, setRebuilt] = useState({})
  const extraRef = useRef(null)
  const firstRun = useRef(true)

  const { all, featured, more } = useMemo(() => {
    const projects = getProjects(language)
    return {
      all: projects,
      featured: projects.filter((project) => project.featured),
      more: projects.filter((project) => !project.featured),
    }
  }, [language])
  const openProject = all.find((project) => project.slug === opened?.slug)

  // Unfold / fold the extra projects.
  useEffect(() => {
    const extra = extraRef.current
    if (!extra) return undefined
    if (firstRun.current) {
      firstRun.current = false
      return undefined
    }
    const cards = extra.querySelectorAll('[data-card]')
    gsap.killTweensOf([extra, ...cards])
    if (reducedMotion) {
      gsap.set(extra, { height: expanded ? 'auto' : 0, visibility: expanded ? 'visible' : 'hidden' })
      gsap.set(cards, { clearProps: 'all' })
      ScrollTrigger.refresh()
      return undefined
    }
    if (expanded) {
      gsap.set(extra, { visibility: 'visible' })
      gsap.to(extra, { height: 'auto', duration: 0.7, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() })
      gsap.fromTo(
        cards,
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
      )
    } else {
      gsap.to(extra, {
        height: 0,
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(extra, { visibility: 'hidden' })
          ScrollTrigger.refresh()
        },
      })
    }
    return undefined
  }, [expanded, reducedMotion])

  const list = (projects, extra = false) => (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={`${project.slug}-${rebuilt[project.slug] ?? 0}`} data-card={extra ? '' : undefined}>
          <ProjectCard
            project={project}
            onSelect={(chosen, { byKeyboard }) => setOpened({ slug: chosen.slug, byKeyboard })}
          />
        </li>
      ))}
    </ul>
  )

  return (
    <section id="projects" className={styles.projects} aria-label={t.nav.projects}>
      <header className={styles.header}>
        <h2 className={styles.heading}>{t.nav.projects}</h2>
        {t.projects.intro && <p className={styles.intro}>{t.projects.intro}</p>}
      </header>

      {list(featured)}

      {more.length > 0 && (
        <>
          {/* Collapsed: no height, hidden, and not focusable (inert). */}
          <div
            id="projects-more"
            ref={extraRef}
            className={styles.extra}
            style={{ height: 0, visibility: 'hidden' }}
            inert={!expanded}
          >
            <div className={styles.extraInner}>{list(more, true)}</div>
          </div>
          <div className={styles.moreRow}>
            <button
              type="button"
              className={styles.more}
              aria-expanded={expanded}
              aria-controls="projects-more"
              onClick={() => setExpanded((open) => !open)}
            >
              <span aria-hidden="true">{expanded ? '−' : '+'}</span>
              {expanded ? t.projects.showLess : t.projects.showAll.replace('{count}', String(more.length))}
            </button>
          </div>
        </>
      )}

      {openProject && (
        <ProjectDialog
          project={openProject}
          onClose={() => {
            // With the keyboard the focus goes back to the card (the dialog does that);
            // with the pointer the card is rebuilt, see above.
            if (!opened.byKeyboard) setRebuilt((state) => ({ ...state, [opened.slug]: (state[opened.slug] ?? 0) + 1 }))
            setOpened(null)
          }}
        />
      )}
    </section>
  )
}
