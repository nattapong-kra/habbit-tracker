import { pathToFileURL } from "node:url";
import { prisma } from "./connection.ts";
import { hashPassword } from "../utils/passwords.ts";

const seed = async () => {
  console.log("🌱 Starting database seed...");

  try {

    // Delete all data from the database
    console.log("Clearing existing data...");
    await prisma.entry.deleteMany();
    await prisma.habitTag.deleteMany();
    await prisma.habit.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.user.deleteMany();

    // Create demo users
    console.log('Creating demo users...')
    const demoUser = await prisma.user.create({
        data: {
            email: 'demo@habittracker.com',
            username: 'demouser',
            password: await hashPassword('demo123'),
            firstName: 'Demo',
            lastName: 'User',
        },
    })

    // Create demp tags
    console.log('Creating tags...')
    const healthTag = await prisma.tag.create({
    data: { name: 'Health', color: '#10B981' },
    })

    // Create demo habits
    console.log('Creating demo habits...')
    const exerciseHabit = await prisma.habit.create({
        data: {
            userId: demoUser.id,
            name: 'Exercise',
            description: 'Daily workout routine',
            frequency: 'daily',
            targetCount: 1,
        },
    })

    // Add tag to habit
    await prisma.habitTag.create({
        data: {
          habitId: exerciseHabit.id,
          tagId: healthTag.id,
        },
    })

    // Add completion entries
    console.log('Adding completion entries...')
    const today = new Date()
    today.setHours(12, 0, 0, 0)

    for (let i = 0; i < 7; i++) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)

        await prisma.entry.create({
            data: {
            habitId: exerciseHabit.id,
            completion_date: date,
            note: i === 0 ? 'Great workout today!' : null,
            },
        })
    }

    // Log success message and login credentials
    console.log('✅ Database seeded successfully!')
    console.log('\n🔑 Login Credentials:')
    console.log(`Email: ${demoUser.email}`)
    console.log(`Username: ${demoUser.username}`)
    console.log('Password: demo123')

  } catch (e) {
    console.error("❌ seed failed", e);
    process.exit(1);
  }
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
    seed()
      .then(() => process.exit(0))
      .catch(() => process.exit(1))
}

export default seed;