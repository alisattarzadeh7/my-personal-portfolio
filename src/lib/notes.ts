export const readingTime = (body = '') =>
  Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 210)) + ' min read'
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
