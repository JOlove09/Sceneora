import type { NextRequest } from "next/server";
import { authRequest, supabaseConfigured, validWriteOrigin, apiError } from "@/lib/auth/supabase";
import { currentUser, clearSession, saveSession } from "@/lib/auth/session";
type Props={params:Promise<{action:string}>};
export async function GET(_request:NextRequest,{params}:Props){const {action}=await params;if(action!=="me")return Response.json({error:"Not found"},{status:404});const session=await currentUser();return Response.json({configured:supabaseConfigured(),user:session?.user||null},{headers:{"Cache-Control":"no-store"}});}
export async function POST(request:NextRequest,{params}:Props){
 const {action}=await params;if(!validWriteOrigin(request))return Response.json({error:"Invalid request origin"},{status:403});
 if(action==="logout"){const session=await currentUser();if(session){try{await authRequest("logout","POST",undefined,session.token);}catch{}}await clearSession();return Response.json({ok:true});}
 if(action!=="login"&&action!=="signup")return Response.json({error:"Not found"},{status:404});
 if(!supabaseConfigured())return Response.json({error:"Accounts are not configured. Add Supabase settings to .env.local."},{status:503});
 try{
  const body=await request.json() as {email?:unknown;password?:unknown;name?:unknown};const email=typeof body.email==="string"?body.email.trim():"";const password=typeof body.password==="string"?body.password:"";
  if(!/^\S+@\S+\.\S+$/.test(email)||email.length>254||password.length<8||password.length>128)return Response.json({error:"Enter a valid email and a password of at least 8 characters."},{status:400});
  const name=typeof body.name==="string"?body.name.trim().slice(0,60):"";
  const payload=action==="signup"?{email,password,data:{display_name:name||"Sceneora member"}}:{email,password};
  const endpoint=action==="signup"?"signup":"token?grant_type=password";
  const res=await authRequest(endpoint,"POST",payload);const data=await res.json();
  if(!res.ok)return Response.json({error:data?.msg||data?.error_description||data?.message||"Authentication failed"},{status:res.status});
  if(data.access_token&&data.refresh_token)await saveSession(data);
  return Response.json({ok:true,needsConfirmation:!data.access_token,user:data.user?{id:data.user.id,email:data.user.email}:null});
 }catch(e){return apiError(e);}
}
