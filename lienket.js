// nối trang chấm bài với trang xem điểm qua bảng tính Google của trường
window.LK=(()=>{let u;const san=()=>u??=fetch('lienket.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(d=>d.url||'').catch(()=>'');
const doc=async r=>{const d=await r.json();if(d.loi)throw Error(d.loi);return d};
const gui=async o=>{const a=await san();if(!a)throw Error('chưa nối máy chủ');return doc(await fetch(a,{method:'POST',body:JSON.stringify(o),signal:AbortSignal.timeout(60000)}))},hoi=async o=>{const a=await san();if(!a)return null;return doc(await fetch(a+'?'+new URLSearchParams(o),{signal:AbortSignal.timeout(12000)}))};
return{san,gui,hoi}})();
