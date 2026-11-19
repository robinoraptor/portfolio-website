import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { motion, useReducedMotion } from 'motion/react'
import styles from './ToggleGroup.module.css'

// A segmented control: a track with a chip that marks the pressed item(s). Items press
// down a little with a spring. `type="single"` (default) allows one pressed item,
// `type="multiple"` several; the value is always a list of strings (`value` /
// `defaultValue` / `onValueChange`).
const SPRING_SNAPPY = { bounce: 0, duration: 0.2, type: 'spring' }
const PRESS_SCALE = 0.97
const PRESS_TRANSITION = { duration: 0.15, ease: [0.23, 1, 0.32, 1] }

export function ToggleGroupRoot({ className = '', children, multiple, type, ...props }) {
  const isMultiple = multiple ?? type === 'multiple'
  return (
    <ToggleGroupPrimitive className={`${styles.root} ${className}`} multiple={isMultiple} {...props}>
      {children}
    </ToggleGroupPrimitive>
  )
}

export function ToggleGroupItem({ className = '', children, ...props }) {
  const reducedMotion = useReducedMotion()
  return (
    <TogglePrimitive
      className={`${styles.item} ${className}`}
      render={
        <motion.button
          type="button"
          transition={reducedMotion ? { duration: 0 } : SPRING_SNAPPY}
          whileTap={reducedMotion ? undefined : { scale: PRESS_SCALE, transition: PRESS_TRANSITION }}
        />
      }
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export default ToggleGroupRoot
