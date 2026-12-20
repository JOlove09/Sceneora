import "server-only";
export const supabaseConfigured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);
export function supabaseUrl(path: string) {
 const base = process.env.SUPABASE_URL;
 if (!base || !/^https:\/\/[a-zA-Z0-9.-]+$/.test(base.replace(/\/$/,""))) throw new Error("Supabase URL missing or invalid");
 return `${base.replace(/\/$/,"")}${path}`;
}
export async function authRequest(path:string,method:"GET"|"POST",body?:unknown, token?:string){
 if (!supabaseConfigured()) throw new Error("Account backend not configured. See README.");
 return fetch(supabaseUrl(`/auth/v1/${path}`),{method,cache:"no-store",headers:{apikey:process.env.SUPABASE_ANON_KEY!,...(token?{Authorization:`Bearer ${token}`}:{}),...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined});
}
export async function dbRequest(path:string,{method="GET",token,body,upsert=false}:{method?:"GET"|"POST"|"PATCH"|"DELETE";token?:string;body?:unknown;upsert?:boolean}={}){
 if (!supabaseConfigured()) throw new Error("Account backend not configured. See README.");
 const resp=await fetch(supabaseUrl(`/rest/v1/${path}`),{method,cache:"no-store",headers:{apikey:process.env.SUPABASE_ANON_KEY!,...(token?{Authorization:`Bearer ${token}`}:{}) ,"Content-Type":"application/json",Prefer:upsert?"resolution=merge-duplicates,return=representation":"return=representation"},body:body?JSON.stringify(body):undefined});
 if (!resp.ok) {const err=await resp.json().catch(()=>null);throw new Error(typeof err?.message==="string" ? err.message : `Database error ${resp.status}`);}
 const text=await resp.text();return text?JSON.parse(text):[];
}
export function validWriteOrigin(request:Request){ const origin=request.headers.get("origin");return !!origin && new URL(origin).host === new URL(request.url).host && new URL(origin).protocol === new URL(request.url).protocol; }
export function apiError(error:unknown,status=500){const message=error instanceof Error?error.message:"An unexpected error occurred"; return Response.json({error:message},{status});}
