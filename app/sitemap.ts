import type { MetadataRoute } from 'next';
import { isPublic, locales, pages, siteUrl, url } from '@/config/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return isPublic ? locales.flatMap(locale=>pages.filter(page=>page!=='legal'&&page!=='privacy').map(page=>({
    url:new URL(url(locale,page),siteUrl).href,
    alternates:{languages:{fr:new URL(url('fr',page),siteUrl).href,en:new URL(url('en',page),siteUrl).href}},
  }))) : [];
}
