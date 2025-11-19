"use server";

import { db } from "./db";
import { employees } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function getEmployees() {
  return await db.select().from(employees);
}

export async function createEmployee(data: {
  name: string;
  email: string;
  title: string;
  department: string;
  avatar: string;
}) {
  await db.insert(employees).values(data);
  revalidatePath("/");
}

export async function updateEmployee(
  id: number,
  data: {
    name: string;
    email: string;
    title: string;
    department: string;
    avatar: string;
  }
) {
  await db.update(employees).set(data).where(eq(employees.id, id));
  revalidatePath("/");
}

export async function deleteEmployee(id: number) {
  await db.delete(employees).where(eq(employees.id, id));
  revalidatePath("/");
}