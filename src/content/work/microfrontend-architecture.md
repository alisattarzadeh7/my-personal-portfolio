---
title: Microfrontend Architecture
topic: Frontend architecture
visual: stack
order: 2
tools: [Astro, Fastify, React, TypeScript, SSR]
description: I designed and led the migration from a monolith to six independently deployable micro-apps so five teams could release independently.
---

## Overview

At Alibaba Travels, I led the move from one frontend application to six independently deployable micro-applications. The engineering question was where a team could safely make a change without coordinating a release with its neighbors.

## Engineering challenge

A monolith offers one dependency graph and one place to integrate changes. It also ties unrelated product changes to the same deployment. Splitting folders or creating more packages can clarify ownership while leaving that release constraint intact.

## Constraints

The browser still presents a single product. Server-rendered HTML must agree with the first client render. Navigation, authentication and common controls need consistent behavior even when applications ship at different times.

## Investigation and technical reasoning

A useful way to test a boundary is to imagine rolling one side back. Can yesterday’s application still render inside today’s shell? If the shell needs to know about every new feature state, a separate build buys little autonomy.

I favor boundaries around complete user journeys with a clear owner. Sharing a button is relatively cheap. Sharing the state of a half-completed workflow across deployments creates a protocol that every release must respect.

## Architecture

In 2025, I designed and built an orchestration platform using Astro and Fastify. It combined server-side rendering (SSR) with shared authentication, feature flags, analytics and progressive web app capabilities. The micro-apps used React, TypeScript and shared frontend packages. The diagram illustrates the responsibilities of these layers at a high level.

In this model Fastify handles a request, and the Astro shell composes the initial document with the selected application’s server output. React hydrates the interactive regions. The server and browser need a consistent view of initial props and compatible assets, or React may have to rebuild part of the tree.

Shared authentication provides a consistent session boundary. Shared components provide familiar controls. Versioning those dependencies lets teams adopt compatible changes on their own schedules.

## Engineering tradeoffs

Independent releases introduce version skew. Bundling a dependency per app simplifies isolation but can increase transfer and execution costs. Sharing it at runtime saves bytes while tightening compatibility requirements. I would start by measuring duplication on a real journey and identifying which dependencies require a single instance.

SSR also makes latency a composition problem. If the shell waits for every fragment, a slow secondary region can delay critical content. Each boundary needs an explicit answer about what the page can render when that region is unavailable.

## Results

Six micro-applications can be deployed independently. Multiple teams can deliver changes within those boundaries while continuing to use shared frontend infrastructure.

## Lessons learned

The most revealing design review is a release rehearsal. Take one breaking change, write down the order in which the consumer and provider can ship, and reverse it. Wherever the order is mandatory, there is still coordination to design for.
