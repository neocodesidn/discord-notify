export function makeApi(base, secret, fetcher=fetch){
 const root=base.replace(/\/+$/,'');
 async function request(path,options={}){const r=await fetcher(root+'/api/v1'+path,{...options,signal:AbortSignal.timeout(90000),redirect:'error'});if(!r.ok)throw Error(`API HTTP ${r.status}`);return r.json();}
 async function news(path){const r=await request(path);if(r.success!==true||!Array.isArray(r.data))throw Error('Invalid news response');return r.data;}
 return {latest:()=>news('/news/latest'),after:id=>news('/news?after='+encodeURIComponent(id)),status:async()=>{const r=await request('/status');if(!r.success||!r.data)throw Error('Invalid status');return r.data;},sync:()=>request('/internal/sync',{method:'POST',headers:{Authorization:'Bearer '+secret}})};
}
