import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1).max(100)
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }
    const { email, password, name } = parsed.data

    const exists = await prisma.user.findUnique({ where: { email } })
    if (exists) return NextResponse.json({ error: 'Email already in use' }, { status: 409 })

    const role = await prisma.role.findUnique({ where: { key: 'user' } })
    const passwordHash = await hash(password, 10)
    const user = await prisma.user.create({ data: { email, passwordHash, name, roleId: role?.id ?? (await fallbackUserRoleId()) } })

    const tokenRec = await prisma.emailVerificationToken.create({ data: { userId: user.id, token: crypto.randomUUID(), expiresAt: new Date(Date.now()+1000*60*60*24) } })

    // send email (best-effort)
    try { const { sendVerificationEmail } = await import('@/lib/email'); await sendVerificationEmail(email, tokenRec.token) } catch {}

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

async function fallbackUserRoleId() {
  const role = await prisma.role.upsert({ where: { key: 'user' }, update: {}, create: { key: 'user', name: 'User' } })
  return role.id
}
