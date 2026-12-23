import { headers } from 'next/headers';
import { url } from '@/config/site';
import { ui } from '@/content/site';
import { Shell } from '@/components/layout/shell';
import { Action } from '@/components/ui/links';
export default async function NotFound() {
  const locale=(await headers()).get('x-orq-locale')==='en'?'en':'fr';
  const [title,body,link]=ui[locale].notFound;
  return <Shell locale={locale}><section className="light section"><div className="wrap legal">
    <h1>{title}</h1><p>{body}</p><Action href={url(locale)}>{link}</Action>
  </div></section></Shell>;
}
