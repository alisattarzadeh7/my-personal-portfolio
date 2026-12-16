export function setupStack(stack: HTMLButtonElement) {
  const scene = stack.querySelector<HTMLElement>('.stack-scene')!
  const label = stack.querySelector('[data-action]')!
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  let progress = 0
  let start = 0
  let end = 1
  let scrollFrame = 0
  let manual: { at: number; closed: boolean } | undefined

  function position() {
    return Math.max(0, Math.min(1, (window.scrollY - start) / (end - start)))
  }

  function render(next: number, toggle = false) {
    if (progress === next) return
    if (!stack.hasAttribute('data-interacted')) stack.setAttribute('data-interacted', '')
    stack.toggleAttribute('data-manual', toggle)
    scene.style.setProperty('--collapse', String(next))
    if (progress >= 0.5 !== next >= 0.5) {
      label.textContent = next >= 0.5 ? 'Expand' : 'Collapse'
    }
    progress = next
  }

  function syncScroll() {
    scrollFrame = 0
    if (reduced.matches) return
    const at = position()
    if (!manual) return render(at)

    // After a toggle, interpolate from the chosen state toward the opposite edge.
    // Moving farther in the same direction keeps that state until scrolling reverses.
    if (manual.closed ? at >= manual.at : at <= manual.at) {
      manual.at = at
      return
    }
    render(manual.closed ? at / manual.at : (at - manual.at) / (1 - manual.at))
    if (at === 0 || at === 1) manual = undefined
  }

  function measure() {
    // Use layout coordinates so the entrance animation and pointer tilt don't affect the range.
    const top = stack.offsetTop
    start = Math.max(0, top - window.innerHeight * 0.7)
    end = top + stack.offsetHeight * 0.24
    syncScroll()
  }

  function onScroll() {
    if (!scrollFrame && !reduced.matches) scrollFrame = requestAnimationFrame(syncScroll)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) measure()
  })
  // The observer also delivers the initial size after layout. Reading offsetTop
  // synchronously while parsing the page would force an extra layout pass.
  new ResizeObserver(measure).observe(stack.closest('.hero') ?? stack)

  let frame = 0

  // Keep the hit area still while the three planes move through perspective.
  function reset() {
    cancelAnimationFrame(frame)
    scene.style.removeProperty('transform')
  }
  stack.addEventListener('pointermove', (event) => {
    if (reduced.matches || !fine.matches || event.pointerType === 'touch') return
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const rect = stack.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      scene.style.transform = 'rotateX(' + -y * 18 + 'deg) rotateY(' + x * 24 + 'deg)'
    })
  })
  stack.addEventListener('pointerleave', reset)
  stack.addEventListener('pointercancel', reset)
  reduced.addEventListener('change', () => {
    reset()
    manual = undefined
    render(reduced.matches ? 0 : position())
  })
  stack.onclick = () => {
    const closed = progress < 0.5
    manual = { at: position(), closed }
    render(closed ? 1 : 0, true)
  }
}
