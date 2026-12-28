// nối trang chấm bài với trang xem điểm qua bảng tính Google của trường
window.TR??=((new URLSearchParams(location.search).get('t')||'').toLowerCase().match(/^[a-z0-9]{2,20}$/)||[''])[0];
window.LK=(()=>{let u;const api={han:null};const san=()=>u??=fetch('lienket.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(d=>d.url||'').catch(()=>'');
const doc=async r=>{const d=await r.json();if(d.han!==undefined){api.han=d.han;api.khiHan?.(d.han)}if(d.loi){const e=Error(d.loi);e.het=d.het;e.loi=1;throw e}return d};
const gui=async o=>{const a=await san();if(!a)throw Error('chưa nối máy chủ');return doc(await fetch(a,{method:'POST',body:JSON.stringify({...(TR?{tr:TR}:{}),...(window.WEB?.the?.()||{}),...o}),signal:AbortSignal.timeout(60000)}))},hoi=async o=>{const a=await san();if(!a)return null;return doc(await fetch(a+'?'+new URLSearchParams({...(TR?{tr:TR}:{}),...o}),{signal:AbortSignal.timeout(12000)}))};
return Object.assign(api,{san,gui,hoi})})();
