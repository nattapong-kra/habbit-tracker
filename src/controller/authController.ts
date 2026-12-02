import type { Request, Response } from 'express'
import { prisma } from '../db/connection.ts'
import type { NewUser } from '../db/type.ts'
import { hashPassword } from '../utils/passwords.ts'
import { generateToken } from '../utils/jwt.ts'

export const register = async (
  // Note : Type = Request<URL Params, ResBody, ReqBody>
  req: Request<any, any, NewUser>,
  res: Response
) => {
  try {
    const hashedPassword = await hashPassword(req.body.password)

    const user = await prisma.user.create({
        data: {
            ...req.body,
            password: hashedPassword,
        },
        omit: {
            password: true,
        },
    })

    const token = await generateToken({
        id: user.id,
        email: user.email,
        username: user.username,
    })

    return res.status(201).json({
        message: 'User created',
        user,
        token,
    })
  } catch (e) {
    console.error('Registration error', e)
    res.status(500).json({ error: 'Failed to create user' })
  }
}