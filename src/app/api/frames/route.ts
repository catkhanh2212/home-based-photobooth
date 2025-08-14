import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  const dir = path.join(process.cwd(), 'public', 'frame');

  try {
    const files = fs.readdirSync(dir);
    const framePaths = files.map(file => `/frame/${file}`);
    return NextResponse.json(framePaths);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read frames folder' }, { status: 500 });
  }
}
