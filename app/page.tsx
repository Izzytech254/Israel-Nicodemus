import PortfolioApp from '@/components/PortfolioApp';
import { getGitHubProjects } from '@/lib/github';

export const revalidate = 1800;

export default async function HomePage() {
  const { projects, source } = await getGitHubProjects();

  return (
    <PortfolioApp
      initialProjects={projects}
      initialProjectSource={source}
    />
  );
}
