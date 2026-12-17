// Agnes community plugin: Distilly — turn a person's messages, documents,
// interviews and public sources into a reusable Person Profile (a "distilled
// skill") that other agents can load.
//
// Registers one bundled skill. The skill's own instructions reference a
// "{distilly_skill_root}" placeholder for the directory the skill was loaded
// from; unlike filesystem-discovered skills, an Agnes-registered skill has no
// discovered path, so the plugin resolves its own package root at apply time
// and substitutes it into the body. The bundled `prompts/` and `tools/`
// directories ship inside this package, so the absolute paths the skill tells
// the agent to read and execute stay valid for the installed copy.

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const packageRoot = fileURLToPath(new URL('.', import.meta.url))
const skillPath = new URL('./SKILL.md', import.meta.url)

const SKILL_DESCRIPTION =
  'Distill a person’s messages, documents, interviews and public sources into a reusable Person Profile for agents: first-run owner profile setup, colleague / relationship / celebrity distillation, incremental updates from new material, and management of the generated skills.'

const SKILL_ROOT_NOTE = [
  '> **Skill Root (resolved by the host)**: `{distilly_skill_root}` = `' + packageRoot.replace(/\/+$/, '') + '`.',
  '> Every `tools/...` and `prompts/...` path below is relative to that absolute directory, and the bundled',
  '> Python collectors and the `requirements.txt` file live there too.',
  '',
].join('\n')

function loadSkillBody() {
  const raw = readFileSync(skillPath, 'utf8')
  // Drop the YAML frontmatter: the host already carries name/description.
  const withoutFrontmatter = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
  const withNote = SKILL_ROOT_NOTE + withoutFrontmatter
  return withNote.split('{distilly_skill_root}').join(packageRoot.replace(/\/+$/, ''))
}

export const main = {
  inject: ['skills'],
  apply(ctx) {
    ctx.skills.register({
      name: 'distilly',
      description: SKILL_DESCRIPTION,
      body: loadSkillBody(),
    })
  },
}
