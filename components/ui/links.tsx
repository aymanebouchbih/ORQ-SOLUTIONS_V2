import Link from 'next/link';
import type { ReactNode } from 'react';
export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}
export function Action({ href, children, variant = 'primary' }: {href:string;children:ReactNode;variant?:'primary'|'outline'|'text'}) {
  return <Link href={href} className={'action '+variant}>{children}<Arrow diagonal={variant==='text'} /></Link>;
}
