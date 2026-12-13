---
title: When a fast React filter still feels slow
date: 2026-12-13
topic: React performance
description: A small search example shows how to separate the cost of filtering data from the cost of painting the results.
---

Imagine a search field above a long list of destinations. Typing the first letter feels sticky. You time the filter and it finishes almost immediately. Where did the rest of the interaction go?

## Start with the next paint

The user is waiting for two things. The letter should appear in the field and the list should reflect the query. The letter has the tighter deadline. In a simple controlled input, both updates can be part of the same render.

Here’s a small experiment. Mount this component in a React page and type a few letters, then select the query and delete it.

```tsx
import { useState } from 'react'

const names = Array.from({ length: 5000 }, (_, i) => 'City ' + i)

export default function Search() {
  const [query, setQuery] = useState('')
  const matches = names.filter((name) => name.includes(query))

  return (
    <>
      <label>
        Destination
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <ul>
        {matches.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  )
}
```

Deleting the query is particularly interesting. The filter examines the same number of strings on every keystroke. Clearing a narrow search can put thousands of elements back into the document at once.

## Change one variable

Record the interaction in the browser’s Performance panel using a production build. Look at the time before the input handler runs, the JavaScript work that follows and the rendering work before the next paint.

Now leave the filter alone and replace the list with a count. If the delay disappears, optimizing string comparison is unlikely to be the best use of time. Restore the list with just the first 30 matches to see how the cost scales with rendered rows.

## Give the input its own deadline

If showing the previous results briefly is acceptable, React can prioritize the controlled input. Add `memo` and `useDeferredValue` to the React import, move the expensive subtree into a separate component and pass it a deferred query.

```tsx
const Results = memo(function Results({ term }: { term: string }) {
  const matches = names.filter(name => name.includes(term))
  return <ul>{matches.map(name => <li key={name}>{name}</li>)}</ul>
})

// Inside Search, after useState
const term = useDeferredValue(query)

// Replace the original list with this element
<Results term={term} />
```

Remove the old filter from the parent, too. While the deferred value stays the same, the memoized child can skip the urgent render. If you pass a freshly created array into that child on every keystroke, the shallow comparison loses its benefit.

## Know what still costs time

Deferring work cannot interrupt a single long JavaScript function. React still has to commit the result, and the browser still has to lay out the rows. If the trace shows a large commit or expensive layout, consider pagination or a smaller result set with a clear way to see more.

Repeat the clearing experiment. Check both the time until the input updates and the time until the correct results appear. A responsive input paired with stale results can create a new problem if the user can select the wrong destination.
