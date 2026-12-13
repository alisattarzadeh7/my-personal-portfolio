import { useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
type Variant = 'primary' | 'outline'
function Button({
  variant = 'primary',
  type = 'button',
  ...props
}: ComponentPropsWithoutRef<'button'> & { variant?: Variant }) {
  return <button className={'btn ' + variant} type={type} {...props} />
}
export default function Playground() {
  const [variant, setVariant] = useState<Variant>('primary')
  const [theme, setTheme] = useState('light')
  const modal = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  return (
    <section className="demo" aria-label="Component playground">
      <p className="eyebrow">Component playground</p>
      <p className="muted">
        An original example for this portfolio. It contains no company source code.
      </p>
      <div className="controls">
        <label>
          Button style
          <select value={variant} onChange={(e) => setVariant(e.target.value as Variant)}>
            <option value="primary">Primary</option>
            <option value="outline">Outline</option>
          </select>
        </label>
        <label>
          Preview theme
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
      <div className="stage" data-preview={theme}>
        <motion.div
          key={variant}
          initial={reduced ? false : { scale: 0.96 }}
          animate={{ scale: 1 }}
        >
          <Button
            variant={variant}
            aria-haspopup="dialog"
            onClick={() => modal.current?.showModal()}
          >
            Open dialog
          </Button>
        </motion.div>
        <dialog ref={modal} aria-labelledby="modal-heading">
          <h2 id="modal-heading">Dialog preview</h2>
          <p>Press Escape or use the button below to return to the trigger.</p>
          <Button variant={variant} onClick={() => modal.current?.close()}>
            Close dialog
          </Button>
        </dialog>
      </div>
      <pre tabIndex={0} role="region" aria-label="Example component code">
        <code>
          {'<Button variant="' + variant + '" onClick={openDialog}>\n  Open dialog\n</Button>'}
        </code>
      </pre>
    </section>
  )
}
