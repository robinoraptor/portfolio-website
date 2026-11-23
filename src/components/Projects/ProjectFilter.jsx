import { Select } from '@base-ui/react/select'
import { useLanguage } from '../../context/LanguageContext'
import chevronIcon from '../../assets/icons/chevron-down.svg'
import checkIcon from '../../assets/icons/check.svg'
import styles from './ProjectFilter.module.css'

// The dropdown next to the heading that decides which projects are in the pile: the
// featured ones, all of them, or one category. `options` is a list of `{ value, label,
// count }` for the two standard entries (`featured`, `all`) and `categories` for the
// categories; the labels of the standard entries come from `filter` in projects.md. The
// dropdown itself is Base UI's Select (keyboard operation, screen reader roles).
export function ProjectFilter({ value, onChange, standard, categories }) {
  const { t } = useLanguage()
  const text = t.projects.filter
  const labelOf = (option) => `${option.label} (${option.count})`
  const items = [...standard, ...categories].map((option) => ({ value: option.value, label: labelOf(option) }))

  const item = (option) => (
    <Select.Item key={option.value} value={option.value} className={styles.item}>
      <Select.ItemIndicator className={styles.indicator}>
        <span className={styles.check} style={{ '--icon': `url("${checkIcon}")` }} aria-hidden="true" />
      </Select.ItemIndicator>
      <Select.ItemText className={styles.text}>{labelOf(option)}</Select.ItemText>
    </Select.Item>
  )

  return (
    <Select.Root items={items} value={value} onValueChange={(next) => next && onChange(next)}>
      <Select.Trigger className={styles.trigger} aria-label={text.label}>
        <Select.Value className={styles.value} />
        <Select.Icon className={styles.icon}>
          <span className={styles.chevron} style={{ '--icon': `url("${chevronIcon}")` }} aria-hidden="true" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className={styles.positioner} sideOffset={8} align="end" alignItemWithTrigger={false}>
          <Select.Popup className={styles.popup}>
            <Select.List className={styles.list}>
              {standard.map(item)}
              {categories.length > 0 && (
                <Select.Group>
                  <Select.GroupLabel className={styles.groupLabel}>{text.categories}</Select.GroupLabel>
                  {categories.map(item)}
                </Select.Group>
              )}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
