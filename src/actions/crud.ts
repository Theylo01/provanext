"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function addAgenda(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const nome = formData.get("nome") as string;
  const email = formData.get("email") as string;
  const telefone = formData.get("telefone") as string;

  await prisma.agenda.create({
    data: {
      nome,
      email,
      telefone,
      userId,
    },
  });

  revalidatePath("/dashboard");
}

export async function updateAgenda(id: string, formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }
  
  const nome = formData.get("nome") as string;
  const email = formData.get("email") as string;
  const telefone = formData.get("telefone") as string;

  await prisma.agenda.update({
    where: {
      id,
      userId,
    },
    data: {
      nome,
      email,
      telefone,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteAgenda(id: string) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  await prisma.agenda.delete({
    where: {
      id,
      userId,
    },
  });

  revalidatePath("/dashboard");
}