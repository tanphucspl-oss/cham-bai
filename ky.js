// năm học và kỳ kiểm tra, dùng chung cho hai trang
window.KY=(()=>{const L=[['gk1','Giữa kì 1'],['ck1','Cuối kì 1'],['gk2','Giữa kì 2'],['ck2','Cuối kì 2'],['tn1','Thi thử tốt nghiệp lần 1'],['tn2','Thi thử tốt nghiệp lần 2'],['tn3','Thi thử tốt nghiệp lần 3'],['ks','Khảo sát chất lượng'],['hsg','Chọn học sinh giỏi']],GOC='2627ck1',nay=new Date(),n0=nay.getFullYear()-(nay.getMonth()<7?1:0),NAM=[];for(let n=2026;n<=Math.max(2028,n0+1);n++)NAM.push(n);
const id=(n,k)=>String(n).slice(2)+String(n+1).slice(2)+k,nam=i=>2000+ +i.slice(0,2),ky=i=>i.slice(4),hop=i=>/^\d{4}[a-z]+\d?$/.test(i||'')&&NAM.includes(nam(i))&&L.some(x=>x[0]===ky(i)),tenNam=n=>n+'–'+(n+1),ten=i=>L.find(x=>x[0]===ky(i))?.[1]||i,day=i=>ten(i)+' năm học '+tenNam(nam(i));
const goc=i=>i===GOC?'':i+'-',nho=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{}};
const lua=(i,phu=()=>'')=>[NAM.map(n=>`<option value="${n}" ${n===nam(i)?'selected':''}>Năm học ${tenNam(n)}</option>`).join(''),L.map(([k,t])=>`<option value="${k}" ${k===ky(i)?'selected':''}>${t}${phu(id(nam(i),k))}</option>`).join('')];
return{GOC,L,NAM,id,nam,ky,hop,ten,tenNam,day,goc,nho,lua}})();
