import { NextRequest, NextResponse } from 'next/server';
import { siteUrl } from '@/config/site';
import { contactSchema } from '@/lib/contact';
import { getContactDelivery } from '@/lib/contact-delivery';

const windowMs=15*60*1000;
const limit=8;
const maxEntries=5000;
const attempts=new Map<string,{expires:number;count:number}>();
const deliveries=new Map<string,{expires:number;status:'pending'|'sent'}>();

function reserve(client:string, submission:string) {
  const now=Date.now();
  for (const [id,item] of attempts) if (item.expires<=now) attempts.delete(id);
  for (const [id,item] of deliveries) if (item.expires<=now) deliveries.delete(id);
  const prior=deliveries.get(submission);
  if (prior) return prior.status;
  const bucket=attempts.get(client);
  if ((bucket?.count??0)>=limit || attempts.size>=maxEntries || deliveries.size>=maxEntries) return 'limited';
  attempts.set(client,{expires:bucket?.expires??now+windowMs,count:(bucket?.count??0)+1});
  deliveries.set(submission,{expires:now+windowMs,status:'pending'});
  return 'reserved';
}

const result=(code:string,status:number,extra:Record<string,unknown>={})=>NextResponse.json({code,...extra},{status,headers:{
  'Cache-Control':'no-store',...(status===429?{'Retry-After':String(windowMs/1000)}:{}),
}});

export async function POST(request:NextRequest) {
  const origin=request.headers.get('origin');
  const source=origin?URL.parse(origin):null;
  const sameHost=source?.host===request.headers.get('host');
  // A reverse proxy or Next's loopback listener can normalise the internal URL.
  if (!source || !['http:','https:'].includes(source.protocol) ||
      request.headers.get('sec-fetch-site')==='cross-site' ||
      (!sameHost && source.origin!==request.nextUrl.origin && source.origin!==siteUrl.origin)) {
    return result('invalid',403);
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) return result('invalid',415);
  const stream=request.body?.getReader();
  if (!stream) return result('invalid',400);
  const decoder=new TextDecoder();
  let raw='',length=0;
  try {
    for (;;) {
      const chunk=await stream.read();
      if (chunk.done) break;
      length+=chunk.value.length;
      if (length>24000) {
        await stream.cancel();
        return result('invalid',413);
      }
      raw+=decoder.decode(chunk.value,{stream:true});
    }
    raw+=decoder.decode();
  } catch { return result('invalid',400); }
  let json:unknown;
  try { json=JSON.parse(raw); } catch { return result('invalid',400); }
  const parsed=contactSchema.safeParse(json);
  if (!parsed.success) return result('invalid',422,{fields:Object.keys(parsed.error.flatten().fieldErrors)});
  const data=parsed.data;
  if (data.website) return result('invalid',422);
  const {CONTACT_IP_HEADER}=process.env;
  const deliver=getContactDelivery();
  if (!deliver) return result('unavailable',503);
  const client=CONTACT_IP_HEADER?request.headers.get(CONTACT_IP_HEADER)?.slice(0,100)??'unknown':'unknown';
  const reservation=reserve(client,data.submission);
  if (reservation==='limited') return result('limited',429);
  if (reservation==='pending') return result('pending',409);
  if (reservation==='sent') return result('sent',200);
  try {
    await deliver(data);
    deliveries.set(data.submission,{expires:Date.now()+windowMs,status:'sent'});
    return result('sent',200);
  } catch {
    deliveries.delete(data.submission);
    console.error('[contact] Email delivery was not acknowledged');
    return result('failure',502);
  }
}
