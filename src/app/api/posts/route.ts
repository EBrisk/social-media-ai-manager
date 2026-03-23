import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { workspaceId, baseContent, scheduledFor, variants, mediaUrl } = body;
    
    if (!baseContent) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Auto-seed a default user and workspace for local prototyping
    let defaultWorkspace = await prisma.workspace.findFirst();
    if (!defaultWorkspace) {
      const user = await prisma.user.create({
        data: {
          email: 'admin@local.test',
          name: 'Elchanan',
          passwordHash: 'dummy_hash',
        }
      });
      defaultWorkspace = await prisma.workspace.create({
        data: {
          userId: user.id,
          name: 'Business 1 (Tech SaaS)'
        }
      });
    }

    const finalWorkspaceId = workspaceId || defaultWorkspace.id;

    const post = await prisma.post.create({
      data: {
        workspaceId: finalWorkspaceId,
        baseContent,
        status: scheduledFor ? 'Scheduled' : 'Draft',
        scheduledFor: scheduledFor ? new Date(scheduledFor) : null,
        variants: {
          create: variants?.map((v: any) => ({
            platform: v.platform,
            modifiedContent: v.modifiedContent,
            targetGroupId: v.targetGroupId || null
          })) || []
        },
        ...(mediaUrl && {
          mediaAssets: {
            create: [{ url: mediaUrl, type: 'Image', isAiGenerated: true }]
          }
        })
      },
      include: {
        variants: true,
        mediaAssets: true
      }
    });

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const posts = await prisma.post.findMany({
      include: {
        workspace: true,
        variants: {
          include: { targetGroup: true }
        },
        mediaAssets: true
      },
      orderBy: { scheduledFor: 'asc' }
    });
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
