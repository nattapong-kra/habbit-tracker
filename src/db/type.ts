import type { Prisma } from '../generated/prisma/client.ts'

export type { User, Habit, Entry, Tag, HabitTag } from '../generated/prisma/client.ts'

export type NewUser = Prisma.UserUncheckedCreateInput
export type NewHabit = Prisma.HabitUncheckedCreateInput
export type NewEntry = Prisma.EntryUncheckedCreateInput
export type NewTag = Prisma.TagUncheckedCreateInput
export type NewHabitTag = Prisma.HabitTagUncheckedCreateInput