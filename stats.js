// Counts visits with GoatCounter: no cookies, nothing that identifies anyone. Never sends the part after "#" (quiz answers and names live there).
if(location.hostname.endsWith('iwanttoknowyou.com')){
 const from=(new URLSearchParams(location.search).get('from')||'').replace(/[^\w-]/g,'').slice(0,30);
 window.goatcounter={endpoint:'https://iwanttoknowyou.goatcounter.com/count',path:()=>location.pathname};
 if(from)window.goatcounter.referrer=()=>from;
 const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';document.head.append(s);
}
window.tally=n=>{try{window.goatcounter?.count?.({path:n,title:n,event:true})}catch(e){}};
