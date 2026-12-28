// vẽ một phiếu đã chấm để minh họa
window.MINH=async c=>{if(!c)return;await document.fonts?.ready;const N=PHIEU.NHOM(),p=PHIEU.trang({truong:'TRƯỜNG THPT HOÀNG DIỆU',ky:'Phiếu minh họa',mon:'Vật lí',ten:'Nguyễn Văn Mẫu',lop:'12A0',sbd:'00000000',ma:'0000'}),g=p.getContext('2d'),A='BCAADACBADDACB',K='BCAADACCADDACB',B='DDSSDSSDSDDS',Q='DDSSDSSDSDSS';
const v=(k,s,m)=>{const o=N[k].find(a=>a[2]===s);if(!o)return;g.strokeStyle=m;g.lineWidth=6;g.beginPath();g.arc(o[0],o[1],21,0,7);g.stroke()},X='#00825a',D='#cd1e1e';
[...A].forEach((a,i)=>{const k='1.'+(i+1);PHIEU.toChi(g,k,a);v(k,a,a===K[i]?X:D)});[...B].forEach((a,i)=>{const k='2.'+((i>>2)+1)+'abcd'[i%4];PHIEU.toChi(g,k,a);v(k,a,a===Q[i]?X:D)});[['3.1#0','4'],['3.1#1','8'],['3.2#0','1'],['3.2#1',','],['3.2#2','5']].forEach(([k,a])=>{PHIEU.toChi(g,k,a);v(k,a,X)});
c.width=p.width;c.height=p.height;c.getContext('2d').drawImage(p,0,0)};
