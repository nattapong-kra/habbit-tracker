import { z } from 'zod'

export const insertUserSchema = z.object({
  email: z.string().max(255),
  username: z.string().max(50),
  password: z.string().max(255),
  firstName: z.string().max(50).optional(),
  lastName: z.string().max(50).optional(),
})

export const insertTagSchema = z.object({
  name: z.string().max(50),
  color: z.string().max(7).optional(),
})

export const insertEntrySchema = z.object({
  habitId: z.uuid(),
  note: z.string().optional(),
})