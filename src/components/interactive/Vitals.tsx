import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { vitals } from '../../config/profile'
import { displayMetric, reduction } from '../../lib/metrics'
export default function Vitals() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const current = vitals[active]!
  return (
    <section className="demo" aria-label="Mobile performance comparison">
      <p className="eyebrow">Mobile p75 · Before and after</p>
      <p className="muted">
        Historical measurements from one representative production landing page. Lower is better.
      </p>
      <div className="choices" role="group" aria-label="Select a metric">
        {vitals.map((v, i) => (
          <button key={v.name} aria-pressed={i === active} onClick={() => setActive(i)}>
            <b>{v.name}</b>
            <span>
              {displayMetric(v.before, v)} → {displayMetric(v.after, v)}
            </span>
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="compare-title">
          <h2>{current.full}</h2>
          <strong>
            {current.after === 0
              ? '0.00 after'
              : reduction(current.before, current.after) + '% lower'}
          </strong>
        </div>
        {(['before', 'after'] as const).map((period) => (
          <div key={period} className="measure">
            <span>{period}</span>
            <div aria-hidden="true">
              <motion.div
                initial={false}
                animate={{ scaleX: current[period] / current.before }}
                transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
              />
            </div>
            <b>{displayMetric(current[period], current)}</b>
          </div>
        ))}
        <p className="muted">{current.detail}</p>
      </div>
    </section>
  )
}
