import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';

import { getCurrentFriend } from '@/lib/current-friend';
import { authorizePhotoUpload } from '@/lib/photo-records';

export async function POST(request: Request) {
  const friend = await getCurrentFriend();
  if (!friend)
    return NextResponse.json({ error: 'Sign in first' }, { status: 401 });

  try {
    const body = (await request.json()) as HandleUploadBody;
    const uploadResponse = await handleUpload({
      request,
      body,
      onBeforeGenerateToken: (pathname, clientPayload) =>
        authorizePhotoUpload(friend.id, pathname, clientPayload),
    });
    return NextResponse.json(uploadResponse);
  } catch {
    return NextResponse.json(
      { error: "Couldn't start that upload" },
      { status: 400 },
    );
  }
}
