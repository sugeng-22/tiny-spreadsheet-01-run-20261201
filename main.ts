import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[A,B,H,J,L,P,Q]=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}));
const ie=v=>v?.e,fn=x=>Number.isFinite(x)?x:H;
const R=/([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?)(?!\()|(\w+)|(<>|[<>]=?|[&+*/^=(),%-])/g;
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const rg=s=>{const p=s.replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),a=p[0],b=p[1]||a;return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]};
const tn=v=>{if(v===null)return 0;if(typeof v!='string')return ie(v)?v:+v;const m=NT.exec(v);return m?+m[1]/(m[4]?100:1):A};
const tx=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?!!v:(u=>u=='TRUE'?true:u=='FALSE'?false:A)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v??(typeof w=='number'?0:typeof w=='string'?'':false);
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a);return x-rk(b)||(x==1?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):Math.sign(a-b))};
function wb(text){
const C=[];
const V=d=>Array.isArray(d)?d[2]-d[0]|d[3]-d[1]?A:gv(d[0],d[1]):d;
const gv=(c,r)=>{const x=C[r*32+c];if(!x)return null;return x.t?x.v??=V(ps(x.t))??0:x.v};
function bn(o,a,b){
if(o=='&'){const s=tx(a),t=tx(b);return ie(s)?s:ie(t)?t:s+t}
if('<><=>='.includes(o)){if(ie(a))return a;if(ie(b))return b;const r=od(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=tn(a),y=tn(b);if(ie(x))return x;if(ie(y))return y;
return{'+':fn(x+y),'-':fn(x-y),'*':fn(x*y),'/':y==0?B:fn(x/y),'^':x==0&&y==0?H:x==0&&y<0?B:fn(x**y)}[o]}
const ia=d=>{const v=tn(V(d));return ie(v)?v:Math.trunc(v)};
const rc=n=>Array.isArray(n)&&n;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(ie(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tn(V(n));if(ie(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let g=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(o*t<=0)g=k;else break}return g};
const sd=(a,l)=>{const t=tx(V(a[0]));if(ie(t))return t;const n=a.length==2?ia(a[1]):1;if(ie(n))return n;if(n<0)return A;return l?t.slice(0,n):n?t.slice(-n):''};
const pt=k=>ck(a=>{let n=tn(V(a[0]));if(ie(n))return n;if((n=Math.floor(n))<61||n>2958465)return H;return+new Date((n-25569)*864e5).toJSON().slice(0,10).split('-')[k]},1,1);
const ag=(a,g)=>{const x=ns(a);return ie(x)?x:g(x)};
const fa=a=>{const v=V(a[0]);return ie(v)?v:v===null?J:v};
const ck=(g,lo,hi)=>a=>a.length<lo||a.length>hi?A:g(a);
const F={
SUM:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):B),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)n+=cs(q).filter(v=>v===+v).length;else{const v=V(x);if(typeof v!='string'&&typeof v!='object'||NT.test(v))n++}}return n},
IF:ck(a=>{const c=tb(V(a[0]));if(ie(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false},2,3),
VLOOKUP:ck(a=>{const v=fa(a);if(ie(v))return v;const q=rc(a[1]);if(!q)return A;const c=ia(a[2]),p=a.length==4?tb(V(a[3])):true;if(ie(c))return c;if(ie(p))return p;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),+p);return c<1?A:c>q[2]-q[0]+1?L:k<0?J:gv(q[0]+c-1,q[1]+k)},3,4),
INDEX:ck(a=>{const q=rc(a[0]);if(!q)return A;let r=ia(a[1]);if(ie(r))return r;let c=a.length==3?ia(a[2]):1;if(ie(c))return c;if(a.length==2&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}return r<1||c<1?A:r>q[3]-q[1]+1||c>q[2]-q[0]+1?L:gv(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:ck(a=>{const v=fa(a);if(ie(v))return v;const q=rc(a[1]);if(!q)return A;const t=a.length==3?ia(a[2]):1;if(ie(t))return t;if(q[1]!=q[3]&&q[0]!=q[2])return J;const k=lk(v,cs(q),Math.sign(t));return k<0?J:k+1},2,3),
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cs(q):[V(n)]){const t=tx(v);if(ie(t))return t;s+=t}}return s},
LEFT:ck(a=>sd(a,1),1,2),RIGHT:ck(a=>sd(a,0),1,2),
LEN:ck(a=>{const t=tx(V(a[0]));return ie(t)?t:t.length},1,1),
DATE:ck(a=>{const p=a.map(ia),e=p.find(ie);if(e)return e;const[y,m,d]=p,s=Date.UTC(y,m-1,d)/864e5+25569;return y<1900||y>9999||s<61||s>2958465?H:s},3,3),
YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
function ps(t){let i=0;const is=v=>t[i]?.[6]==v;
const lv=o=>o.length>1||'<>='.includes(o)?1:+'233445'['&+-*/^'.indexOf(o)];
const ex=p=>{let a=pr();while(is('%')){i++;const x=tn(V(a));a=ie(x)?x:x/100}let o;while((o=t[i]?.[6])&&lv(o)>=p){i++;a=bn(o,V(a),V(ex(lv(o)+1)))}return a};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if('+-'.includes(x[6])){const v=V(ex(6));if(x[6]=='+')return v;const y=tn(v);return ie(y)?y:-y||0}
if(x[1])return +x[1];
if(x[2])return x[2].slice(1,-1).replaceAll('""','"');
if(x[3])return rg(x[3]);
if(x[5]){const w=x[5].toUpperCase();if(is('(')){i++;const g=[];while(!is(')')){g.push(ex(1));if(is(','))i++}i++;return Object.hasOwn(F,w)?F[w](g):P}return w=='TRUE'?true:w=='FALSE'?false:P}
if(x[0]=='('){const e=ex(1);if(!is(')'))throw 0;i++;return e}throw 0};
const y=ex(1);if(i<t.length)throw 0;return y}
for(const l of text.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,f:rf};
if(s[0]=='=')x.t=[...s.slice(1).matchAll(R)];else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[r*32+c]=x}
for(const z of C)if(z&&z.t){const s=new Set([z]),w=[z];let c=0;while(w.length&&!c){const x=w.pop();for(const y of x.t){if(!y[3])continue;const q=rg(y[3]);for(let r=q[1];r<=q[3];r++)for(let c2=q[0];c2<=q[2];c2++){const g=C[r*32+c2];if(g&&g.t){if(g===z)c=1;else!s.has(g)&&(s.add(g),w.push(g))}}}}if(c)z.v=Q}
let o='';
for(const x of C)if(x&&x.t){const v=gv(x.c,x.r);o+=x.f+'\t'+(ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v)+'\n'}
return o}
for(const id of f.readdirSync(I)){const o=O+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
