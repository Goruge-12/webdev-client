import axios from 'axios';
export const api=axios.create({baseURL:(process.env.NEXT_PUBLIC_HTTP_SERVER||'http://localhost:4000')+'/api'});
api.interceptors.request.use(config=>{if(typeof window!=='undefined'){const token=sessionStorage.getItem('kambaz-token');if(token)config.headers.Authorization=`Bearer ${token}`;}return config;});
