# Prompt for your AI assistant

> **Version.** This document describes the development line `Choupo-dev`, which https://www.choupo.org/app runs and which every assistant document here describes.  The latest stable release is `Choupo-2608`; the one page that describes that release instead of the development line is the model catalogue, https://www.choupo.org/models/ (static copy: https://www.choupo.org/llm/models.md).

Paste this one sentence into your AI assistant (ChatGPT, Claude, any assistant that can read a web page). It learns Choupo from Choupo's own instructions, comes back and asks what you want to do (design or simulate a process, optimise an existing one, fit a model to your measured data, explore a property, learn a method); you answer in plain words and it works with you in stages.

## The prompt

```text
I want to work with Choupo (https://www.choupo.org): learn it first from https://www.choupo.org/llm/start-here.md (if you cannot open that page, tell me and I will paste it; never work from memory of Choupo), then ask me, in my language, what I want to do.
```

Have at hand: the product, the rate, the purity, where the feed comes from and any measured data you hold. Run each case the assistant gives you in the app at https://www.choupo.org/app (File, Open Case from .zip, or paste its reply; File, Complete 0/; Run) and tell it what you saw.
