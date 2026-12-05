import PortfolioApp from '@/components/PortfolioApp';
import { getServerFirebaseConfig } from '@/lib/firebase-server-config';
import { getGitHubProjects } from '@/lib/github';

export const revalidate = 1800;

export default async function HomePage() {
  const { projects, source } = await getGitHubProjects();
  const firebaseConfig = getServerFirebaseConfig();

  return (
    <PortfolioApp
      initialProjects={projects}
      initialProjectSource={source}
      firebaseConfig={firebaseConfig}
    />
  );
}
