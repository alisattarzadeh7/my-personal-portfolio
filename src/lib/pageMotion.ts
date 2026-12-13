import { animate } from 'motion/mini'

const rows = [
  '.stats > div',
  '.skills > div',
  '.project',
  '.job',
  '.note',
  '.links > a',
  '.block-section > article',
  '.diagram li',
  '.branch > .node',
  '.toc > a',
  '.prose li',
  '.tags > li',
].join(', ')

const sections =
  '[data-reveal], .prose h2, .block-section > h2, .stats, .section-title, .demo, .next, footer'

export function setupMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const observer = new IntersectionObserver(
    (entries) => {
      // Only stagger siblings that crossed the viewport in the same frame.
      const order = new Map<Element, number>()
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const item = entry.target as HTMLElement
        observer.unobserve(item)
        if (reduced.matches || entry.boundingClientRect.top < 0) continue
        const group = item.parentElement!
        const index = order.get(group) ?? 0
        order.set(group, index + 1)
        const delay = Math.min(index, 5) * 65
        if (item.matches(rows)) {
          item.style.setProperty('--row-delay', delay + 'ms')
          item.classList.add('row-enter')
        } else if (entry.boundingClientRect.top > 100) {
          animate(
            item,
            { transform: ['translateY(16px)', 'translateY(0px)'] },
            { duration: 0.52, ease: [0.2, 0.8, 0.2, 1] },
          )
        }
        item.classList.add('in-view')
      }
    },
    { threshold: 0.02 },
  )

  document.querySelectorAll(sections + ', ' + rows).forEach((item) => observer.observe(item))
}
