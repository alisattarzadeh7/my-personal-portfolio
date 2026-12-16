import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'

const defaultMetric = 'CLS'

export default function MetricTabs({ names }: { names: string[] }) {
  const [active, setActive] = useState(defaultMetric)
  const group = useRef<HTMLFieldSetElement>(null)
  const reduced = useReducedMotion()

  // Match a selection made before hydration or restored on browser navigation.
  useEffect(() => {
    const sync = () =>
      setActive(group.current?.querySelector<HTMLInputElement>(':checked')?.value ?? defaultMetric)
    sync()
    window.addEventListener('pageshow', sync)
    return () => window.removeEventListener('pageshow', sync)
  }, [])

  return (
    <LayoutGroup id="vitals">
      <fieldset className="choices" ref={group}>
        <legend className="sr-only">Select a metric</legend>
        {names.map((name) => (
          <label key={name}>
            <input
              className="sr-only"
              type="radio"
              name="metric"
              value={name}
              defaultChecked={name === defaultMetric}
              onChange={() => setActive(name)}
            />
            {active === name && (
              <motion.span
                aria-hidden="true"
                className="choice-highlight"
                layoutId="active-metric"
                initial={false}
                transition={{
                  layout: reduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 38 },
                }}
              />
            )}
            <b>{name}</b>
          </label>
        ))}
      </fieldset>
    </LayoutGroup>
  )
}
