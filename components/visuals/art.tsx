import Image from 'next/image';
export function Art({ kind='orbit', hero=false }: {kind?:string;hero?:boolean}) {
  return <div className={'art art-'+kind} aria-hidden="true">
    <div className="art-grid" />
    <div className="art-axis" />
    <picture><source media="(max-width: 620px)" srcSet={'/images/'+kind+'-mobile.webp'}/><Image src={'/images/'+kind+'.webp'} alt="" width={780} height={780} loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined} unoptimized /></picture>
    <i className="art-cross cross-start">+</i><i className="art-cross cross-end">+</i>
  </div>;
}
