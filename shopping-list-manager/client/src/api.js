const BASE='http://localhost:5000/api';
export async function api(path,options={}){const token=localStorage.getItem('token');const res=await fetch(BASE+path,{headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...options});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||'Something went wrong');return data}
