'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
export function MobileMenu({ label, closeLabel, children }: {label:string;closeLabel:string;children:ReactNode}) {
  const [open,setOpen]=useState(false);
  const button=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key==='Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener('keydown',close);
    return ()=>document.removeEventListener('keydown',close);
  },[open]);
  return <div onBlur={event=>{if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);}}>
    <button className="menu-button" ref={button} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open?closeLabel:label} <span aria-hidden="true">{open?'×':'☰'}</span></button>
    <div id="mobile-menu" className="menu-panel" hidden={!open} onClick={event=>{if ((event.target as HTMLElement).closest('a')) setOpen(false);}}>{children}</div>
  </div>;
}
