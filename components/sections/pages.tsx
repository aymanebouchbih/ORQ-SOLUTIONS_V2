import { email, url, type Locale } from '@/config/site';
import { anchors, copy, expertiseIds, ui } from '@/content/site';
import { Action, Arrow } from '@/components/ui/links';
import { Art } from '@/components/visuals/art';
import { ContactForm } from './contact-form';
import Link from 'next/link';

type Section = {title:string;body:string;ctas:string[]};
function Intro({ title, body, ctas, locale, type }: Section & {locale:Locale;type:'home'|'expertise'|'about'|'contact'}) {
  const t=ui[locale];
  return <section className={'hero hero-'+type}><div className="wrap hero-grid">
    <div className="hero-copy"><p className="eyebrow"><i/>{type==='home'?t.company:t[type]}</p>
      <h1>{type==='home' ? title.split(locale==='fr'?'au service':'for your').map((part,index)=>index===0 ? part : <em key={part}>{(locale==='fr'?'au service':'for your')+part}</em>) : title}</h1>
      <p className="lede">{body}</p>
      {type!=='contact' && <div className="actions"><Action href={url(locale,type==='about'?'expertise':'contact')}>{ctas[0]}</Action>{ctas[1] && <Action href={url(locale,'expertise')} variant="outline">{ctas[1]}</Action>}</div>}
    </div>
    {type!=='contact' && <Art kind={type==='about'?'transformation':'orbit'} hero />}
  </div></section>;
}
function End({ data, locale }: {data:Section;locale:Locale}) {
  return <section className="end"><div className="wrap end-grid"><div><h2>{data.title}</h2><p>{data.body}</p></div><Action href={url(locale,'contact')}>{data.ctas[0]}</Action></div></section>;
}
function Steps({locale}:{locale:Locale}) {
  const t=ui[locale];
  return <ol className="steps">{t.steps.map((step,index)=><li key={step}><span>0{index+1}</span><h3>{step}</h3><p>{t.stepDescriptions[index]}</p></li>)}</ol>;
}
export function Home({locale}:{locale:Locale}) {
  const [hero,problems,expertise,approach,company,contact]=copy[locale].home.sections;
  const domains=copy[locale].expertise.sections.slice(1,5);
  const t=ui[locale];
  return <>
    <Intro {...hero} locale={locale} type="home"/>
    <section className="light section"><div className="wrap editorial"><div><h2>{problems.title}</h2><p>{problems.body}</p></div><ul className="problem-list">{t.problems.map(problem=><li key={problem}><Arrow diagonal/>{problem}</li>)}</ul></div></section>
    <section className="dark section"><div className="wrap"><div className="editorial section-heading"><h2>{expertise.title}</h2><p>{expertise.body}</p></div>
      <div className="domain-list">{domains.map((domain,index)=><Link className="domain-link" key={domain.title} href={url(locale,'expertise')+'#'+anchors[locale][index]}><span className="index">0{index+1}</span><h3>{domain.title}</h3><Art kind={expertiseIds[index]} /><Arrow diagonal/></Link>)}</div>
      <Action href={url(locale,'expertise')} variant="text">{expertise.ctas[0]}</Action>
    </div></section>
    <section className="light section"><div className="wrap"><div className="editorial section-heading"><h2>{approach.title}</h2><div><p>{approach.body}</p><Action href={url(locale,'about')} variant="text">{approach.ctas[0]}</Action></div></div><Steps locale={locale}/></div></section>
    <section className="dark section company"><div className="wrap editorial"><Art kind="transformation"/><div><h2>{company.title}</h2><p>{company.body}</p><Action href={url(locale,'about')} variant="text">{company.ctas[0]}</Action></div></div></section>
    <End data={contact} locale={locale}/>
  </>;
}
export function Expertise({locale}:{locale:Locale}) {
  const [hero,...rest]=copy[locale].expertise.sections;
  const domains=rest.slice(0,4);
  const end=rest[4];
  const t=ui[locale];
  return <><Intro {...hero} locale={locale} type="expertise"/>
    <div className="light"><nav className="wrap anchor-nav" aria-label={t.expertise}>{domains.map(({title},i)=><a key={title} href={'#'+anchors[locale][i]}>{title} <Arrow diagonal/></a>)}</nav>
      {domains.map((domain,i)=><section id={anchors[locale][i]} className="section expertise-detail" key={domain.title}><div className="wrap editorial"><div><p className="index">0{i+1}</p><h2>{domain.title}</h2><p>{domain.body}</p><aside><strong>{t.example}</strong><p>{t.examples[i]}</p></aside><Action href={url(locale,'contact')} variant="text">{hero.ctas[0]}</Action></div><Art kind={expertiseIds[i]} /></div></section>)}</div>
      <End data={end} locale={locale}/>
  </>;
}
export function About({locale}:{locale:Locale}) {
  const [hero,ambition,approach,vision,contact]=copy[locale].about.sections;
  return <><Intro {...hero} locale={locale} type="about"/>
    <section className="light section"><div className="wrap editorial"><h2>{ambition.title}</h2><p>{ambition.body}</p></div></section>
    <section className="dark section"><div className="wrap"><div className="editorial section-heading"><h2>{approach.title}</h2><p>{approach.body}</p></div><Steps locale={locale}/></div></section>
    <section className="light section"><div className="wrap editorial"><h2>{vision.title}</h2><p>{vision.body}</p></div></section>
    <End data={contact} locale={locale}/>
  </>;
}
export function Contact({locale}:{locale:Locale}) {
  const [hero,alternative,privacy]=copy[locale].contact.sections;
  return <div className="contact-page"><Intro {...hero} locale={locale} type="contact"/>
    <section className="light contact-content"><div className="wrap contact-grid">
      <ContactForm locale={locale} submitLabel={hero.ctas[0]}/>
      <aside><h2>{alternative.title}</h2><p>{alternative.body}</p><a className="action text" href={'mailto:'+email}>{alternative.ctas[0]}<Arrow diagonal/></a>
      <h2>{privacy.title}</h2><p>{privacy.body}</p><Action variant="text" href={url(locale,'privacy')}>{privacy.ctas[0]}</Action></aside>
    </div></section></div>;
}
export function Legal({locale,privacy}:{locale:Locale;privacy:boolean}) {
  const t=ui[locale];
  const headings=privacy?t.privacySections:t.legalSections;
  return <section className="light section"><div className="wrap legal"><h1>{privacy?t.privacyTitle:t.legalTitle}</h1>
    <p>{privacy?t.privacyIntro:t.legalIntro+' '} {!privacy && <a href={'mailto:'+email}>{email}</a>}</p>
    {headings.map((heading,i)=><section key={heading}><h2>{heading}</h2><p>{privacy && i===7?<a href={'mailto:'+email}>{email}</a>:!privacy && i===0?'ORQ SOLUTIONS':privacy && i===1?t.privacyIntro:t.review}</p></section>)}
  </div></section>;
}
