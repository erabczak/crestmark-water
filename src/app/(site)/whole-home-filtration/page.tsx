import SystemPage from '@/components/SystemPage';
import { systemPages } from '@/content';
import { meta } from '@/lib/seo';

const d = systemPages['whole-home-filtration'];
export const metadata = meta('/whole-home-filtration', d.title, d.description);
export default function Page() { return <SystemPage slug="whole-home-filtration" />; }
