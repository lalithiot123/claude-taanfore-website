import Link from 'next/link';
import { LogoMark } from './Icons';

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="J Arts — home" onClick={onClick}>
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">J Arts</span>
        <span className="logo__sub">Tanjore Paintings</span>
      </span>
    </Link>
  );
}
