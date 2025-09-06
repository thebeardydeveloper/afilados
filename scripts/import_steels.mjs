import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PrismaClient } from '@prisma/client'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const prisma = new PrismaClient()

async function run() {
  const dataPath = path.join(__dirname, '..', 'data', 'steels.json')
  const raw = fs.readFileSync(dataPath, 'utf-8')
  const list = JSON.parse(raw)

  for (const s of list) {
    const slug = s.slug
    const steel = await prisma.steel.upsert({
      where: { slug },
      update: { code: s.code, updatedAt: new Date() },
      create: { slug, code: s.code }
    })

    // locales
    for (const loc of s.locales) {
      await prisma.steelLocale.upsert({
        where: { steelId_locale: { steelId: steel.id, locale: loc.locale } },
        update: { name: loc.name, description: loc.description ?? null, notes: loc.notes ?? null },
        create: { steelId: steel.id, locale: loc.locale, name: loc.name, description: loc.description ?? null, notes: loc.notes ?? null }
      })
    }

    // compositions
    await prisma.composition.deleteMany({ where: { steelId: steel.id } })
    for (const cmp of s.compositions) {
      await prisma.composition.create({ data: { steelId: steel.id, element: cmp.element, percent: cmp.percent } })
    }

    // aliases
    await prisma.steelAlias.deleteMany({ where: { steelId: steel.id } })
    for (const a of s.aliases ?? []) {
      await prisma.steelAlias.create({ data: { steelId: steel.id, alias: a } })
    }

    // heat treat (simple)
    await prisma.heatTreat.deleteMany({ where: { steelId: steel.id } })
    for (const ht of s.heatTreats ?? []) {
      await prisma.heatTreat.create({ data: { steelId: steel.id, austenitizeTempC: ht.austenitizeTempC ?? null, soakMinutes: ht.soakMinutes ?? null, quench: ht.quench ?? null, cryo: ht.cryo ?? null, temperTempC: ht.temperTempC ?? null, temperCycles: ht.temperCycles ?? null, hardnessHRC: ht.hardnessHRC ?? null, notes: ht.notes ?? null } })
    }

    // sources
    await prisma.steelSource.deleteMany({ where: { steelId: steel.id } })
    for (const src of s.sources ?? []) {
      await prisma.steelSource.create({ data: { steelId: steel.id, url: src.url, title: src.title ?? null, publisher: src.publisher ?? null } })
    }

    console.log('Upserted steel', slug)
  }
}

run().catch((e) => { console.error(e); process.exit(1) }).finally(async () => { await prisma.$disconnect() })
