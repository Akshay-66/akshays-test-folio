// app/api/project/[id]/route.js
import { prisma } from "@/lib/prisma";

export async function PATCH(req, { params }) {
  const body = await req.json();
  const updated = await prisma.Project.update({
    where: { id: Number(params.id) },
    data: body,
  });
  return Response.json(updated);
}

export async function DELETE(_, { params }) {
  const deleted = await prisma.Project.delete({
    where: { id: Number(params.id) },
  });
  return Response.json(deleted);
}
