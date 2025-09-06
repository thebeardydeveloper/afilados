import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { token } = await req.json()
    if (!token) return NextResponse.json({ error: 'Missing token' }, { status: 400 })

    const t = await prisma.emailVerificationToken.findUnique({ where: { token } })
    if (!t || t.expiresAt < new Date()) return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })

    await prisma.user.update({ where: { id: t.userId }, data: { emailVerified: new Date() } })
    await prisma.emailVerificationToken.delete({ where: { id: t.id } })

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
