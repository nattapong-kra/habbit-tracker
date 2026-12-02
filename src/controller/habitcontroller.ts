import type { Response } from "express";
import type { AuthenticatedRequest } from "../middleware/auth.ts";
import { prisma } from "../db/connection.ts";

export const createHabit = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, description, frequency, targetCount, tagIds } = req.body;
    const userId = req.user!.id;

    const result = await prisma.$transaction(async (tx) => {
      const newHabit = await tx.habit.create({
        data: { userId, name, description, frequency, targetCount },
      });

      // ถ้าส่ง tagIds มาด้วย ให้สร้างความสัมพันธ์ในตารางกลาง
      if (tagIds && tagIds.length > 0) {
        await tx.habitTag.createMany({
          data: tagIds.map((tagId: string) => ({
            habitId: newHabit.id,
            tagId,
          })),
        });
      }

      return newHabit;
    });

    res.status(201).json({
      message: "Habit created successfully",
      habit: result,
    });
  } catch (error) {
    console.error("Create habit error:", error);
    res.status(500).json({ error: "Failed to create habit" });
  }
};

export const getUserHabits = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user!.id;

    const userHabitsWithTags = await prisma.habit.findMany({
      where: { userId },
      include: {
        habitTags: {
          include: {
            tag: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // แผ่ Tag ออกมาให้อยู่ระดับเดียวกับ Habit
    const habitsWithTags = userHabitsWithTags.map((habit) => ({
      ...habit,
      tags: habit.habitTags.map((ht) => ht.tag),
      habitTags: undefined,
    }));

    res.json({ habits: habitsWithTags });
  } catch (error) {
    console.error("Get habits error:", error);
    res.status(500).json({ error: "Failed to fetch habits" });
  }
};

export const getHabitById = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const habit = await prisma.habit.findFirst({
      where: { id: id as string, userId },
      include: {
        habitTags: { include: { tag: true } },
        entries: {
          orderBy: { completion_date: "desc" },
          take: 10, // เอาแค่ 10 ครั้งล่าสุดพอ
        },
      },
    });

    if (!habit) {
      return res.status(404).json({ error: "Habit not found" });
    }
  } catch (error) {
    console.error("Get habits error:", error);
    res.status(500).json({ error: "Failed to fetch habits" });
  }
};

export const updateHabit = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;
    const { tagIds, ...updates } = req.body;

    const result = await prisma.$transaction(async (tx) => {
      const updatedHabit = await tx.habit.update({
        where: { id: id as string, userId },
        data: updates,
      });

      if (tagIds !== undefined) {
        // ลบความสัมพันธ์เดิมทิ้งก่อน แล้วค่อยใส่ชุดใหม่เข้าไป
        await tx.habitTag.deleteMany({ where: { habitId: id as string } });

        if (tagIds.length > 0) {
          await tx.habitTag.createMany({
            data: tagIds.map((tagId: string) => ({
              habitId: id,
              tagId,
            })),
          });
        }
      }

      return updatedHabit;
    });

    res.json({
      message: "Habit updated successfully",
      habit: result,
    });
  } catch (error: any) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Habit not found" });
    }
    console.error("Update habit error:", error);
    res.status(500).json({ error: "Failed to update habit" });
  }
};
