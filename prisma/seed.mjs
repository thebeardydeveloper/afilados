import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const roles = [
    { key: 'admin', name: 'Admin', description: 'Full access' },
    { key: 'editor', name: 'Editor', description: 'Can edit and publish content' },
    { key: 'moderator', name: 'Moderator', description: 'Can moderate posts/comments' },
    { key: 'user', name: 'User', description: 'Regular user' },
  ]

  for (const r of roles) {
    await prisma.role.upsert({
      where: { key: r.key },
      update: {},
      create: r,
    })
  }

  console.log('Seeded roles')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
