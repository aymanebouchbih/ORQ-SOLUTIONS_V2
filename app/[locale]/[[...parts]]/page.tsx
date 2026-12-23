import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage, isLocale, isPublic, locales, pages, routes, url } from '@/config/site';
import { copy, ui } from '@/content/site';
import { Shell } from '@/components/layout/shell';
import { About, Contact, Expertise, Home, Legal } from '@/components/sections/pages';

type Props = {params:Promise<{locale:string;parts?:string[]}>};
export function generateStaticParams() {
  return locales.flatMap(locale=>pages.map(page=>({locale,parts:routes[locale][page]?[routes[locale][page]]:[]})));
}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {locale,parts}=await params;
  const lang=isLocale(locale)?locale:'fr';
  const page=isLocale(locale)?getPage(locale,parts):undefined;
  const t=ui[lang];
  if (!page) return {title:t.notFound[0]+' | ORQ SOLUTIONS',robots:{index:false,follow:false}};
  const legal=page==='legal'||page==='privacy';
  const title=legal?(page==='legal'?(lang==='en'?'Legal Notice':t.legal):(lang==='en'?'Privacy Policy':t.privacy))+' | ORQ SOLUTIONS':copy[lang][page].title;
  const description=legal?(page==='legal'?t.legalDescription:t.privacyDescription):copy[lang][page].description;
  const canonical=url(lang,page);
  return {title,description,alternates:{canonical,languages:{fr:url('fr',page),en:url('en',page)}},
    robots:{index:isPublic&&!legal,follow:isPublic},
    openGraph:{type:'website',siteName:'ORQ SOLUTIONS',title,description,url:canonical,locale:lang==='fr'?'fr_MA':'en_GB',images:[{url:'/images/social-cover.jpg',width:1200,height:630,alt:'ORQ SOLUTIONS'}]}};
}
export default async function Page({params}:Props) {
  const {locale,parts}=await params;
  if (!isLocale(locale)) notFound();
  const page=getPage(locale,parts);
  if (!page) notFound();
  const Views={home:Home,expertise:Expertise,about:About,contact:Contact,legal:Legal,privacy:Legal};
  const View=Views[page];
  return <Shell locale={locale} page={page}>
    {page==='home' && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'Organization',name:'ORQ SOLUTIONS',url:'https://orqsolutions.com/',email:'office@orqsolutions.com',
    })}}/>}
    <View locale={locale} privacy={page==='privacy'}/>
  </Shell>;
}
