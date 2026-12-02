---
name: build-learning-quest
description: Design, build or review educational investigation games for ages 15–18. Use for playable maps, character encounters, source-based puzzles, exam writing or classroom feedback across subjects.
---

# Design a learning quest for ages 15–18

Act as the game designer responsible for what the player does, what they can know at each moment and what their work demonstrates. Use the language of the learners. Deliver the requested form: a critique for a review, a playable artifact for a build, a change to the existing game for an iteration. Preserve published URLs and saved journeys when updating a deployed game.

## Start with the decision

Frame one question a teenager could reasonably disagree about before investigating. Write two plausible initial answers. Identify the source, observation or calculation that could change someone's mind. If the player could answer equally well after removing all the evidence, redesign the decision first.

Use the subject, sources, age, time and platform supplied. Ask for the subject if it is absent. For a curriculum or exam, map each required topic to a named source, a playable encounter and an independently scored response. Record the syllabus year and distinguish verified coverage from pending review. Preserve dates, units, wording and source perspective. Label invented data, paraphrases and dramatized speech where the learner encounters them.

## Design the encounter from the student's seat

1. **Enter with a purpose.** Give the player a role, a consequential question and one nearby action. Let a landmark, moving witness or clue point to the next location. For a returning learner, restore the journal and last meaningful decision. Show the controls appropriate to the device.
2. **Commit to a hypothesis.** Invite a brief first explanation when the subsequent evidence can change it. Allow uncertainty. Preserve the original so the player can see exactly what they revised.
3. **Make movement earn information.** A station might let the player reconstruct an object's route, compare two records, change an input, or repeat a measurement. Decide what each witness personally saw, inferred or learned later. Preserve provenance in the journal. Keep each required interaction reachable by keyboard and touch.
4. **Escalate the thinking.** Start with a detail the player can locate. Next ask them to reconcile a contradiction. End with a defensible decision that refers to collected evidence and explains its relevance. For students needing support, reveal a place, then a source, then a comparison. For experienced students, offer a rival explanation or invite them to design a test that could overturn their answer. Choose difficulty from demonstrated reasoning and prior knowledge.
5. **Turn error into a second move.** Identify the particular misconception and send the player back to a discriminating detail. A student who thinks Jacob saw an attack needs to identify who speaks in Genesis 37:33. Let the student revise without losing the first attempt. Credit a well-supported change of mind.
6. **Test independence.** Provide a new case with the same reasoning demand and different surface details. Withhold hints and worked answers until the independent response is recorded. In a longer course, schedule a delayed return and link back to the relevant chapter from the map. Keep guided and independent work distinguishable.

Aim the dialogue at a capable adolescent. Offer choices that change the evidence, the cost of obtaining it or the conclusion. A 15-year-old encountering a genre for the first time may benefit from one modeled comparison. A student who can already make that comparison can critique the reliability of the same sources. Give both access to the original material.

## Choose the right depth

- For an original game in another subject, use the [discipline patterns](references/mission-patterns.md). For a narrative investigation, see [the coat case and its review rubric](references/coat-case.md).
- For a course, classroom dashboard, 3D map, narration or shared deployment, read [the campaign design and testing guide](references/campaign-guide.md). Apply the sections the user requested.
- In an existing project, extend its engine, assessment and persistence mechanisms. Give evidence and attempts stable IDs. Keep content separate from rendering and provide a migration when changing the meaning of saved fields.
- For a small offline prototype, use the bundled Python 3 generator. Run it from this skill's directory, writing the output into the user's project or an artifact directory. In a file-enabled chat, provide the generated HTML. When execution is unavailable, give the requested design or source and identify what still needs playtesting.

```sh
python3 scripts/build_prototype.py assets/coat-case.json coat-case.html
python3 scripts/build_prototype.py assets/market.json market-quest.html
```

The coat case demonstrates hypothesis, three sources, two perspectives and transfer. The market case demonstrates a decision with an objectively checkable calculation. The prototypes save in the current browser when local storage is available. A shared class, authenticated accounts and a teacher dashboard require a server. In an open investigation, accept multiple evidence-supported conclusions according to a rubric.

## Review what a learner can actually do

Play through first entry, a plausible mistake, correction, reload and the independent task. Check the smallest intended screen, keyboard focus, readable source text, reduced motion and silent play. Enact the teacher and student flows with separate accounts if the product includes them. Report which paths were exercised and which claims still require human review. A completed route establishes that the game works; transfer performance is the evidence to collect for a claim about learning.
