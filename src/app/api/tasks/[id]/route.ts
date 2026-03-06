import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export const GET = async (
  req: NextRequest,
  { params }: { params: { id: string } },
) => {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!id) {
    return NextResponse.json({ error: "Task ID is required" }, { status: 400 });
  }
  const task = await prisma.task.findFirst({ where: { id: id } });
  if (!task) {
    return NextResponse.json({ error: "task not found" }, { status: 404 });
  }
  return NextResponse.json(task);
};

export const DELETE = async (
  req: NextRequest,
  { params }: { params: { id: string } },
) => {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!id) {
    return NextResponse.json({ error: "task is not found" }, { status: 404 });
  }

  const task = await prisma.task.findFirst({ where: { id: id } });
  if (!task) {
    return NextResponse.json({ error: "task is not found" }, { status: 404 });
  }
  await prisma.task.delete({ where: { id: id } });
  return NextResponse.json({ message: "task deleted successfully" });
};

export const PUT = async (
  req: NextRequest,
  { params }: { params: { id: string } },
) => {
  const { id } = await params;

  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!id) {
    return NextResponse.json({ error: "task is not found" }, { status: 404 });
  }

  const {title,description,status} = await req.json();
  if (!title && !description && !status) {
    return NextResponse.json({error:"the field is required"},{status:400})

  }
  const task = await prisma.task.findFirst({where : {id:id}})
  if (!task) {
    return NextResponse.json({error:"task is not founf"},{status:404})

  }
  const updatedTask = await prisma.task.update({
    where: {id:id},
    data : {
        title : title || task.title,
        description : description || task.description,
        status : status || task.status
    }
  })
  return NextResponse.json(updatedTask);
};
