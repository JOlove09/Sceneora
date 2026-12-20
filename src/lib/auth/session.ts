import "server-only";
import { cookies } from "next/headers";
import { authRequest, supabaseConfigured } from "./supabase";
export const ACCESS="sceneora_access";
export const REFRESH="sceneora_refresh";
type AuthUser={id:string;email:string;user_metadata?:{display_name?:string}};
type AuthSession={access_token:string;refresh_token:string;expires_in:number;user:AuthUser};
export async function saveSession(session:AuthSession){const jar=await cookies();const secure=process.env.NODE_ENV==="production";jar.set(ACCESS,session.access_token,{httpOnly:true,secure,sameSite:"lax",path:"/",maxAge:session.expires_in});jar.set(REFRESH,session.refresh_token,{httpOnly:true,secure,sameSite:"lax",path:"/",maxAge:60*60*24*30});}
export async function clearSession(){const jar=await cookies();jar.delete(ACCESS);jar.delete(REFRESH);}
export async function currentUser():Promise<{user:AuthUser;token:string}|null>{
 if(!supabaseConfigured())return null;
 const jar=await cookies();const token=jar.get(ACCESS)?.value;const refresh=jar.get(REFRESH)?.value;
 if(token){try{const res=await authRequest("user","GET",undefined,token);if(res.ok)return {user:await res.json() as AuthUser,token};}catch{}}
 if(refresh){try{const res=await authRequest("token?grant_type=refresh_token","POST",{refresh_token:refresh});if(res.ok){const session=await res.json() as AuthSession;await saveSession(session);return {user:session.user,token:session.access_token};}}catch{}}
 return null;
}
