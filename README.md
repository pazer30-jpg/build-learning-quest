# Learning Quest Designer · Ages 15–18

An English-language skill for Claude and Codex. Give it a subject and a learning goal, and it helps you build a playable investigation. Learners collect evidence, compare perspectives, revise a claim and try the skill on unfamiliar material. The design draws on a classroom Bible investigation game and includes patterns for history, mathematics, science and literature.

## Install

**Claude (web or desktop):** Download [build-learning-quest.zip](https://github.com/pazer30-jpg/build-learning-quest/releases/latest/download/build-learning-quest.zip). In **Customize → Skills**, add/upload the ZIP and enable the skill. The archive contains a single top-level folder named `build-learning-quest`. See [Anthropic's custom skills guide](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills).

**Claude Code:** Extract that folder into `.claude/skills/` in your project, or into `~/.claude/skills/` for personal use. Start Claude Code and type `/build-learning-quest` followed by your request. See [Claude Code skills](https://code.claude.com/docs/en/skills).

**Codex:** Extract the same folder into `~/.codex/skills/` and invoke `$build-learning-quest`. The shared entry point is [SKILL.md](SKILL.md).

## Try it

> Build a playable 15-minute investigation in English for 16-year-olds. Two sources disagree about what happened at a railway station. Let me make a prediction, interview witnesses, compare evidence and revise my claim. Finish with a new source I must interpret independently. Label fictional records as simulated. Deliver a browser game I can try.

For a course, supply the syllabus, exam year, permitted sources, target language, available class time and intended devices. Ask for one representative chapter first if you want to evaluate the game before expanding it.

## Play the examples

Download [The Coat Case](https://github.com/pazer30-jpg/build-learning-quest/releases/latest/download/coat-case.html) or [The Road to the Fair](https://github.com/pazer30-jpg/build-learning-quest/releases/latest/download/market-quest.html) and open the HTML file locally. Both run offline. To regenerate them from the skill directory:

```sh
python3 scripts/build_prototype.py assets/coat-case.json coat-case.html
python3 scripts/build_prototype.py assets/market.json market-quest.html
```

**The Coat Case:** record a hypothesis before collecting three source records, write as Jacob and as an investigator, revise the claim and examine the discovery of the cup independently. Open writing is retained for review. The attached rubric describes how to assess it.

**The Road to the Fair:** visit two fare stations and calculate which plan is cheaper. Use this smaller example for a quick trial of the generator. Give a new mission its own ID when adapting the data so that its save stays separate.

The bundled examples use local browser storage. The [campaign guide](references/campaign-guide.md) covers design and testing for class accounts, delayed return, assessment, teacher feedback, accessible maps and narration when you ask the agent to build those features.
