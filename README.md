# Distilly (Agnes plugin)

Distill a person's experience, judgment, voice and ways of working into a reusable
**Person Profile** that an agent can load: messages, documents, interviews and public
sources → Person Profile → agent behaviour.

Formerly published as Colleague Skill / colleague-skill.

## What this plugin registers

- Skill `distilly` — the creator entrypoint. It routes a request to the matching flow:
  - owner setup ("get to know me") → `prompts/flows/owner.md`
  - create a distilled skill → `prompts/flows/create.md`
  - append material or correct a generated profile → `prompts/flows/evolve.md`
  - list, roll back or delete generated skills → `prompts/flows/manage.md`

The plugin resolves its own package root when it registers the skill and substitutes that
absolute path for the skill's `{distilly_skill_root}` placeholder, so the bundled
`prompts/` and `tools/` paths in the instructions point at the installed copy.

## Bundled tooling

`tools/` holds the Python helpers the flows call (`owner_profile.py`, `owner_sources.py`,
`skill_writer.py`, `skill_schema.py`, `version_manager.py`, host installers and the
Feishu / Slack / DingTalk collectors). Install their dependencies with:

```sh
python3 -m pip install -r "<package root>/requirements.txt"
```

Optional collector extras live in `requirements-optional.txt`. Generated skills are written
under `./skills/{colleague,relationship,celebrity}/<slug>/` in the user's workspace, or under
`--base-dir` when a global location is wanted.

## Limits

- The plugin registers the skill only; it does not install Python packages, hold platform
  credentials, or run network collectors on its own. Collectors authenticate through the
  user's own terminal (`--setup` / `--login`), never through the conversation.
- Generated skills are created and updated exclusively through `tools/skill_writer.py`.

## License

MIT — see `LICENSE`.
