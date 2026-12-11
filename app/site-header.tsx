import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { MobileMenu } from './interactions';
import { links } from './navigation';
import { assetPath } from './site-config';

export default function SiteHeader({ animated = false, homeHref }: { animated?: boolean; homeHref?: string }) {
  const resolvedHomeHref = homeHref ?? (animated ? '/prechadzka' : '/');
  return <header className="site-header">
    <div className="wrap topbar">
      <Link className="brand" href={resolvedHomeHref} aria-label="Lady Fitness — úvod"><Image src={assetPath('/logo.png')} alt="Lady Fitness Humenné" width={55} height={64} priority /></Link>
      <nav className="nav" aria-label="Hlavná navigácia">
        {links.slice(0, 7).map(([href, text]) => <a href={href} key={href}>{text}</a>)}
      </nav>
      <a className="button header-calc" href={assetPath('/kalkulacky/')}>Kalkulačky</a>
      <a className="button lime header-pass" href={assetPath('/permanentka/')}>Moja permanentka</a>
      <a className="button desktop-cta" href="#prva-navsteva">Poďme začať <ArrowUpRight size={20} aria-hidden="true" /></a>
      <MobileMenu />
    </div>
  </header>;
}
