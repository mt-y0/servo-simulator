/* ===== UI v2: glass theme, new panels ===== */
var PAL={ac:"#9fb4cf",ac2:"#c4d2e4",warm:"#d8c08c",sage:"#9ec5b0",lav:"#b9a9d9",red:"#d98b83",tx:"#f1f1f4",mut:"rgba(235,235,245,.56)",dim:"rgba(235,235,245,.34)",grid:"rgba(255,255,255,.08)"};
var gmode=!1;
xr=i=>{let t=Dt(i),e=t.getContext("2d"),k=t.width/(+t.dataset.w||t.width);return e.setTransform(k,0,0,k,0,0),e.clearRect(0,0,t.width/k,t.height/k),e.lineCap="round",e.lineJoin="round",e};
document.querySelectorAll("canvas[data-w]").forEach(c=>{c.style.width=c.dataset.w+"px",c.style.height=c.dataset.h+"px"});
function sliderProg(){document.querySelectorAll("input[type=range]").forEach(r=>r.style.setProperty("--p",(r.value-r.min)/(r.max-r.min)*100+"%"))}
addEventListener("input",sliderProg,!0);sliderProg();
var ICN={
 v:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="8" width="16" height="9" rx="2.5"/><path d="M21 11v3M7 12.5h4M9 10.5v4"/></svg>',
 i:'<svg class="ic" viewBox="0 0 24 24"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
 t:'<svg class="ic" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v4.5h-4.5"/></svg>',
 w:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5M7 12.5l.6.4M12 9V8.2"/></svg>',
 e:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 12c0-3.5 3.5-3.5 3.5 0s3.5 3.5 3.5 0 3.5-3.5 3.5 0 3.5 3.5 3.5 0M17.5 12H21"/></svg>'};
function tickGrid(g,x0,x1,y0,y1,n){g.strokeStyle=PAL.grid,g.lineWidth=1;for(let k=0;k<=n;k++){let x=x0+k*(x1-x0)/n;g.beginPath(),g.moveTo(x,y0),g.lineTo(x,y1),g.stroke()}}
function dim(g,xa,xb,y,txt,col,up){g.strokeStyle=col,g.fillStyle=col,g.lineWidth=1.2,g.beginPath(),g.moveTo(xa,y),g.lineTo(xb,y),g.moveTo(xa,y-3.5),g.lineTo(xa,y+3.5),g.moveTo(xb,y-3.5),g.lineTo(xb,y+3.5),g.stroke(),g.font="500 11px -apple-system,Inter,system-ui",g.textAlign="center",g.fillText(txt,(xa+xb)/2,y+(up?-6:14))}
function wave(g,X,T,tmax,on,yH,yL,col,w,fill){g.beginPath();let first=!0,pt=(t,y)=>{first?(g.moveTo(X(t),y),first=!1):g.lineTo(X(t),y)};pt(0,on>0?yH:yL);for(let a=0;a<tmax-1e-6;a+=T){a>0&&(pt(a,yL),pt(a,on>0?yH:yL));on>0&&pt(Math.min(a+on,tmax),on>0?yH:yL),pt(Math.min(a+on,tmax),yL),pt(Math.min(a+T,tmax),yL)}g.strokeStyle=col,g.lineWidth=w,g.shadowColor=col,g.shadowBlur=fill?6:0,g.stroke(),g.shadowBlur=0}
function rv(){
 let T=1e3/wt.freq,on=wt.sig?wt.pulse:0,g=xr("mini"),W=240,H=88,x0=34,x1=W-6,yH=20,yL=58,X=t=>x0+t/T*(x1-x0);
 g.font="500 10.5px -apple-system,Inter,system-ui",g.fillStyle=PAL.dim,g.textAlign="right",g.fillText("5 V",x0-6,yH+4),g.fillText("0 V",x0-6,yL+4);
 g.setLineDash([2,4]),g.strokeStyle=PAL.grid,g.beginPath(),g.moveTo(x0,yH),g.lineTo(x1,yH),g.moveTo(x0,yL),g.lineTo(x1,yL),g.stroke(),g.setLineDash([]);
 g.beginPath(),g.moveTo(X(0),yL),g.lineTo(X(0),yH),g.lineTo(X(on),yH),g.lineTo(X(on),yL),g.closePath(),g.fillStyle="rgba(159,180,207,.2)",g.fill();
 wave(g,X,T,T,on,yH,yL,PAL.ac2,2,1);
 if(on>0){g.fillStyle=PAL.ac2,g.font="500 11px -apple-system,Inter,system-ui",g.textAlign="left",g.fillText("t on = "+on.toFixed(2)+" ms",Math.min(X(on)+8,W-92),yH+4)}
 dim(g,x0,x1,H-20,"T = "+T.toFixed(1)+" ms  ·  "+wt.freq+" Hz",PAL.dim,!1);
 g=xr("scope");W=504,H=158;let tm=2*T,x0b=40,x1b=W-8,Xb=t=>x0b+t/tm*(x1b-x0b),y1H=34,y1L=62,y2H=92,y2L=120,fb=1+rt.angle/180;
 g.font="500 10px -apple-system,Inter,system-ui",g.fillStyle=PAL.dim,g.textAlign="right";
 for(let[a,b,l]of[[y1H,y1L,"CMD"],[y2H,y2L,"FB"]]){g.fillText("5 V",x0b-6,a+3),g.fillText("0 V",x0b-6,b+3);g.setLineDash([2,4]),g.strokeStyle=PAL.grid,g.beginPath(),g.moveTo(x0b,a),g.lineTo(x1b,a),g.moveTo(x0b,b),g.lineTo(x1b,b),g.stroke(),g.setLineDash([]);g.save(),g.translate(10,(a+b)/2),g.rotate(-Math.PI/2),g.textAlign="center",g.fillStyle=PAL.mut,g.fillText(l,0,0),g.restore(),g.fillStyle=PAL.dim,g.textAlign="right"}
 tickGrid(g,x0b,x1b,y1H-10,y2L+6,8);
 g.fillStyle=PAL.dim,g.textAlign="center";for(let k=0;k<=4;k++)g.fillText((k*tm/4).toFixed(k*tm/4%1?1:0),Xb(k*tm/4),y2L+22);g.fillText("ms",x1b+4,y2L+22);
 wave(g,Xb,T,tm,on,y1H,y1L,PAL.ac2,2,1);
 if(wt.fb)wave(g,Xb,T,tm,fb,y2H,y2L,PAL.sage,2,1);else g.setLineDash([4,4]),g.strokeStyle=PAL.dim,g.beginPath(),g.moveTo(x0b,y2L),g.lineTo(x1b,y2L),g.stroke(),g.setLineDash([]),g.fillStyle=PAL.dim,g.textAlign="left",g.fillText("pot disconnected",x0b+8,y2L-12);
 if(on>0)dim(g,Xb(0),Xb(on),y1H-14,"t on "+on.toFixed(2)+" ms",PAL.ac2,!0);
 dim(g,Xb(0),Xb(T),14,"T "+T.toFixed(1)+" ms",PAL.dim,!1);
 g.font="500 11px -apple-system,Inter,system-ui",g.textAlign="right",g.fillStyle=PAL.mut,g.fillText("duty "+(on*wt.freq/10).toFixed(1)+" %",x1b,y1H+(y1L-y1H)/2+4);
 wt.fb&&(g.fillStyle=PAL.sage,g.fillText("feedback "+fb.toFixed(2)+" ms  ·  error "+((on-fb)*1e3|0)+" µs",x1b,y2H+(y2L-y2H)/2+4))}
function av(){
 let g=xr("dial"),c=48,R=36,a0=.75*Math.PI,a1=2.25*Math.PI,a=a0+rt.angle/180*(a1-a0),tg=a0+oa(wt.pulse)/180*(a1-a0);
 g.lineWidth=7,g.strokeStyle="rgba(255,255,255,.1)",g.beginPath(),g.arc(c,c,R,a0,a1),g.stroke();
 g.strokeStyle=PAL.ac,g.beginPath(),g.arc(c,c,R,a0,a),g.stroke();
 g.lineWidth=1.2,g.strokeStyle=PAL.dim;for(let k=0;k<=12;k++){let t=a0+k/12*(a1-a0);g.beginPath(),g.moveTo(c+Math.cos(t)*(R+8),c+Math.sin(t)*(R+8)),g.lineTo(c+Math.cos(t)*(R+(k%3?5:10)),c+Math.sin(t)*(R+(k%3?5:10))),g.stroke()}
 g.fillStyle="rgba(255,255,255,.9)",g.beginPath(),g.arc(c+Math.cos(tg)*(R+3),c+Math.sin(tg)*(R+3),0,0,7);
 let gr=g.createRadialGradient(c-6,c-8,2,c,c,24);gr.addColorStop(0,"#e4e6ea"),gr.addColorStop(1,"#6f7480"),g.fillStyle=gr,g.beginPath(),g.arc(c,c,23,0,7),g.fill();
 g.strokeStyle="#fff",g.lineWidth=2.6,g.beginPath(),g.moveTo(c,c),g.lineTo(c+Math.cos(a)*R,c+Math.sin(a)*R),g.stroke();
 g.fillStyle="#3b3f48",g.beginPath(),g.arc(c,c,4,0,7),g.fill();
 g.fillStyle=PAL.warm,g.beginPath(),g.arc(c+Math.cos(tg)*(R+14),c+Math.sin(tg)*(R+14),0,0,7)}
/* ---- flux view: pseudo-3D ---- */
var FCol=(s,k)=>"rgba("+(120+90*s|0)+","+(150+70*s|0)+","+(205+30*s|0)+","+k+")";
function fluxScene(g,cx,cy,sc,Yw,Pt,slices,B,t,full){
 let cY=Math.cos(Yw),sY=Math.sin(Yw),cP=Math.cos(Pt),sP=Math.sin(Pt),pr=(u,v,a)=>{let x=u*cY+a*sY,z=-u*sY+a*cY;return[cx+sc*x,cy-sc*(v*cP-z*sP)]},
 poly=(pts,fill,stroke,lw)=>{g.beginPath(),pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])),g.closePath(),fill&&(g.fillStyle=fill,g.fill()),stroke&&(g.strokeStyle=stroke,g.lineWidth=lw||1,g.stroke())},
 arc=(r0,r1,t0,t1,a,n)=>{let o=[];for(let k=0;k<=n;k++){let q=t0+(t1-t0)*k/n;o.push(pr(r1*Math.cos(q),r1*Math.sin(q),a))}for(let k=n;k>=0;k--){let q=t0+(t1-t0)*k/n;o.push(pr(r0*Math.cos(q),r0*Math.sin(q),a))}return o},
 vis=rt.vis;
 slices.forEach((a,k)=>{let sh=.5+.5*k/Math.max(1,slices.length-1),front=k===slices.length-1,c=(r,gg,b)=>"rgb("+(r*sh|0)+","+(gg*sh|0)+","+(b*sh|0)+")";
  poly(arc(1.56,1.7,0,2*Math.PI,a,60),c(150,155,165),front?"rgba(255,255,255,.25)":0,1);
  poly(arc(1.1,1.46,Math.PI-.85,Math.PI+.85,a,18),c(192,108,98),front&&"rgba(255,255,255,.3)",1);
  poly(arc(1.1,1.46,-.85,.85,a,18),c(104,138,196),front&&"rgba(255,255,255,.3)",1);
  poly(arc(0,.99,0,2*Math.PI,a,48),c(104,108,118));
  for(let q=0;q<3;q++)poly(arc(.5,.97,vis+q*2.0944+.15,vis+q*2.0944+1.75,a,10),c(186,112,64),front&&"rgba(255,220,180,.35)",.8);
  poly(arc(0,.5,0,2*Math.PI,a,32),c(165,169,178))});
 let zf=slices[slices.length-1],ph=wn(rt.i*.55,-.55,.55),cs=Math.cos(ph),sn=Math.sin(ph),dash=-t*26;
 g.shadowColor="rgba(150,185,235,.8)";
 for(let[plane,al]of[[zf,1],[zf+(full?.5:0),full?.4:0]]){if(!al)continue;
  for(let k=-3;k<=3;k++){let v0=k*.19,o=[];for(let u=-1.5;u<=1.5001;u+=.1){let uu=u,v=v0*(1+.4*Math.pow(Math.abs(u)/1.5,2)),x=uu*cs-v*sn,y=uu*sn+v*cs;o.push([x,y])}
   g.beginPath(),o.forEach((p,j)=>{let q=pr(p[0],p[1],plane);j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}),g.strokeStyle=FCol(.55+B*.45*(1-Math.abs(k)/5),.95*al),g.lineWidth=1.9,g.shadowBlur=full?7:3,g.stroke(),g.setLineDash([]),g.shadowBlur=0;
   let m=pr(o[15][0],o[15][1],plane),m2=pr(o[16][0],o[16][1],plane),ang=Math.atan2(m2[1]-m[1],m2[0]-m[0]);g.fillStyle=FCol(.9,.85*al),g.beginPath(),g.moveTo(m2[0]+Math.cos(ang)*5,m2[1]+Math.sin(ang)*5),g.lineTo(m2[0]+Math.cos(ang+2.5)*5,m2[1]+Math.sin(ang+2.5)*5),g.lineTo(m2[0]+Math.cos(ang-2.5)*5,m2[1]+Math.sin(ang-2.5)*5),g.fill()}
  for(let r of[1.82,1.98,2.14])for(let h of[1,-1]){let o=[];for(let q=0;q<=40;q++){let th=h*Math.PI*q/40;o.push(pr(r*Math.cos(th),r*Math.sin(th)*(1+.0),plane))}g.beginPath(),o.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])),g.strokeStyle=FCol(.35,(.5-(r-1.82)*.7)*al),g.lineWidth=1.2,g.setLineDash([6,6]),g.lineDashOffset=dash,g.stroke(),g.setLineDash([])}}
 g.font="600 13px -apple-system,Inter,system-ui",g.textAlign="center",g.fillStyle="rgba(255,255,255,.92)";let n=pr(-1.28,0,zf),s=pr(1.28,0,zf);g.fillText("N",n[0],n[1]+5),g.fillText("S",s[0],s[1]+5)}
function ov(t){
 let g=xr("field"),W=364,H=158,B=wn(.45+Math.abs(rt.i)*.6,0,1),tt=performance.now()/1e3,bar=g.createLinearGradient(0,10,0,H-14);
 bar.addColorStop(0,"#ece0bd"),bar.addColorStop(.45,"#a9c3e4"),bar.addColorStop(1,"#3f5f93"),g.fillStyle=bar,g.beginPath(),g.roundRect?g.roundRect(W-44,12,9,H-34,4):g.rect(W-44,12,9,H-34),g.fill();
 g.font="500 10.5px -apple-system,Inter,system-ui",g.textAlign="left",g.fillStyle=PAL.mut,g.fillText("High",W-31,22),g.fillText("Low",W-31,H-26);
 Uc?fluxScene(g,144,H/2-2,46,0,0,[0],B,tt,0):fluxScene(g,140,H/2,40,.6,.4,Array.from({length:7},(_,k)=>-.5+k*.17),B,tt,1);
 g.font="500 11px -apple-system,Inter,system-ui",g.fillStyle=PAL.mut,g.textAlign="left",g.fillText("Air-gap flux  70 µWb",4,H-6)}
/* ---- analysis graph ---- */
function lv(){
 let g=xr("graph"),W=800,H=500,rows=[["Angle","°",0,180,[[0,PAL.sage,"target"],[1,"#fff","actual"]]],["Motor current","A",-1.5,1.5,[[2,PAL.ac2,""]]],["Output torque","N·m",-.5,.5,[[3,PAL.warm,""]]],["Voltage","V",-7.5,7.5,[[4,PAL.lav,"drive"],[5,PAL.sage,"back-EMF"]]]],rh=H/4,x0=58,x1=W-8;
 rows.forEach(([n,u,lo,hi,s],r)=>{let y0=r*rh+22,hh=rh-44,Y=v=>y0+hh-(wn(v,lo,hi)-lo)/(hi-lo)*hh;
  g.font="600 12px -apple-system,Inter,system-ui",g.textAlign="left",g.fillStyle=PAL.mut,g.fillText(n+"  ("+u+")",x0,y0-8);
  g.strokeStyle=PAL.grid,g.lineWidth=1;for(let k=0;k<=4;k++){let y=y0+k*hh/4;g.beginPath(),g.moveTo(x0,y),g.lineTo(x1,y),g.stroke()}
  tickGrid(g,x0,x1,y0,y0+hh,8);
  g.font="500 10px -apple-system,Inter,system-ui",g.fillStyle=PAL.dim,g.textAlign="right",g.fillText(hi,x0-6,y0+4),g.fillText(lo,x0-6,y0+hh+4),lo<0&&(g.strokeStyle="rgba(255,255,255,.22)",g.beginPath(),g.moveTo(x0,Y(0)),g.lineTo(x1,Y(0)),g.stroke());
  let lx=x1;s.slice().reverse().forEach(([k,c,l])=>{l&&(g.textAlign="right",g.fillStyle=c,g.fillText(l,lx,y0-8),lx-=g.measureText(l).width+16);});
  for(let[k,c]of s)En(g,mr.map((h,j)=>[x0+j*(x1-x0)/399,Y(h[k])]),c,1.8)});
 g.font="500 10px -apple-system,Inter,system-ui",g.fillStyle=PAL.dim,g.textAlign="center";for(let k=0;k<=8;k++)g.fillText(k===8?"now":"-"+((8-k)/4).toFixed(2)+" s",x0+k*(x1-x0)/8,H-2)}
/* ---- readouts ---- */
function cv(){
 let tg=oa(wt.pulse),T=zi*Wn*ra*rt.i,rpm=rt.w*60/gn,V=rt.angle*1.5/270*5,u=(s,x)=>s+"<small>"+x+"</small>";
 Dt("d_i").innerHTML=u(Math.abs(rt.i).toFixed(2),"A"),Dt("d_t").innerHTML=u(Math.abs(T).toFixed(2),"N·m"),Dt("d_s").innerHTML=u(Math.abs(rpm).toFixed(1),"RPM"),Dt("d_f").innerHTML=u(tv,"µWb");
 let r=Rs?wt.sig?wt.fb?Math.abs(rt.w)>.15?[Math.sign(rt.u)&&Math.sign(rt.u)!==Math.sign(rt.w)?"Braking":"Moving",PAL.warm]:Math.abs(rt.err)<=wt.dead+.3?[wt.hold?"Stable":"Reached (hold off)",PAL.sage]:["Pushing on load",PAL.warm]:["Feedback lost",PAL.red]:["No PWM signal","#8c8c94"]:["Paused","#8c8c94"];
 Dt("status").innerHTML='<i class="dot" style="background:'+r[1]+";color:"+r[1]+'"></i>'+r[0],Dt("d_a").textContent=rt.angle.toFixed(1)+"° / "+Math.round(tg)+"°";
 let bf=Dt("bar").firstChild;bf.style.width=wn(100-Math.abs(tg-rt.angle)/1.8,0,100)+"%",bf.style.background=r[1];
 Dt("potv").textContent=wt.fb?"Wiper "+V.toFixed(2)+" V  =  "+rt.angle.toFixed(1)+"°":"Wiper disconnected";
 let rows=[["v","Motor voltage",(rt.u*wt.vs).toFixed(2)+" V"],["i","Current",rt.i.toFixed(2)+" A"],["t","Torque",T.toFixed(3)+" N·m"],["w","Angular velocity",rpm.toFixed(1)+" RPM"],["e","Back-EMF",(zi*Wn*rt.w).toFixed(2)+" V"]];
 Dt("calc").innerHTML=rows.map(a=>'<div class="cr">'+ICN[a[0]]+"<span>"+a[1]+"</span><b>"+a[2]+"</b></div>").join("");
 let o={kp:(wt.kp*100).toFixed(1)+" %/°",ki:wt.ki.toFixed(2),kd:(wt.kd*1e3).toFixed(1),dead:wt.dead+"°",vs:wt.vs.toFixed(1)+" V",load:wt.load.toFixed(3)+" N·m",freq:wt.freq+" Hz",speed:wt.speed.toFixed(3)+"×",opac:Math.round(wt.opac*100)+" %"};for(let a in o)Dt("v_"+a).textContent=o[a];
 if(gmode){let m=Math.abs(rt.w)*Wn*60/gn,T0=zi*Math.abs(rt.i),e=Math.pow(ra,.25),st=[["Motor shaft","10T pinion","–",1],["Stage 1","10T → 35T","3.5 : 1",3.5],["Stage 2","10T → 35T","3.5 : 1",12.25],["Stage 3","10T → 40T","4 : 1",49],["Stage 4 (output)","10T → 50T","5 : 1",245]];
  Dt("gtab").innerHTML="<tr><th>Stage</th><th>Teeth</th><th>Ratio</th><th>Speed</th><th>Torque</th></tr>"+st.map((q,k)=>"<tr><td>"+q[0]+"</td><td>"+q[1]+"</td><td>"+q[2]+"</td><td>"+(m/q[3]).toFixed(m/q[3]<10?1:0)+" rpm</td><td>"+(T0*q[3]*Math.pow(e,k)*1e3).toFixed(T0*q[3]*1e3<10?2:1)+" mN·m</td></tr>").join("");
  Dt("geq").innerHTML="Total ratio <b>3.5 × 3.5 × 4 × 5 = 245</b><br>Output speed = motor speed ÷ 245<br>Output torque = motor torque × 245 × η (η ≈ "+ra+")<br>The bevel pair at the motor end is 1 : 1 and only turns the shaft 90°."}
 if(Yc==="ana"){lv(),Dt("logic").innerHTML=[["1. PWM pulse sets the target",wt.pulse.toFixed(3)+" ms  →  "+tg.toFixed(1)+"°"],["2. Potentiometer measures the shaft",wt.fb?V.toFixed(2)+" V  →  "+rt.meas.toFixed(1)+"°":"disconnected, controller sees a frozen 45°"],["3. Error = target − measured",rt.err.toFixed(1)+"°"],["4. Controller output ("+wt.ctrl.toUpperCase()+")",(rt.u*100).toFixed(0)+" % drive "+(rt.u>0?"(forward)":rt.u<0?"(reverse)":"(off)")],["5. Stop rule",Math.abs(rt.err)<wt.dead?"error inside the "+wt.dead+"° dead band: stop":"error outside the "+wt.dead+"° dead band: keep correcting"]].map(a=>"<tr><td>"+a[0]+"</td><td><b>"+a[1]+"</b></td></tr>").join("")}
 rv(),av(),ov(0)}
/* ---- gearbox inspector ---- */
function gset(on){if(!on){md("all");return}
 gmode=!0,pd="gear2",Gn=qc.gear.map(e=>Ue(...e)),As("[data-v]").forEach(e=>e.classList.remove("on"));
 for(let e of Object.values(Ce))e.g.visible=e.group==="gear";
 Dt("gearinfo").classList.add("on"),Dt("b3").classList.add("on"),wake()}
Dt("b3").onclick=()=>gset(!gmode);Dt("gback").onclick=()=>gset(!1);
Dt("b4").addEventListener("click",()=>{Dt("fluxt").textContent=Uc?"Magnetic flux (cross-section)":"Magnetic flux (field view)"});
Dt("explode").addEventListener("input",sliderProg);
(location.hash||"").slice(1).split(",").forEach(k=>{if(k==="gear")gset(!0);else if(k==="ex")Dt("boom").click();else if(k==="mv")Dt("pulse").value=1.9,Dt("pulse").dispatchEvent(new Event("input"));else{let b=As('[data-tab="'+k+'"]')[0];b&&b.click()}});
