import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './ProjectCard.module.css'

// One project on the list: a card with its name and cover picture, and below it a
// description panel that slides out from under the card on hover (or keyboard
// focus; on screens without hover, such as phones, it is always out). The card
// gives a little spring under the pointer and shrinks slightly when pressed. A
// click calls `onSelect` (with whether it came from the keyboard); a project marked `soon` shows a badge and cannot be
// opened.
const rootVariants = { rest: { scale: 1, y: 0 } }
const panelVariants = {
  rest: { opacity: 0.2, y: -30 },
  hover: { opacity: 1, y: 0 },
}

export function ProjectCard({ project, onSelect }) {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const reducedMotion = useReducedMotion()
  const canHover = useMediaQuery('(hover: hover)')
  const [focused, setFocused] = useState(false)
  const open = !project.soon
  const cover = theme === 'light' ? (project.coverLight ?? project.cover) : project.cover
  const { imageWidth, imagePosition, imageOffset, fadeBottom, background, backgroundLight } = project.card
  // The card's own color when the picture has a plain background of its own.
  const cardColor = (theme === 'light' ? backgroundLight : background) || undefined
  const descriptionId = `project-${project.slug}-description`

  return (
    <motion.button
      type="button"
      className={`${styles.root} ${open ? styles.clickable : styles.soon}`}
      aria-label={t.projects.openLabel.replace('{title}', project.title)}
      aria-describedby={descriptionId}
      aria-disabled={!open || undefined}
      initial="rest"
      animate={focused || !canHover ? 'hover' : 'rest'}
      whileHover="hover"
      whileTap={open && !reducedMotion ? { scale: 0.97 } : undefined}
      variants={rootVariants}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 22 }}
      onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onClick={(event) => open && onSelect?.(project, { byKeyboard: event.detail === 0 })}
    >
      <span className={styles.box}>
        {project.soon && <span className={styles.badge}>{t.projects.soon}</span>}
        <span className={styles.media} style={cardColor ? { backgroundColor: cardColor } : undefined}>
          <span className={styles.name}>{project.title}</span>
          {cover && (
            <img
              className={`${styles.image} ${imagePosition === 'bottom' ? styles.imageBottom : ''} ${imagePosition === 'center' ? styles.imageCenter : ''}`}
              src={cover}
              alt={project.coverAlt}
              width={imageWidth}
              style={imagePosition === 'center' ? { '--shift-x': `${imageOffset.x}px`, '--shift-y': `${imageOffset.y}px` } : undefined}
              draggable={false}
            />
          )}
          {fadeBottom && <span className={styles.fade} />}
        </span>
      </span>

      <motion.span
        className={styles.panel}
        variants={panelVariants}
        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 15 }}
      >
        <span className={styles.panelInner}>
          <span className={styles.panelFade} />
          <span id={descriptionId} className={styles.description}>
            {project.summary}
          </span>
        </span>
      </motion.span>
    </motion.button>
  )
}
