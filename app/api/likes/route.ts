import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

const STORE_PATH = path.join(os.tmpdir(), 'izzytech254-hero-likes.json');

let memoryCount: number | null = null;

async function readLikeCount(): Promise<number> {
  if (memoryCount !== null) {
    return memoryCount;
  }

  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as { count?: unknown };
    const value =
      typeof parsed.count === 'number' && Number.isFinite(parsed.count)
        ? Math.max(0, Math.floor(parsed.count))
        : 0;
    memoryCount = value;
    return value;
  } catch {
    memoryCount = 0;
    return 0;
  }
}

async function writeLikeCount(nextCount: number): Promise<number> {
  const safeCount = Math.max(0, Math.floor(nextCount));
  memoryCount = safeCount;
  try {
    await fs.writeFile(STORE_PATH, JSON.stringify({ count: safeCount }), 'utf8');
  } catch {
    // Keep in-memory value even if tmp directory is read-only
  }
  return safeCount;
}

export async function GET() {
  const count = await readLikeCount();
  return NextResponse.json(
    { count },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { action?: unknown };
    const action = body.action === 'unlike' ? 'unlike' : 'like';
    const current = await readLikeCount();
    const delta = action === 'unlike' ? -1 : 1;
    const count = await writeLikeCount(current + delta);

    return NextResponse.json({ count });
  } catch {
    const count = await readLikeCount();
    return NextResponse.json({ count }, { status: 400 });
  }
}
