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
