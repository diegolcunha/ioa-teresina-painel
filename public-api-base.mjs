export function isPublicApiBase(value){
 if(typeof value!=='string')return false;
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||u.origin!==value||u.username||u.password||u.port)return false;
  return /^[a-z0-9-]+\.trycloudflare\.com$/.test(u.hostname)||/^[a-z0-9-]+(?:\.app)?\.lhr\.life$/.test(u.hostname);
 }catch{return false;}
}
