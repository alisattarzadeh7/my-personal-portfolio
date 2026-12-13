---
title: Frontend Performance Engineering
topic: Web performance
order: 1
visual: performance
tools: [Core Web Vitals, React, TypeScript, SSR]
description: I led performance work on the homepage and travel landing pages. On one production page, p75 LCP fell from 4.6s to 1.5s and INP from 822ms to 180ms.
---

## Overview

A traveler can see the search form and still be unable to use it. That distinction shaped how I approached performance at Alibaba Travels. I led work on the homepage and multiple landing pages, looking at when content appeared, when the interface responded and whether controls stayed in place.

## Engineering challenge

On the representative page, mobile visitors at the 75th percentile waited 4.6 seconds for the largest content to paint. Interaction latency was a separate problem. At 822 milliseconds, there was time for someone to tap a second time before seeing feedback from the first tap.

## Constraints

The initial HTML, images and interactive React components compete for resources. A low-end phone can finish downloading a script and still spend significant time parsing and executing it. Moving that work later risks putting it directly in the path of the first interaction.

## Investigation and technical reasoning

**Real User Monitoring (RUM)** records what happens in visitors’ browsers. A controlled lab trace can help explain one slow visit. Field data tells us how common that experience is. At **p75**, roughly three quarters of measured values are at or below the reported value. Each metric has its own distribution.

I separate the investigation into three questions.

- **LCP** — Was the main resource discovered late, slow to transfer or waiting for the browser to render it? A smaller image helps only part of that sequence.
- **INP** — Did a tap wait behind an existing task, spend time inside an event handler or wait for layout and paint? Optimizing the handler alone can leave most of the delay intact.
- **CLS** — Which element changed size before the movement? The control that moves is often a bystander.

## Implementation

I led bundle optimization, code splitting and hydration work alongside image and rendering improvements. The useful boundary for splitting is the point at which a feature first needs to respond. An initial search control and a panel several screens down have different deadlines.

Reducing long tasks gives the browser opportunities to handle input. For animation, moving a visual with a transform can avoid repeated layout. For images, sizing the reserved space and optimizing the file address different problems.

## Engineering tradeoffs

A smaller initial bundle can introduce a request waterfall at interaction time. Aggressive image prioritization can delay other critical resources. I prefer to evaluate the first meaningful interaction alongside first paint, especially under CPU slowdown.

## Results

On **one representative production landing page**, mobile p75 LCP decreased by 67% and INP by 78%, rounded to whole percentages. CLS moved from 0.33 to 0.00. Other pages showed similar positive trends. These figures describe only the measured page and cannot isolate the effect of any single change.

## Lessons learned

A fast first paint can hide a busy main thread. I now treat “can I use the first control yet?” as a separate review question. A reported CLS of zero at p75 also leaves room for shifts on some visits.

[Read the Web Vitals definitions on web.dev](https://web.dev/articles/vitals)
