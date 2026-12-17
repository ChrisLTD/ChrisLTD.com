---
layout: post
title: A good year for tinkering with AI
categories: dev
---

There's been plenty of talk this year about what AI means for the future of software engineering. I've enjoyed that conversation a lot less than I've enjoyed actually building things.

Somewhere along the way I rediscovered the joy of tinkering with software, which I didn't expect. These are a few of the things that got me there. I'm not going to claim it's a definitive list, and not all of them are AI tools, but they're all part of how I build with AI now.

## exe.dev

I can spin up an app in an isolated environment from anywhere, including my phone. If I have an idea on the subway, I can start building it before I get home. I don't have to worry about polluting my local development environment, provisioning infrastructure, or figuring out where to host the thing, and that removes a surprising amount of friction.

So far I've used it to give this site a dark mode and a few other nice-to-haves I'd been putting off, and to build a [cocktail recipe app](https://cocktails.exe.xyz/) that's generated from a pile of static recipes.

It's also made me treat software as more disposable. Not everything needs to become a project. Sometimes twenty minutes is enough to find out if an idea works.

## Claude Code

Amazing models with an amazing harness. The models get most of the attention, but I've come to appreciate how much the tooling around them matters. Context management, planning, tool calling, and the ergonomics of talking to an agent all shape the experience.

It's also made me more willing to wander outside my areas of expertise. Picking up an unfamiliar language, trying a new framework, or reopening a codebase I haven't touched in five years is a lot less daunting than it used to be.

## Ghostty

A fast, rock-solid terminal emulator for running Claude Code, Codex, and everything else.

I find it funny that all this futuristic technology has made the humble terminal more central to my day. Between terminal-based coding agents, Neovim, and tmux, I spend a lot of time in windows that don't look futuristic at all, and I'm fine with that.

## Playwright CLI

As a front-end engineer, I need to see new functionality working as it's being built. Giving an agent a browser it can click around in, inspect, and check its own work against makes for a much better feedback loop. It also means I spend less time as the go-between, telling the agent what the app just did.

Generating code is only one part of building software. Verifying that it does what you intended is the part I find more interesting.

## A second opinion from another model

I have Claude Code and Codex review each other's work, and sometimes Copilot joins in. Each model reviews the change on its own, then gets sent the findings it missed and is asked to verify or refute them. A finding that survives that is a lot easier to trust than one model's opinion.

A second review used to mean waiting on another person. Now it's cheap enough that I can run one before a teammate ever sees the PR.

## git-spice and worktrunk

Two more tools that aren't AI. git-spice manages stacks of dependent branches, and worktrunk manages git worktrees.

Agents can write a lot of code quickly, which makes it easy to end up with a PR nobody wants to review. Stacking lets me break that work into a series of small PRs, one reviewable change per branch. Worktrees give each task its own checkout, so an agent can keep working on one branch while I'm in another.

## Chezmoi

A dotfile manager isn't an AI tool, but it's how I keep my agent skills in sync across machines and harnesses. I write a skill once, and it's there wherever I'm working and whichever agent I'm using. [^dotfiles]

## DeepSeek Flash

An incredibly quick and cheap way to play around with personal projects.

I appreciate what the expensive frontier models can do, but I'm just as excited about intelligence getting cheap and plentiful. When I'm not thinking about what each experiment costs, I'm more likely to try something silly, explore a few approaches, or build a little utility that might only ever have one user.

## Making software for the fun of it

I've spent much of my professional life thinking about scalability, maintainability, architecture, and the long-term consequences of technical decisions.

Those things still matter. But it's nice to build something without any of them in mind. A little utility for myself. An experiment with a new technology. An app that solves an incredibly specific problem nobody else has.

Some of these projects will never see the light of day. Some will get used once and thrown away. A few might turn into something useful.

AI has made building software cheaper, but what I notice more is how much easier it is to start. The thing I'm most grateful for this year is that being a hobbyist programmer is fun again.

[^dotfiles]: My [dotfiles](https://github.com/ChrisLTD/dotfiles/) are public if you want to see how it's set up.
