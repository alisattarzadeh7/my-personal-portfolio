---
title: A/B Testing Across Six Apps
topic: Growth & experimentation
order: 2
visual: experiment
tools: [GrowthBook, A/B testing, Feature flags, SSR]
description: I built a self-hosted GrowthBook platform that five teams adopted. Homepage experiments contributed to a two-percentage-point increase in conversion.
---

## One decision across six apps

A traveler opens a page, finds the search form and starts typing. If the browser switches experiments as it takes over from the server, the form can move or lose that first input. The visitor experiences a broken page. The team measuring the experiment has another problem. Which version did that traveler actually see?

In 2025, I designed and built the shared experimentation platform at Alibaba Travels using self-hosted GrowthBook. Six micro-apps could ship independently. They needed to agree on which experience to show the same traveler.

## From server render to first interaction

I synchronized feature evaluation across server and client rendering. A consistent assignment depends on the visitor identifier, the targeting rules and the version of the experiment. If any of those inputs change during hydration, even the same evaluation logic can give a different answer.

The example above illustrates a progressive rollout. Each sample visitor keeps a fixed position in a group of 100. When you move the rollout from 10% to 50%, only visitors in the newly included range should switch. Both renderers should show the same version before and after the change.

## What to measure

I worked with product teams on hypotheses, success metrics and analysis. A rollout answers who can see a change. A controlled experiment helps the team decide whether that change works.

For example, a shorter search form might lead to more searches. If the goal is completed bookings, I would follow those searches through checkout before recommending a wider release. A lift in first clicks alone leaves that question open.

## Results

All **five product teams** adopted the platform across **six micro-apps**. It supported **40+ A/B experiments** and **20+ active feature flags**, including targeted releases and progressive rollouts. Homepage experiments contributed to a **two-percentage-point increase in conversion rate**.
