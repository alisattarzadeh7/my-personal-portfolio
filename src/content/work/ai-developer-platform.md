---
title: AI Engineering Knowledge Platform
topic: Developer tools
order: 4
visual: retrieval
tools: [Python, FastAPI, Qdrant, MCP, FastEmbed]
description: I built an internal knowledge platform that supports 50+ technical staff with semantic search and context-aware retrieval of engineering documentation.
---

## Overview

When I work in an unfamiliar part of a codebase, the hard part is often finding the decision that explains the code. In 2026, I designed and built an internal platform at Alibaba Travels that uses retrieval-augmented generation (RAG) to bring engineering documentation and repository context into AI coding tools.

## Engineering challenge

A developer may ask “How do I keep a page interactive after server rendering?” while the relevant document uses the word “hydration.” Exact text search is excellent for a known symbol. It can miss a conceptual match when the vocabulary differs.

## Constraints

An agent has limited room for context. A long document can bury the one paragraph that matters. A fragment that is too short may omit a version restriction or a warning. Similar guidance from two projects can be contradictory.

## Investigation and technical reasoning

Semantic search represents a question and candidate passages as vectors. Nearness is a signal of related meaning. It cannot establish that the passage is authoritative or applies to the current project.

Metadata filtering can restrict candidates by project, document type or version before ranking. That is particularly helpful for ambiguous terms such as “shell.” A filter is only as reliable as the metadata assigned during ingestion.

## Architecture

I used Python, FastEmbed, Qdrant, FastAPI and the Model Context Protocol (MCP). The model above separates document processing from the path a coding tool uses to request knowledge.

FastEmbed produces vector representations and Qdrant provides vector search. FastAPI provides an application boundary. MCP gives a coding agent a standard way to discover and call retrieval tools.

In a retrieval-augmented generation workflow, an agent requests passages relevant to a question and uses them as context when drafting a response. For example, a developer investigating hydration could compare the retrieved guidance with the current component before accepting a proposed change.

## Engineering tradeoffs

Larger passages preserve examples but consume more context. Smaller passages rank more precisely but can separate a rule from its exception. Overlap can help, at the cost of duplicate results. I would evaluate these decisions with questions whose correct source is known, including cases where no source should match.

## Results

The platform supports knowledge discovery for **50+ technical staff**. Semantic search helps engineers find relevant documentation even when the words in a question differ from the terminology in a guide. Coding agents can request that context through MCP.

## Lessons learned

I want a retrieval tool to help an engineer check an answer. One way to review it is to inspect the retrieved passages before looking at the generated response. This separates a search failure from a reasoning error.
