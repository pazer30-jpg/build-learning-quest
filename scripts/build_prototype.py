"""Build a standalone English investigation prototype from a mission JSON file."""
import argparse
import json
import re
from pathlib import Path


def validate(mission):
    def require(condition, message):
        if not condition:
            raise ValueError(message)

    def filled(value):
        return isinstance(value, str) and bool(value.strip())

    require(isinstance(mission, dict), "Expected a mission object")
    require(re.fullmatch(r"[a-z0-9][a-z0-9-]*", str(mission.get("id", ""))), "Use a stable lowercase mission id")
    require(all(filled(mission.get(k)) for k in ("title", "mission")), "Missing title or mission")
    stops = mission.get("stops")
    require(isinstance(stops, list) and len(stops) >= 2, "Provide at least two evidence stations")
    ids = set()
    for stop in stops:
        require(isinstance(stop, dict) and all(filled(stop.get(k)) for k in ("id", "place", "character", "evidence", "source")), "Incomplete evidence station")
        require(stop["id"] not in ids, "Station ids must be unique")
        ids.add(stop["id"])
        require(all(type(stop.get(k)) in (float, int) and 10 <= stop[k] <= 90 for k in ("x", "y")), "Keep station coordinates between 10 and 90 percent")
    if "inquiry" in mission:
        inquiry = mission["inquiry"]
        prompts = ("opening", "witness", "investigator", "revision", "transferSource", "transferQuestion")
        require(isinstance(inquiry, dict) and all(filled(inquiry.get(k)) for k in prompts),
                "An extended case needs both perspectives, revision and an independent source and question")
        sources = inquiry.get("sources", {})
        require(isinstance(sources, dict) and set(sources) <= {"first", "second"}, "Unknown perspective source rule")
        for rule in sources.values():
            require(isinstance(rule, dict) and filled(rule.get("label")) and filled(rule.get("hint")), "A source rule needs a label and a corrective hint")
            accepted = rule.get("accept")
            require(isinstance(accepted, list) and accepted and all(filled(k) and k in ids for k in accepted), "Source rules must reference existing stations")
        first = sources.get("first", {}).get("accept", ids)
        second = sources.get("second", {}).get("accept", ids)
        require(any(a != b for a in first for b in second), "The two perspectives must allow distinct records")
    decision = mission.get("decision")
    require(isinstance(decision, dict) and filled(decision.get("question")), "Provide the final question")
    required = decision.get("requires")
    require(isinstance(required, list) and all(filled(key) for key in required) and len(set(required)) >= 2 and set(required) <= ids, "The decision must reference at least two existing stations")
    options = decision.get("options")
    require(isinstance(options, list) and len(options) >= 2, "Provide at least two choices")
    require(all(isinstance(o, dict) and filled(o.get("text")) and filled(o.get("feedback")) and type(o.get("correct")) is bool for o in options), "Each choice needs text, feedback and a boolean correct flag")
    require(sum(o["correct"] for o in options) == 1, "This prototype expects one defensible choice")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mission", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    template = Path(__file__).resolve().parents[1] / "assets" / "prototype.html"
    try:
        if args.output.resolve() in (template, template.parent / "inquiry.js", args.mission.resolve()):
            raise ValueError("Choose an output separate from the input files")
        mission = json.loads(args.mission.read_text(encoding="utf-8"))
        validate(mission)
        payload = json.dumps(mission, ensure_ascii=False, allow_nan=False).replace("<", r"\u003c")
        module = (template.parent / "inquiry.js").read_text(encoding="utf-8") if "inquiry" in mission else ""
        page = template.read_text(encoding="utf-8").replace("/*__INQUIRY_MODULE__*/", module)
        args.output.write_text(page.replace("__MISSION_JSON__", payload), encoding="utf-8")
    except (OSError, ValueError) as error:
        parser.exit(1, str(error) + "\n")


if __name__ == "__main__":
    main()
