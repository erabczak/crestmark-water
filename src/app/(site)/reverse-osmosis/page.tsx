import SystemPage from '@/components/SystemPage';
import { systemPages } from '@/content';
import { meta } from '@/lib/seo';

const d = systemPages['reverse-osmosis'];
export const metadata = meta('/reverse-osmosis', d.title, d.description);
export default function Page() { return <SystemPage slug="reverse-osmosis" />; }
