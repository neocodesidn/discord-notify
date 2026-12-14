import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {dirname} from 'node:path';
export async function openStore(path='data/subscriptions.json'){
 await mkdir(dirname(path),{recursive:true});let state={};try{state=JSON.parse(await readFile(path,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
 let tail=Promise.resolve();
 return {all:()=>structuredClone(state),change(fn){const task=tail.then(async()=>{const next=structuredClone(state);await fn(next);await writeFile(path+'.tmp',JSON.stringify(next,null,2),{mode:0o600});await rename(path+'.tmp',path);state=next;});tail=task.catch(()=>{});return task;}};
}
