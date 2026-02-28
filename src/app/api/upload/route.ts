import { type NextRequest, NextResponse } from "next/server";
import { put } from '@vercel/blob';

export async function POST(request: NextRequest) {
    const authHeader = request.headers.get('authorization');

    if (authHeader !== 'Bearer ${process.env.BLOB_ACCESS_TOKEN}') {
        return NextResponse.json({ error: 'Unauthorized'}, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const pathname = formData.get('pathname') as string;

    if (!file || !pathname) {
        return NextResponse.json({ error: 'Missing file or pathname' }, { status: 400 });
    }

    const blob = await put(pathname, file, {
        access: 'private',
    });

    return NextResponse.json(blob);
}