import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const workspaces = await prisma.workspace.findMany();
  return NextResponse.json(workspaces);
}

export async function POST(request: Request) {
  try {
    const { name, color } = await request.json();
    
    // Auto-create a local user if missing
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: 'admin@local.test',
          name: 'Elchanan',
          passwordHash: 'dummy',
        }
      });
    }

    const workspace = await prisma.workspace.create({
      data: {
        userId: user.id,
        name,
        color: color || '#6366f1'
      }
    });

    return NextResponse.json(workspace);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create workspace' }, { status: 500 });
  }
}
