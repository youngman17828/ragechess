// Username + password accounts and Elo on Supabase. Signup is optional.
import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import {SUPABASE_URL,SUPABASE_KEY} from './config.js';
import {cleanName} from './board.js';
export const db=createClient(SUPABASE_URL,SUPABASE_KEY);
const mail=u=>`${u.toLowerCase()}@users.chessuck.app`; // never receives mail
export async function profile(){
  const {data:{session}}=await db.auth.getSession(); if(!session)return null;
  const {data}=await db.from('profiles').select('id,username,elo').eq('id',session.user.id).single(); return data;
}
export async function signUp(u,password){
  if(!/^[A-Za-z0-9_]{3,16}$/.test(u)||cleanName(u)!==u)return 'Pick 3 to 16 letters, numbers or _.';
  const {error}=await db.auth.signUp({email:mail(u),password,options:{data:{username:u}}}); return error?.message;
}
export const logIn=async(u,password)=>(await db.auth.signInWithPassword({email:mail(u),password})).error&&'Wrong username or password.';
export const logOut=()=>db.auth.signOut();
export const report=(gid,white,black,score)=>db.rpc('report_result',{p_gid:gid,p_white:white,p_black:black,p_score:score});
