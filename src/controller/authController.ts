import type { Request, Response } from "express";
import { prisma } from "../db/connection.ts";
import type { NewUser } from "../db/type.ts";
import { hashPassword } from "../utils/passwords.ts";
import { generateToken } from "../utils/jwt.ts";
import { comparePassword } from "../utils/passwords.ts";

export const register = async (
  // Note : Type = Request<URL Params, ResBody, ReqBody>
  req: Request<any, any, NewUser>,
  res: Response,
) => {
  try {
    const hashedPassword = await hashPassword(req.body.password);

    const user = await prisma.user.create({
      data: {
        ...req.body,
        password: hashedPassword,
      },
      omit: {
        password: true,
      },
    });

    const token = await generateToken({
      id: user.id,
      email: user.email,
      username: user.username,
    });

    return res.status(201).json({
      message: "User created",
      user,
      token,
    });
  } catch (e) {
    console.error("Registration error", e);
    res.status(500).json({ error: "Failed to create user" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isValidPassword = await comparePassword(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = await generateToken({
      id: user.id,
      email: user.email,
      username: user.username,
    });

    return res.status(200).json({
      message: "Login success",
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        createdAt: user.createdAt,
      },
      token,
    });
  } catch (e) {
    console.error("Login error", e);
    res.status(500).json({ error: "Failed to login" });
  }
};
