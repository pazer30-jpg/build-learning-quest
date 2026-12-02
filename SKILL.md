---
name: build-learning-quest
description: Build or extend an educational investigation game for a chosen subject and age group. Use when the learner explores a map, meets characters, examines sources and makes decisions using evidence. Supports single missions, curriculum sequences and teacher feedback.
---

# Build a learning quest

Design a game in which a player's actions change what they can know. Identify the subject, age group, available sources and the skill learners should demonstrate at the end. Ask for the subject if it is missing. Once the direction is clear, make reversible assumptions about duration and platform and build a playable mission. Write the game in the learners' language.

## Start with the learning goal

- Frame one question that the evidence can settle. Define what a convincing explanation must establish and identify a likely misconception. When comparing fares, for example, learners may compare only the price per ride and overlook an activation fee.
- Choose evidence that fits the subject. In mathematics, use a table or calculation. In history, use a dated account from a particular perspective. In science, include the conditions under which an observation was made. In literature, use a passage the learner can revisit. Give each source a traceable reference. Label simulated data and distinguish dramatized dialogue from quoted speech.
- For a course, map each objective to a unit, an encounter and an observable learner action. Connect the units through one investigation question. Give each unit its own setting, dilemma and challenge. For exam preparation, align the units to the exam identifier, year and supplied or verified sources.
- Use the [mission patterns](references/mission-patterns.md) to adapt the mechanics to the discipline.

## Build the investigation

1. Start on a walkable map with a character the learner can move and a nearby destination they can identify. Give each place and witness a role in the investigation. Start encounters, sound or narration through a player action. Use original artwork and characters.
2. At each station, ask the player to do something that yields evidence. They might take a measurement, compare accounts, move a point, select a document or test a prediction. Show the result, its source and its context. Let players revisit it in an evidence journal.
3. Increase difficulty by changing the thinking required. Move from identifying a detail to connecting evidence, weighing explanations and applying the conclusion to a new case. Link justification prompts to the evidence the learner actually collected, using stable evidence IDs. Make hints point to a useful action in the game world.
4. End with a decision that has a consequence. Ask for reasoning tied to the learning goal, give specific feedback and save the learner's revision. For open responses, distinguish submission checks, self-assessment and evaluation of reasoning. In a multi-unit game, reveal a clue on the map that leads to the next station.

## Implement the game

Work with the project's existing engine and data model. Keep unit content separate from movement and progress tracking. Give investigations, evidence and attempts stable identifiers. Adapt the setting, lighting, pace and visual style to the subject.

For a small browser prototype, run the included generator from the skill directory with Python 3:

```sh
python3 scripts/build_prototype.py assets/market.json market-quest.html
```

Open `market-quest.html` in a browser. The example produces a single English-language investigation with clickable map stations, movement, evidence collection and a final decision. The browser saves the learner's choices and reasoning locally when storage is available. For another subject, copy the example mission data into the project, replace the content and rebuild. For another language, also localize the interface labels and set the document's text direction. For a 3D world, a longer course or a shared classroom, choose a game engine and data services suited to the requested experience.

## Include a teacher workflow when requested

Store the first answer, the revision after feedback and the independent response to new material separately. Choose rubric dimensions that fit the discipline, such as accuracy of the claim, choice of evidence and explanation of how the evidence supports the claim. Show which dimensions improved, which need work and which await evaluation. Link a teacher's recommendation to a location on the map, a focused task and a new response that can be compared with the baseline. Distinguish guided practice from independent mastery. Keep each student's records within their class.

## Verify the learner journey

Play as a new learner from entry to decision. Check that the next station can be found without outside instruction, the evidence supports the conclusion and an incorrect choice leads to a useful second attempt. Check save and resume, mobile readability, keyboard operation and reduced motion. In a course, verify a playable route through every unit. For a teacher dashboard, test submission, feedback and revision with separate student and teacher accounts. When publication is requested, deploy to the chosen destination and test its actual entry link.
