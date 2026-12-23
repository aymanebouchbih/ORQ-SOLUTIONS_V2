import Image from 'next/image';
import Link from 'next/link';
import { alternate, email, url, type Locale, type Page } from '@/config/site';
import { ui } from '@/content/site';
import { Action } from '@/components/ui/links';
import { MobileMenu } from './mobile-menu';

function Logo({ locale }: {locale:Locale}) {
  return <Link className="logo" href={url(locale)} aria-label={'ORQ SOLUTIONS · '+ui[locale].home}><Image src="/brand/orq-dark.png" alt="" width={81} height={44} unoptimized /></Link>;
}
export function Shell({locale, page, children}:{locale:Locale;page?:Page;children:React.ReactNode}) {
  const t=ui[locale];
  const other=alternate(locale);
  const langs=<div className="languages" aria-label={t.language}>{(['fr','en'] as const).map(lang=><Link key={lang} href={url(lang,page)} lang={lang} hrefLang={lang} aria-current={lang===locale?'true':undefined}>{lang.toUpperCase()}</Link>)}</div>;
  const nav=<nav aria-label={t.navigation}>{(['expertise','about'] as const).map(key=><Link key={key} href={url(locale,key)} aria-current={page===key?'page':undefined}>{t[key]}</Link>)}</nav>;
  return <>
    <a className="skip" href="#main">{t.jump}</a>
    <header className="header"><div className="wrap header-inner"><Logo locale={locale}/>
      <div className="desktop-nav">{nav}{langs}<Action href={url(locale,'contact')}>{t.project}</Action></div>
      <div className="mobile-nav">{langs}<MobileMenu label={t.menu} closeLabel={t.close}>{nav}<Action href={url(locale,'contact')}>{t.project}</Action></MobileMenu></div>
    </div></header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="footer"><div className="wrap footer-main"><div><Logo locale={locale}/><p>{t.company}</p></div>
      <nav aria-label={t.navigation}>{(['expertise','about','contact'] as const).map(key=><Link key={key} href={url(locale,key)}>{t[key]}</Link>)}</nav>
      <a className="footer-email" href={'mailto:'+email}><bdi>{email}</bdi> <span aria-hidden="true">↗</span></a>
    </div><div className="wrap footer-bottom"><span>© ORQ SOLUTIONS</span><Link href={url(locale,'legal')}>{t.legal}</Link><Link href={url(locale,'privacy')}>{t.privacy}</Link><Link href={url(other,page)} hrefLang={other} lang={other}>{other==='fr'?'Français':'English'}</Link></div></footer>
  </>;
}
