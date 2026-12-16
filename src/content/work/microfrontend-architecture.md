---
title: From Monolith to Microfrontends
topic: Architecture & system design
visual: stack
order: 1
tools: [Astro, Fastify, React, TypeScript, SSR]
description: I designed the Astro and Fastify platform and led the migration to six micro-apps. Five teams can now release independently while sharing authentication and server rendering.
---

## The release problem

A change to a hotel search filter should be a decision for the team that owns hotel search. In a monolith, that change travels in the same release as unrelated work. Even a rollback can affect other teams.

At Alibaba Travels, I owned the architecture and led the migration. In 2025, I built the shared platform around **Astro and Fastify**. The result was **six independently deployable micro-apps** across five teams.

## Where I drew the boundaries

I split responsibilities according to what needed to change together.

- **Product teams** own the interfaces and behavior of each journey. Each micro-app can ship on its own.
- **The platform** handles server rendering, authentication, analytics, feature flags and progressive web app capabilities. A traveler should stay signed in as they move between products.
- **The design system** provides [shared React components](/work/design-system/) for interactions like dialogs and form controls. The team building a booking flow still decides when a dialog should open and what happens after confirmation.

## Following a request

Consider a traveler opening a landing page. Fastify handles the request. The Astro shell composes the initial HTML with the selected application's server output. React then makes the interactive parts of the page usable in the browser.

The handoff matters when an experiment changes the search form. The server and browser need to agree on which version to show. Otherwise, the form can change just as someone starts typing. I synchronized [GrowthBook evaluation across the six apps](/work/experimentation/) so an experiment could span that boundary.

## The cost of sharing code

A shared dependency can reduce duplicate downloads. It can also force two teams to upgrade together. My first question in a design review is whether both apps need the same live instance or just the same interface. A date picker is a good candidate for a reusable package. A half-completed reservation needs a much more deliberate agreement about state.

Server composition raises a similar performance question. If the shell waits for every fragment, a secondary panel can delay the search form. I look at [mobile loading and interaction data](/work/web-performance/) together to decide which work belongs on the initial path.

## How I review a release

I ask the team to walk through one change in both directions. Can the new app run with the current shell? If we roll the app back, will yesterday's version still render? Wherever a fixed release order is necessary, the teams still have a dependency to manage.
