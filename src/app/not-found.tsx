import Link from 'next/link';
export default function NotFound() {
  return (<main className="grid min-h-[70vh] place-items-center bg-midnight px-5 text-center text-white"><div><h1 className="font-display text-5xl font-light">Page not found.</h1><p className="mt-3 text-[#c3d4e2]">The page you were looking for doesn&apos;t exist.</p><Link href="/" className="mt-7 inline-block rounded bg-turquoise px-6 py-4 font-semibold text-midnight">Back to home</Link></div></main>);
}
