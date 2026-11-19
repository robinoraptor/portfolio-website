import { useMemo } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { RadarChart } from '../ditherkit/radar-chart'
import { Radar } from '../ditherkit/radar'
import { Tooltip } from '../ditherkit/tooltip'
import styles from './ProjectContent.module.css'

// The top of the scale in project.md (`radar:`).
const MAX = 4

// The profile of a project's work as a dithered radar chart: one corner per field, the
// project's values in the accent color in front of the average of all projects in
// grey. Hovering a corner names the field and shows both values. (The chart itself
// is in ../ditherkit.) Loaded only when a project with a `radar` is opened.
export default function ProjectRadar({ project, average }) {
  const { t } = useLanguage()
  const text = t.projects.radar
  // Memoized: the chart replays its reveal whenever it is handed new data, so these
  // must keep their identity between renders.
  const data = useMemo(
    () =>
      Object.entries(text.axes).map(([key, label]) => ({
        field: label,
        average: average[key] ?? 0,
        project: project.radar[key] ?? 0,
      })),
    [text, average, project],
  )
  // The first entry is painted first, so the average sits behind the project.
  const config = useMemo(
    () => ({
      average: { label: text.average, color: 'grey' },
      project: { label: text.project, color: 'accent' },
    }),
    [text],
  )

  return (
    <figure className={styles.radar}>
      <h3 className={styles.label}>{text.heading}</h3>
      <div className={styles.chart}>
        <RadarChart data={data} config={config} nameKey="field" max={MAX} margins={{ top: 24, right: 56, bottom: 22, left: 56 }}>
          <Radar dataKey="average" variant="dotted" />
          <Radar dataKey="project" variant="gradient" />
          <Tooltip />
        </RadarChart>
      </div>
      <ul className={styles.legend}>
        <li>
          <span className={`${styles.swatch} ${styles.swatchProject}`} />
          {text.project}
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchAverage}`} />
          {text.average}
        </li>
      </ul>
      {/* The same values as text, for screen readers (the chart is a picture). */}
      <ul className={styles.srOnly}>
        {data.map((row) => (
          <li key={row.field}>
            {row.field}: {row.project} / {MAX}
          </li>
        ))}
      </ul>
    </figure>
  )
}
