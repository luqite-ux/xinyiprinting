import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET
  const header = request.headers.get('x-revalidate-secret') || request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!secret || header !== secret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    revalidateTag('tenant-data', 'max')
  } catch {
    // ignore tag signature differences
  }
  for (const p of ['/', '/products', '/cases', '/factory', '/certifications', '/about', '/news', '/contact', '/sitemap.xml']) {
    revalidatePath(p)
  }
  return Response.json({ revalidated: true, at: new Date().toISOString() })
}
