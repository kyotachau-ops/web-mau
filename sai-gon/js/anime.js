// Lớp tô mực: chụp lại khung hình bản đồ vừa vẽ, kẻ nét viền, vẽ trời mây, và để đen trắng những nơi chưa đi.
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D anh,may;uniform vec2 co;uniform float day,chan,goc,net,trang,dam;uniform vec4 cham[24];uniform int so;uniform vec3 troi;
vec3 L(vec2 d){return texture(anh,v+d/co).rgb;}
float khac(vec3 a,vec3 b){vec3 d=abs(a-b);return max(d.r,max(d.g,d.b));}
void main(){vec3 c=L(vec2(0.));float y=v.y*co.y,xa=clamp((chan-y)/(co.y*.42),0.,1.);
 bool bau=y>chan-co.y*.08&&distance(c,troi)<.035;
 float w=net*mix(.55,1.,xa);
 float e=max(max(khac(c,L(vec2(w,0.))),khac(c,L(vec2(0.,w)))),max(khac(c,L(vec2(w,w)*.7)),khac(c,L(vec2(w,-w)*.7))));
 float muc=smoothstep(.13,.24,e)*smoothstep(.02,.42,xa)*dam;
 if(bau){float cao=max(0.,(y-chan)/(co.y*.36));c=mix(vec3(.70,.92,1.),mix(vec3(.24,.66,1.),vec3(.05,.36,.86),smoothstep(.3,.95,cao)),smoothstep(0.,.36,cao));
  vec4 m=texture(may,vec2(goc*2.+(v.x-.5)*co.x/co.y*.42+day*.0011,1.-clamp(cao*.92,0.,1.)));if(cao<1.06)c=mix(c,m.rgb,m.a);}
 else{if(distance(c,troi)<.05)c=vec3(.70,.92,1.);c=mix(vec3(.70,.92,1.),c,smoothstep(0.,.17,xa));}
 c=mix(c,vec3(.09,.08,.165),muc);
 if(trang>.001){float g=dot(c,vec3(.32,.55,.13)),t=0.;for(int i=0;i<so;i++){vec2 d=(v*co-cham[i].xy)/cham[i].zw;float r=length(d)+.05*sin(atan(d.y,d.x)*9.+float(i));t=max(t,1.-smoothstep(.93,.97,r));}
  vec2 q=mat2(.8,-.6,.6,.8)*(v*co)/(net*3.1);float h=length(fract(q)-.5);vec3 b=vec3(g>.62?1.:g>.36?(h<(.68-g)*1.15?.52:1.):g>.2?.42:.09);if(bau)b=vec3(mix(.86,1.,smoothstep(.75,.95,g)));b=mix(b,vec3(.09),muc);
  c=mix(c,mix(b,c,t),trang);}
 o=vec4(c,1.);}`;
// Mây tích kiểu phim hoạt hình, vẽ một lần thành dải nối vòng 360 độ
function veMay(){const W=2048,H=512,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
  const dam=(cx,cy,R,n)=>{const B=[];for(let i=0;i<n;i++){const u=r()*2-1,k=Math.pow(r(),1.3);B.push([cx+u*R*(1.3-k*.8),cy-k*R*1.1,R*(.13+r()*.19)*(1.12-.4*Math.abs(u))])}
    for(const[f,dx,dy,k]of[["#7fb4f0",3,8,1.05],["#b3d8fd",0,1,1],["#e4f2ff",-6,-7,.74],["#ffffff",-10,-13,.46]]){x.fillStyle=f;for(const[a,b,q]of B)for(const o of[-W,0,W]){if(a+o<-300||a+o>W+300)continue;x.beginPath();x.arc(a+o+dx*q/26,b+dy*q/26,q*k,0,7);x.fill()}}x.clearRect(0,cy-6,W,40)};
  for(const[a,b,R,n]of[[330,150,46,14],[1030,120,58,16],[1500,170,40,12],[90,500,170,46],[430,500,110,30],[640,500,230,56],[930,500,100,24],[1180,500,200,50],[1420,500,110,26],[1650,500,215,54],[1900,500,120,28]])dam(a,b,R,n);return c}
export function lopMuc(m,TROI){const S={trang:0,dich:0,cham:[],mau:1};let gl,ct,vao,anh,may,U={},w=0,h=0,tex;
  const den=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const lop={id:"muc",type:"custom",renderingMode:"2d",
    onAdd(_,g){gl=g;ct=gl.createProgram();gl.attachShader(ct,den(gl.VERTEX_SHADER,VS));gl.attachShader(ct,den(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(ct,0,"p");gl.linkProgram(ct);
      for(const k of["anh","may","co","day","chan","goc","net","trang","dam","cham","so","troi"])U[k]=gl.getUniformLocation(ct,k);
      const b=gl.createBuffer();vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
      anh=gl.createTexture();may=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,may);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,veMay());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)},
    render(){const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,k=W/m.getContainer().clientWidth;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,anh);
      if(W!==w||H!==h){w=W;h=H;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
      gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,W,H);
      gl.useProgram(ct);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,may);gl.uniform1i(U.anh,0);gl.uniform1i(U.may,1);gl.uniform2f(U.co,W,H);
      const P=m.getPadding(),pit=m.getPitch()*Math.PI/180,fov=m.getVerticalFieldOfView()*Math.PI/180,hc=H/k,cy=(P.top+hc-P.bottom)/2,that=hc-cy+.5*hc/Math.tan(fov/2)*Math.tan(Math.PI/2-pit)*.95,chan=S.chan?Math.min(that,hc-S.chan):that;
      gl.uniform1f(U.chan,chan*k);gl.uniform1f(U.day,performance.now()/1000);gl.uniform1f(U.goc,m.getBearing()/360);gl.uniform1f(U.net,1.15*k);gl.uniform1f(U.dam,Math.max(.22,Math.min(1,(m.getZoom()-12.4)/1.6)));gl.uniform3fv(U.troi,TROI);
      if(S.trang!==S.dich){const d=S.dich-S.trang;S.trang=Math.abs(d)<.03?S.dich:S.trang+Math.sign(d)*.05;m.triggerRepaint()}
      const ds=[];if(S.trang>0){const mp=40075016*Math.cos(10.78*Math.PI/180)/(512*2**m.getZoom()),r=S.ban/mp;for(const c of S.cham.slice(-24)){const q=m.project([c.x,c.y]);const R=r*(c.k??1);ds.push(q.x*k,H-q.y*k,Math.max(1,R*k),Math.max(1,R*k*Math.max(.3,Math.cos(pit))))}}
      gl.uniform1f(U.trang,S.trang);gl.uniform1i(U.so,ds.length/4);if(ds.length)gl.uniform4fv(U.cham,new Float32Array(ds));
      gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindVertexArray(null);gl.activeTexture(gl.TEXTURE0)}};
  S.ban=430;return{lop,S}}
