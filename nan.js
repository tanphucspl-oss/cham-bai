// nắn ảnh phiếu quét ngang, ngược, nghiêng, chụp xiên về đúng khuôn phiếu đứng
window.NAN=(()=>{
function hop(P,Q){const N=Array.from({length:8},()=>new Float64Array(9)),cong=(r,y)=>{for(let i=0;i<8;i++){for(let j=0;j<8;j++)N[i][j]+=r[i]*r[j];N[i][8]+=r[i]*y}};P.forEach(([x,y],i)=>{const[u,v]=Q[i];cong([x,y,1,0,0,0,-u*x,-u*y],u);cong([0,0,0,x,y,1,-v*x,-v*y],v)});
  for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(N[r][c])>Math.abs(N[p][c]))p=r;[N[c],N[p]]=[N[p],N[c]];if(Math.abs(N[c][c])<1e-12)return null;for(let r=0;r<8;r++)if(r!==c){const f=N[r][c]/N[c][c];for(let k=c;k<9;k++)N[r][k]-=f*N[c][k]}}return[...N.map((r,i)=>r[8]/r[i]),1]}
const dat=(h,x,y)=>{const z=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/z,(h[3]*x+h[4]*y+h[5])/z]};
// vt: vị trí từng ô máy tìm được trên ảnh; trả về ảnh đã nắn, hoặc null khi lệch quá nhiều
function khuon(vt,w,h0){const P=[],Q=[],q=Math.max(w,h0);for(const t of DAU.nhom([40,32,6])){if(/^[sm]/.test(t)&&!vt.s7)continue;const a=DAU.nom(t),b=vt[t];if(!b||a.length!==b.length)continue;for(const i of[0,a.length-1]){P.push(a[i]);Q.push([b[i][0]/q,b[i][1]/q])}}
  if(P.length<40)return null;const h=hop(P,Q);return h&&{h,q,P,Q}}
function phieu(c,vt,W=1240){const H=Math.round(W*2245/1600),kn=khuon(vt,c.width,c.height);if(!kn)return null;const{h,q,P,Q}=kn;const e=P.map((p,i)=>{const r=dat(h,...p);return Math.hypot(r[0]-Q[i][0],r[1]-Q[i][1])*q}).sort((a,b)=>a-b);const lech=e[e.length*.95|0]/(c.width<c.height?c.width:c.height)*1600;if(!(lech<9))return null;
  const s=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height),w=s.width,hh=s.height,p=s.data,o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d'),I=g.createImageData(W,H),d=I.data;let k=0;
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++,k+=4){const x=X/W,y=Y/H,z=h[6]*x+h[7]*y+1,u=(h[0]*x+h[1]*y+h[2])/z*q,v=(h[3]*x+h[4]*y+h[5])/z*q,x0=u|0,y0=v|0;d[k+3]=255;if(u<0||v<0||x0>=w-1||y0>=hh-1){d[k]=d[k+1]=d[k+2]=255;continue}const a=u-x0,b=v-y0,i=(y0*w+x0)*4,j=i+w*4;for(let t=0;t<3;t++)d[k+t]=(p[i+t]*(1-a)+p[i+4+t]*a)*(1-b)+(p[j+t]*(1-a)+p[j+4+t]*a)*b}
  g.putImageData(I,0,0);o.lech=lech;return o}
return{phieu,hop,khuon}})();
