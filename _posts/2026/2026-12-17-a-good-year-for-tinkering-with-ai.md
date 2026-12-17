---
layout: post
title: A good year for tinkering with AI
categories: dev
---

There's been incessant talk this year about how AI is changing[^change] software engineering. I don't want to address that here, but I thought it would be worth highlighting a few of the tools I've used to tinker and build with AI in 2026.

## [exe.dev](https://exe.dev/)

For just $15 a month, I can instantly create up to 50 apps in an isolated environment, from anywhere, with an LLM agent already attached. If I have an idea on the bus, I can have an agent build it before I get home. I don't have to worry about polluting my local environment, deploying it, and figuring out auth to share it with friends.

So far I've used it to update this very site's dependencies, add a testing framework, and set up a dark mode. I also built a [cocktail recipe app](https://cocktails.exe.xyz/) that's generated from a set of static text files.


## [Claude Code](https://claude.com/product/claude-code)

Opus and Fable get most of the attention, but I've come to appreciate how much the harness itself matters. For instance, its auto mode requires far less babysitting than Codex, and its ability to drive Chrome has been solid.

## [Ghostty](https://ghostty.org/)

A fast, reliable terminal emulator for running Claude Code, Codex, Neovim, etc.

It's funny that all this futuristic AI technology has meant I live inside the terminal more than ever.

## [Playwright](https://github.com/microsoft/playwright)

As a front-end focused engineer, I need to see new functionality in the UI as it's being built. Playwright and its [CLI](https://github.com/microsoft/playwright-cli) give an agent a scriptable way to click around, inspect, screenshot, and take videos of its own work for me to review.

## [Git-spice](https://abhinav.github.io/git-spice/)

Agents can spit out code[^slop] at an incredible rate. Splitting up that work so a human can review it is a big part of my day-to-day process. Stacking branches with Git-spice helps break up PRs into manageable little chunks with better ergonomics than trying to manage it yourself with raw git commands.

## [Chezmoi](https://www.chezmoi.io/)

Chezmoi, the dotfile manager, is how I keep my agent skills in sync across machines and harnesses. I write a skill once, and it's there wherever I'm working.[^dotfiles]

## [DeepSeek Flash](https://www.deepseek.com/)

A quick and cheap way to play around with personal projects. I've spent hours building things in exe.dev with DeepSeek Flash and barely spent a dollar. 

As a side note, it's reassuring that even if OpenAI and Anthropic went belly-up tomorrow, we'd be left with impressive open weight models from DeepSeek, GLM, and Kimi.

## A good year for tinkering

Between cheap models, AI native dev environments, and capable agents, the barrier between me having an idea and building something has dropped through the floor. It's a good time to be a tinkerer.

[^change]: Some might say destroying.

[^slop]: And sometimes slop.

[^dotfiles]: My [dotfiles](https://github.com/ChrisLTD/dotfiles/) are public if you want to see how it's set up.

