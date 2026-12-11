'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { type SiteVariant, versions } from './versions';

const KEY = 'lf-verzie';

// Ukáže sa len v náhľade: adresa s ?verzie=1 (pamätá sa v rámci tabu) alebo zostavenie s NEXT_PUBLIC_SHOW_VERSIONS=true.
export function VersionSwitch({ active }: { active: SiteVariant }) {
  const always = process.env.NEXT_PUBLIC_SHOW_VERSIONS === 'true';
  const [show, setShow] = useState(always);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('verzie') === '1') sessionStorage.setItem(KEY, '1');
    setShow(always || sessionStorage.getItem(KEY) === '1');
  }, [always]);
  if (!show) return null;
  return (
    <nav className="version-switch" aria-label="Porovnať verzie stránky">
      {versions.map((v) => <Link key={v.id} href={v.href} aria-current={active === v.id ? 'page' : undefined}>{v.label}</Link>)}
    </nav>
  );
}
