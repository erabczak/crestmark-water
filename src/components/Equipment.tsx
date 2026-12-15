import Image from 'next/image';
import type { Illustration } from '@/content';

/**
 * Shows supplied Crestmark photography when a path is given; otherwise a clean
 * vector illustration in brand colors (no invented product details).
 */
export default function Equipment({ art, photo, alt, className = '' }: { art: Illustration; photo?: string; alt: string; className?: string }) {
  if (photo) return <Image src={photo} alt={alt} width={1200} height={1200} className={`h-auto w-full object-contain ${className}`} sizes="(max-width: 768px) 100vw, 50vw" />;
  return <span className={className} role="img" aria-label={alt}>{art === 'ro' ? <Ro /> : art === 'package' ? <Pkg /> : <TankSvg dark={art === 'carbon'} />}</span>;
}

function Tank({ x = 0, h = 300, w = 100, fill = '#0a3556' }: { x?: number; h?: number; w?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={w * 0.18} y={0} width={w * 0.64} height={h * 0.12} rx={4} fill="#0b1520" />
      <rect x={w * 0.3} y={h * 0.12} width={w * 0.4} height={h * 0.04} fill="#1e2c3a" />
      <rect x={0} y={h * 0.16} width={w} height={h * 0.84} rx={w / 2} ry={w * 0.18} fill={fill} />
      <rect x={w * 0.08} y={h * 0.5} width={w * 0.84} height={h * 0.1} fill="#00C7DC" />
      <text x={w / 2} y={h * 0.565} fontFamily="var(--font-display), sans-serif" fontWeight={700} fontSize={w * 0.1} letterSpacing={1} textAnchor="middle" fill="#00152B">CRESTMARK</text>
      <rect x={w * 0.12} y={h * 0.2} width={w * 0.08} height={h * 0.74} rx={3} fill="#fff" opacity={0.08} />
    </g>
  );
}
const TankSvg = ({ dark }: { dark?: boolean }) => (
  <svg viewBox="0 0 120 300" className="mx-auto h-auto w-full max-w-[130px]"><Tank x={10} h={290} w={100} fill={dark ? '#1c2f40' : '#0a3556'} /></svg>
);
const Filters = ({ n = 4, gap = 52, w = 36, h = 150 }) => (
  <>{Array.from({ length: n }, (_, i) => (
    <g key={i}><rect x={12 + i * gap} y={16} width={w} height={h} rx={10} fill="#dfe8ef" stroke="#b9c7d3" /><rect x={12 + i * gap} y={16} width={w} height={20} fill="#0a3556" /></g>
  ))}</>
);
const Ro = () => (
  <svg viewBox="0 0 300 220" className="mx-auto h-auto w-full max-w-[300px]">
    <rect x={0} y={0} width={230} height={16} rx={3} fill="#0b1520" /><Filters />
    <rect x={10} y={166} width={210} height={10} fill="#0b1520" />
    <circle cx={268} cy={130} r={28} fill="#0a3556" />
    <rect x={30} y={85} width={150} height={16} fill="#00C7DC" />
    <text x={105} y={97} fontWeight={700} fontSize={10} letterSpacing={1.5} textAnchor="middle" fill="#00152B">CRESTMARK</text>
  </svg>
);
const Pkg = () => (
  <svg viewBox="0 0 520 330" className="h-auto w-full">
    <ellipse cx={260} cy={320} rx={250} ry={10} fill="#000" opacity={0.25} />
    <rect x={170} y={150} width={120} height={170} rx={10} fill="#0d1d2c" />
    <Tank x={40} h={320} w={110} />
    <g transform="translate(320 120)"><rect width={190} height={12} rx={3} fill="#0b1520" /><Filters gap={44} w={30} h={150} /></g>
  </svg>
);
