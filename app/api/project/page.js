// app/api/project/route.js
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const projects = await prisma.project.findMany();
//     return NextResponse.json(projects);
//   } catch (error) {
//     return NextResponse.json(
//       { error: "Failed to fetch projects" },
//       { status: 500 }
//     );
//   }
// }

// export async function GET() {
//   const data = [
//     { id: 1, title: "Project A" },
//     { id: 2, title: "Project B" },
//   ];

//   return NextResponse.json(data);
// }

// export async function GET() {
//   const projects = await prisma.Project.findMany();
//   return NextResponse.json(projects);
// }

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });

    return Response.json(projects);
  } catch (error) {
    console.error("Database error:", error);
    return Response.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  const body = await req.json();
  const project = await prisma.Project.create({ data: body });
  return Response.json(project);
}
