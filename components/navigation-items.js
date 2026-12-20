"use client";
import Link from "next/link";
import {useEffect,useRef} from "react";

function MenuGroup({label,items,onNavigate}){
 const menu=useRef(null),trigger=useRef(null);
 function close(){if(menu.current) menu.current.open=false;}
 useEffect(()=>{
   const outside=e=>{if(menu.current?.open&&!menu.current.contains(e.target))close();};
   const escape=e=>{if(e.key==="Escape"&&menu.current?.open&&menu.current.contains(e.target)){
     e.stopPropagation(); close();trigger.current?.focus();
   }};
   document.addEventListener("pointerdown",outside);
   document.addEventListener("keydown",escape,true);
   return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape,true);};
 },[]);
 return <details className="nav-group" ref={menu}><summary ref={trigger}>{label}<span aria-hidden="true">▾</span></summary>
  <ul className="nav-group-list">{items.map(([text,href])=><li key={href}><Link href={href} onClick={()=>{close();onNavigate?.();}}>{text}</Link></li>)}</ul>
 </details>;
}
export default function NavigationItems({sections,onNavigate}){
 return sections.map(s=>s.items?<MenuGroup key={s.label} label={s.label} items={s.items} onNavigate={onNavigate}/>:
 <Link key={s.href} href={s.href} onClick={onNavigate} className={s.href.endsWith("/libya")?"libya-nav-link":undefined}>{s.label}</Link>);
}
