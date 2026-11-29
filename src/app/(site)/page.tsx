import { Landing } from '@/components/Landing';
import { HOME } from '@/lib/landing';
import { landingMetadata } from '@/lib/landing-meta';

export const metadata = landingMetadata(HOME);

export default function HomePage() {
  return <Landing config={HOME} />;
}
