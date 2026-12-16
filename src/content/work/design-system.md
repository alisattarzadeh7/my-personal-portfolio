---
title: A React Library for Five Teams
topic: Design systems
order: 4
visual: design
tools: [React, TypeScript, Storybook, Tailwind CSS, HeroUI, CSS variables, Framer Motion]
description: I built a React design system from scratch. Five teams adopted its accessible components and Storybook examples for common interactions.
---

## Overview

In 2026, I built the design system and shared React component libraries at Alibaba Travels from scratch. A component becomes useful across teams when its behavior is as predictable as its appearance. A dialog, for example, needs to return keyboard focus to a sensible place every time it closes.

## Engineering challenge

Two controls can look identical in a design review and behave differently inside a form. A button without an explicit type can submit the form. A clickable wrapper can leave keyboard users unable to reach the action. Repeating these decisions across teams creates unnecessary opportunities for divergence.

## Constraints

Five teams need room to compose different experiences. Too few extension points drive consumers to copy components. Too many switches make the valid combinations difficult to understand and test.

## Investigation and technical reasoning

I separate decisions about visual intent from decisions about behavior. A primary action might submit a form or open a dialog. Its color should say nothing about which of those happens. Keeping native button attributes available also lets a consumer use established browser behavior.

## Implementation

The system used React, TypeScript, HeroUI, Tailwind CSS, CSS variables, Storybook and Framer Motion. The playground above is an original example of how I think about those boundaries.

A semantic token like `--ink` can change with the theme. A variant can select a pair of foreground and background tokens. That leaves keyboard activation, disabled behavior and form participation with the native element.

In the example, use Tab to focus the trigger, Enter or Space to open it and Escape to dismiss the dialog. The dialog owns its title and focus behavior. The trigger owns the action. Storybook is a useful place to document these interactions alongside long labels and alternate themes.

## Engineering tradeoffs

An escape hatch for arbitrary styles solves a local problem quickly but makes future theme changes harder to predict. I prefer to expose a small set of recurring design decisions and use composition for layout. A new variant should earn its place through a repeatable use case.

## Results

Five engineering teams adopted the shared React component library and design system. They have a common implementation to reuse and a shared place to maintain design patterns.

## Lessons learned

A component API includes what happens when nobody passes a prop. The default focus treatment, button type and accessible name deserve the same review as the most polished example.
