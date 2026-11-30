import { NextResponse } from 'next/server';
import { getGitHubProjects } from '@/lib/github';

export async function GET() {
  const data = await getGitHubProjects();
  return NextResponse.json(data);
}
