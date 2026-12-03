import {
  AUTHOR,
  CATEGORIES,
  MARKETPLACE_NAME,
  PLUGIN_NAME,
  PUBLISHER,
  REPO,
  getAllSkills,
  rawSkillUrl,
  skillUrl,
} from '@/lib/skills'

export const dynamic = 'force-static'

// Machine-readable catalog so agents can discover and fetch skills.
export function GET() {
  const skills = getAllSkills()
  return Response.json({
    publisher: PUBLISHER,
    author: AUTHOR,
    license: 'MIT',
    repository: `https://github.com/${REPO}`,
    claude_code: {
      marketplace: `/plugin marketplace add ${REPO}`,
      install: `/plugin install ${PLUGIN_NAME}@${MARKETPLACE_NAME}`,
    },
    categories: CATEGORIES.map(({ slug, name, blurb }) => ({ slug, name, description: blurb })),
    count: skills.length,
    skills: skills.map((s) => ({
      name: s.name,
      title: s.title,
      summary: s.summary,
      description: s.description,
      category: s.category,
      tags: s.tags,
      version: s.version,
      license: s.license,
      related: s.related,
      url: skillUrl(s.name),
      skill_md: rawSkillUrl(s.name),
    })),
  })
}
