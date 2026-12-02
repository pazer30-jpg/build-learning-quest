# Build a Learning Quest

An agent skill for designing educational games in which learners explore a map, collect evidence and defend a decision. The skill includes design guidance for multiple subjects and a working browser prototype.

## Use the skill

Copy this repository into your agent's skills directory as `build-learning-quest`. For Codex, use `~/.codex/skills/build-learning-quest/`. The entry point is [SKILL.md](SKILL.md).

Example request:

> Use $build-learning-quest to create a 15-minute history investigation for ages 14–16. Give learners two conflicting accounts, let them collect evidence on a map, and ask them to revise their conclusion after a third witness appears.

## Try the included game

From the repository root, run:

```sh
python3 scripts/build_prototype.py assets/market.json market-quest.html
```

Open the generated HTML file in a browser. Visit Station Gate and East Pier, collect both fare schedules and decide which pass the courier should buy. The generator uses the Python standard library, and the generated game runs offline.

To build your own mission, copy [the sample data](assets/market.json), give it a unique ID and replace its stations, evidence and final question. The [mission patterns](references/mission-patterns.md) illustrate how to adapt the investigation to mathematics, science, history or literature.
