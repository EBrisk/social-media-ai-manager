import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const defaultWorkspace = await prisma.workspace.findFirst();
    if (!defaultWorkspace) return NextResponse.json([]);

    const groups = await prisma.socialGroup.findMany({
      where: { workspaceId: defaultWorkspace.id },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(groups);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch groups' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let defaultWorkspace = await prisma.workspace.findFirst();
    
    // Quick user bootstrapping for local DB if somehow empty
    if (!defaultWorkspace) {
      const user = await prisma.user.create({ data: { email: 'admin@local.test', name: 'Admin', passwordHash: 'hash' } });
      defaultWorkspace = await prisma.workspace.create({ data: { userId: user.id, name: 'Default Workspace' } });
    }

    let parsedGroupData = body;

    // Simulate URL parsing logic if we received a direct URL
    if (body.url && !body.name) {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate scraping
      parsedGroupData = {
        name: `קבוצה שחולצה מהקישור`,
        platform: body.url.includes('linkedin') ? 'LinkedIn' : 'Facebook',
        url: body.url,
        memberCount: Math.floor(Math.random() * 5000) + 500,
        postsPerDay: parseFloat((Math.random() * 5).toFixed(1)),
        isAiDiscovered: false
      };
    }

    const group = await prisma.socialGroup.create({
      data: {
        workspaceId: defaultWorkspace.id,
        name: parsedGroupData.name,
        platform: parsedGroupData.platform || 'Facebook',
        url: parsedGroupData.url,
        memberCount: parsedGroupData.memberCount || 0,
        postsPerDay: parsedGroupData.postsPerDay || 0,
        isAiDiscovered: parsedGroupData.isAiDiscovered || false
      }
    });

    return NextResponse.json(group);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create group' }, { status: 500 });
  }
}
