export function newer(a,b){return BigInt(a)>BigInt(b);}
export async function deliver({api,store,send,log=console.error}){
 for(const [guild,sub] of Object.entries(store.all())){
  try{const articles=await api.after(sub.cursor);for(const a of articles){if(!newer(a.id,sub.cursor))continue;const current=store.all()[guild];if(!current||current.generation!==sub.generation)break;
   // Suppress historical backlog by publication time, not insertion ID alone.
   if(a.published_at&&Date.parse(a.published_at)>sub.since)await send(sub.channel,a);
   await store.change(s=>{if(s[guild]?.generation===sub.generation)s[guild].cursor=String(a.id);});sub.cursor=String(a.id);
  }}catch(e){log(`Guild ${guild}: ${e.message}`);}
 }
}
