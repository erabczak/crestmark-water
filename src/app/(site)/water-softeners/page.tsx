import SystemPage from '@/components/SystemPage';
import { systemPages } from '@/content';
import { meta } from '@/lib/seo';

const d = systemPages['water-softeners'];
export const metadata = meta('/water-softeners', d.title, d.description);
export default function Page() { return <SystemPage slug="water-softeners" />; }
