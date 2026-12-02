import { PrismaClient } from '../generated/prisma/client.ts'
import { PrismaPg } from '@prisma/adapter-pg'
import { env, isProd } from '../../env.ts'
import { remember } from '@epic-web/remember'

const createClient = (): PrismaClient => {
  const adapter = new PrismaPg({
    connectionString: env.DATABASE_URL,
  })
  return new PrismaClient({ adapter })
}

let prisma: PrismaClient

if (isProd()) {
  prisma = createClient()
} else {
  prisma = remember('prisma', () => createClient())
}

export { prisma }
export default prisma