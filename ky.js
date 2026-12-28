// năm học và kỳ kiểm tra, dùng chung cho hai trang
window.TR??=((new URLSearchParams(location.search).get('t')||'').toLowerCase().match(/^[a-z0-9]{2,20}$/)||[''])[0];
window.KY=(()=>{const L=[['gk1','Giữa kì 1'],['ck1','Cuối kì 1'],['gk2','Giữa kì 2'],['ck2','Cuối kì 2'],['tn1','Thi thử tốt nghiệp lần 1'],['tn2','Thi thử tốt nghiệp lần 2'],['tn3','Thi thử tốt nghiệp lần 3'],['ks','Khảo sát chất lượng'],['hsg','Chọn học sinh giỏi']],GOC=window.TR?'':'2627ck1',nay=new Date(),n0=nay.getFullYear()-(nay.getMonth()<7?1:0),NAM=[];for(let n=2026;n<=Math.max(2028,n0+1);n++)NAM.push(n);
const id=(n,k)=>String(n).slice(2)+String(n+1).slice(2)+k,nam=i=>2000+ +i.slice(0,2),ky=i=>i.slice(4),hop=i=>/^\d{4}[a-z]+\d?$/.test(i||'')&&NAM.includes(nam(i))&&L.some(x=>x[0]===ky(i)),tenNam=n=>n+'–'+(n+1),ten=i=>L.find(x=>x[0]===ky(i))?.[1]||i,day=i=>ten(i)+' năm học '+tenNam(nam(i));
const kho=k=>window.TR?window.TR+':'+k:k,DAU=GOC||id(n0,(t=>t>7&&t<11?'gk1':t>10||!t?'ck1':t<3?'gk2':t<7?'ck2':'gk1')(nay.getMonth()+(nay.getMonth()===7?1:0)));
const goc=i=>i===GOC?'':i+'-',nho=(k,v)=>{try{if(v===undefined)return localStorage.getItem(kho(k));localStorage.setItem(kho(k),v)}catch{}};
const lua=(i,phu=()=>'')=>[NAM.map(n=>`<option value="${n}" ${n===nam(i)?'selected':''}>Năm học ${tenNam(n)}</option>`).join(''),L.map(([k,t])=>`<option value="${k}" ${k===ky(i)?'selected':''}>${t}${phu(id(nam(i),k))}</option>`).join('')];
return{GOC,DAU,kho,L,NAM,id,nam,ky,hop,ten,tenNam,day,goc,nho,lua}})();
