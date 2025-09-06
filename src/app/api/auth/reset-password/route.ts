import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json()
    if (!token || !password) return NextResponse.json({ error: 'Missing token or password' }, { status: 400 })

    const t = await prisma.passwordResetToken.findUnique({ where: { token } })
    if (!t || t.expiresAt < new Date()) return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })

    const passwordHash = await hash(password, 10)
    await prisma.user.update({ where: { id: t.userId }, data: { passwordHash } })
    await prisma.passwordResetToken.delete({ where: { id: t.id } })

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
