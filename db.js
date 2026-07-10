const AnatomyDB=(()=>{const N="anatomia-genital-uem",V=1;let db;
function open(){return new Promise((res,rej)=>{const r=indexedDB.open(N,V);r.onupgradeneeded=e=>{const d=e.target.result;if(!d.objectStoreNames.contains("photos"))d.createObjectStore("photos",{keyPath:"id",autoIncrement:true});if(!d.objectStoreNames.contains("notes"))d.createObjectStore("notes",{keyPath:"id",autoIncrement:true})};r.onsuccess=e=>{db=e.target.result;res(db)};r.onerror=()=>rej(r.error)})}
function st(n,m="readonly"){return db.transaction(n,m).objectStore(n)}function add(n,v){return new Promise((res,rej)=>{const r=st(n,"readwrite").add(v);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function all(n){return new Promise((res,rej)=>{const r=st(n).getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function del(n,id){return new Promise((res,rej)=>{const r=st(n,"readwrite").delete(id);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
return{open,add,all,del}})();