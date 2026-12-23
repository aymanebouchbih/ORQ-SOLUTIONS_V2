import '../globals.css';
import type { Metadata } from 'next';
import { isLocale, isPublic, siteUrl } from '@/config/site';
export const metadata: Metadata = {metadataBase:siteUrl,robots:{index:isPublic,follow:isPublic}};
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}) {
  const {locale}=await params;
  return <html lang={isLocale(locale)?locale:'fr'} dir="ltr"><body>{children}</body></html>;
}
