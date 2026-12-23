'use client';

import { useRef, useState, type FormEvent } from 'react';
import { email, type Locale } from '@/config/site';
import { ui } from '@/content/site';
import { categoryValues } from '@/config/site';
import { Arrow } from '@/components/ui/links';

const fields=['name','email','organisation','category','message'] as const;
type Status='idle'|'sending'|'sent'|'invalid'|'unavailable'|'limited'|'failure';
export function ContactForm({locale,submitLabel}:{locale:Locale;submitLabel:string}) {
  const t=ui[locale];
  const [status,setStatus]=useState<Status>('idle');
  const [invalid,setInvalid]=useState<string[]>([]);
  const sending=useRef(false);
  const previous=useRef<{payload:string;id:string}|null>(null);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form=event.currentTarget;
    sending.current=true;
    setStatus('sending');
    setInvalid([]);
    try {
      const data=Object.fromEntries(new FormData(form));
      const payload=JSON.stringify(data);
      if (previous.current?.payload!==payload) previous.current={payload,id:crypto.randomUUID()};
      const response=await fetch('/api/contact/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,submission:previous.current.id})});
      const result=await response.json();
      if (response.ok && result.code==='sent') {
        form.reset();
        previous.current=null;
        setStatus('sent');
      } else if (result.code==='invalid') {
        const errors=Array.isArray(result.fields)?result.fields:[];
        setInvalid(errors);
        setStatus('invalid');
        const first=fields.find(field=>errors.includes(field));
        if (first) form.querySelector<HTMLElement>('#'+first)?.focus();
      } else setStatus(result.code==='unavailable'||result.code==='limited'?result.code:'failure');
    } catch { setStatus('failure'); }
    finally { sending.current=false; }
  }
  return <form className="contact-form" onSubmit={submit} aria-busy={status==='sending'}>
    <div className="field-grid">{fields.map((field,i)=>{
      const required=i<2||i===4;
      const shared={id:field,name:field,required,dir:'auto' as const,'aria-invalid':invalid.includes(field)||undefined,'aria-describedby':invalid.includes(field)?field+'-error':undefined};
      return <div className={'field field-'+field} key={field}>
        <label htmlFor={field}>{t.fields[i]} {required?<span aria-hidden="true">*</span>:<small>({t.optional})</small>}</label>
        {field==='message'?<textarea {...shared} rows={6} minLength={10} maxLength={4000}/>:
          field==='category'?<select {...shared} defaultValue=""><option value="">{t.select}</option>{categoryValues.map((value,index)=><option key={value} value={value}>{t.categories[index]}</option>)}</select>:
          <input {...shared} type={field==='email'?'email':'text'} autoComplete={field==='organisation'?'organization':field} minLength={field==='name'?2:undefined} maxLength={field==='email'?254:field==='name'?100:150}/>}
        {invalid.includes(field)&&<span id={field+'-error'}>{t.fieldError}</span>}
      </div>;
    })}</div>
    <div hidden><label htmlFor="website">Website</label><input id="website" name="website" autoComplete="off" tabIndex={-1}/></div>
    <button className="action primary" type="submit" disabled={status==='sending'}>{status==='sending'?t.pending:submitLabel}<Arrow/></button>
    <div className="form-status" role="status" aria-atomic="true">
      {status==='sent'?t.success:status==='sending'?t.pending:status==='invalid'?t.invalid:
        status==='idle'?null:<>{status==='failure'?t.failure:status==='limited'?t.limit:t.unavailable} <a href={'mailto:'+email}>{email}</a>.</>}
    </div>
  </form>;
}
