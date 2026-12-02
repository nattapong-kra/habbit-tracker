import type { Prisma } from '../generated/prisma/client.ts'

export type { User, Habit, Entry, Tag, HabitTag } from '../generated/prisma/client.ts'

// Note : Prisma Command
// ต้องการทำอะไร	               Prisma Command
// สร้างข้อมูล	                    create()
// อ่านข้อมูลทั้งหมด	             findMany()
// อ่านข้อมูลหนึ่งรายการ	          findUnique()
// ค้นหาข้อมูลรายการแรกที่ตรงเงื่อนไข	findFirst()
// แก้ไขข้อมูล	                   update()
// สร้างหรือแก้ไขในคำสั่งเดียว	       upsert()
// ลบข้อมูล	                      delete()
// สร้างหลายรายการ	              createMany()
// แก้ไขหลายรายการ	              updateMany()
// ลบหลายรายการ	                 deleteMany()

export type NewUser = Prisma.UserUncheckedCreateInput
export type NewHabit = Prisma.HabitUncheckedCreateInput
export type NewEntry = Prisma.EntryUncheckedCreateInput
export type NewTag = Prisma.TagUncheckedCreateInput
export type NewHabitTag = Prisma.HabitTagUncheckedCreateInput

// Note
// User	                        รูปแบบข้อมูล User
// UserCreateInput	            ข้อมูลสำหรับสร้าง User
// UserUncheckedCreateInput	    ข้อมูลสำหรับสร้าง User แบบกำหนด Foreign Key โดยตรงได้
// UserUpdateInput	            ข้อมูลสำหรับแก้ไข User
// UserUncheckedUpdateInput	    ข้อมูลสำหรับแก้ไข User แบบกำหนด Foreign Key โดยตรงได้
// UserWhereInput	            เงื่อนไขสำหรับค้นหา User
// UserWhereUniqueInput	        เงื่อนไขที่ใช้ระบุ User ด้วย Unique Field
// UserOrderByWithRelationInput	เงื่อนไขสำหรับเรียงลำดับข้อมูล
// UserSelect	                เลือกว่าจะเอา Field ไหนกลับมา
// UserInclude	                เลือกว่าจะดึงข้อมูล Relation ไหนมาด้วย