"use client";
import { useEffect, useState } from "react";
import { ListPlus } from "lucide-react";
import type { CatalogItem, MediaType } from "@/lib/tmdb";
import { displayTitle } from "@/lib/media";
type Collection={id:string;name:string};
export default function AddToCollection({type,item}:{type:MediaType;item:CatalogItem}){
 const [items,setItems]=useState<Collection[]>([]),[picked,setPicked]=useState(""),[message,setMessage]=useState(""),[loading,setLoading]=useState(false);
 useEffect(()=>{fetch("/api/collections").then(r=>r.ok?r.json():null).then(d=>setItems(d?.collections||[])).catch(()=>{})},[]);
 if(!items.length)return null;
 async function add(){if(!picked)return;setLoading(true);setMessage("");try{const r=await fetch("/api/collections",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"add",collection_id:picked,media_id:item.id,media_type:type,title:displayTitle(item),poster_path:item.poster_path})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Failed to add title");setMessage("Added to collection")}catch(e){setMessage(e instanceof Error?e.message:"Error")}finally{setLoading(false)}}
 return <div className="mt-4 flex flex-wrap items-center gap-2"><ListPlus size={18} className="text-[#D9B98C]"/><label className="sr-only" htmlFor="collection-pick">Choose collection</label><select id="collection-pick" value={picked} onChange={e=>setPicked(e.target.value)} className="rounded-xl border border-white/15 bg-[#19191F] px-3 py-2 text-sm"><option value="">Add to a collection…</option>{items.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><button disabled={!picked||loading} onClick={add} className="rounded-xl border border-[#D9B98C]/30 px-4 py-2 text-sm text-[#D9B98C] disabled:opacity-50">Add</button>{message&&<p role="status" className="text-xs text-[#D9B98C]">{message}</p>}</div>
}
