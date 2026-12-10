import { getAllSkills, getSkill } from '@/lib/skills'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return getAllSkills().map((s) => ({ slug: s.name }))
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const skill = getSkill(slug)
  if (!skill) return new Response('Not found', { status: 404 })
  return new Response(skill.raw, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `inline; filename="SKILL.md"`,
    },
  })
}
