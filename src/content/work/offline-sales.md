---
title: Offline Sales Management
topic: Product engineering
order: 6
visual: sales
tools: [Vue 3, TypeScript, Pinia, TanStack Vue Query, Vitest, Cypress]
description: I designed the interface and led frontend development for a sales platform where staff manage travel orders, track payments and monitor activity in real time.
---

## Finding an order

Imagine an agent taking a call about a booking. The traveler remembers the destination and a few digits of the order number. The agent needs to find the right record and check whether payment went through.

At Alibaba Travels, I owned the frontend architecture, UX design and implementation of the offline sales platform. I built global search, advanced filters and pagination alongside real-time dashboards and role-based access controls.

The example above uses fictional orders. Try searching for **Shiraz**, then narrow the results to pending payments. Clear the search to see what else needs attention.

## Keeping the view consistent

One subtle problem with filters is that an empty page can tell two very different stories. A search might have no matches, or the agent might still be on page eight of a list that now fits on one page.

I used Pinia and TanStack Vue Query for state and data in the Vue application. For a list like this, I treat search, filters and page number as one request. Changing the filter should reset the page, and a late response to an earlier search should never replace the current results.

## Testing the workflow

I used Vitest and Cypress to test the platform. One scenario I’d include in a review is a payment that clears while an agent is looking at pending orders. The dashboard total should change, but the agent still needs to know what happened to the order they were reading. That’s where a small detail like keeping the order number in a confirmation message earns its place.
