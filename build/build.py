import os
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'base.html')).read()
i=s.index('<script>');body=s[i+8:s.rindex('</script>')]
k=body.find('var Dt=i=>document.getElementById')
three,app=body[:k],body[k:]
def R(a,b):
    global app
    assert app.count(a)==1,(a[:60],app.count(a))
    app=app.replace(a,b)
R('function md(i){pd=i,','function md(i){gmode=!1,Dt("gearinfo").classList.remove("on"),Dt("b3").classList.remove("on"),pd=i,')
R('Dt("analysis").style.display=i==="ana"?"block":"none",','Dt("analysis").style.display=i==="ana"?"block":"none",Dt("app").classList.toggle("ana",i==="ana"),i==="ana"&&gmode&&md("all"),rs(),')
R('t!=="deg"&&(Dt("deg").value=e)}','t!=="deg"&&(Dt("deg").value=e),sliderProg()}')
R('Dt("explode").value=i?1:0,','Dt("explode").value=i?1:0,sliderProg(),')
R(',en.setSize(1045,608,!1)}addEventListener("resize",gd);gd();',',rs()}var VW=1016,VH=640;function rs(){let v=Dt("view");VW=v.clientWidth||1016,VH=v.clientHeight||640,en.setSize(VW,VH,!1),Bi.aspect=VW/VH,Bi.updateProjectionMatrix()}addEventListener("resize",gd);gd();')
R('["Control Circuit","pcb",[.9,-.95,.2],[770,545]]].map(([i,t,e,n])=>{let s=i.length*8.6+24;return{k:t,at:Ue(...e),to:n,','["Control Circuit","pcb",[.9,-.95,.2],[770,545]],["Input pinion · 10T","pinion",[xn[0],xn[1],2.6],[90,430],1],["Stage 1 · 3.5 : 1","c1",[hi[0],hi[1],2.7],[90,300],1],["Stage 2 · 3.5 : 1","c2",[ki[0],ki[1],2.95],[90,170],1],["Stage 3 · 4 : 1","c3",[Xn[0],Xn[1],3.2],[420,70],1],["Output gear · 5 : 1","outg",[ge[0],ge[1],3.3],[130,545],1]].map(([i,t,e,n,m])=>{let s=i.length*8.6+24;return{m,k:t,at:Ue(...e),to:n,')
R('let S=(P.x+1)/2*1045,y=(1-P.y)/2*608,I=Dt("fLab").checked&&Ce[w.k].g.visible&&pd==="all"&&ur<.1&&Yc!=="ana";for(let k of[w.l,w.d,w.r,w.t])k.style.display=I?"":"none";w.l.setAttribute("x1",w.to[0]),w.l.setAttribute("y1",w.to[1]),w.l.setAttribute("x2",S),w.l.setAttribute("y2",y),w.d.setAttribute("cx",S),w.d.setAttribute("cy",y)}',
 'let S=(P.x+1)/2*VW,y=(1-P.y)/2*VH,I=Dt("fLab").checked&&Ce[w.k].g.visible&&(w.m?gmode:!gmode&&pd==="all")&&ur<.1&&Yc!=="ana";for(let k of[w.l,w.d,w.r,w.t])k.style.display=I?"":"none";if(I){let tx=w.to[0]*VW/1045,ty=w.to[1]*VH/608,rw=+w.r.getAttribute("width");w.r.setAttribute("x",tx-rw/2),w.r.setAttribute("y",ty-17),w.t.setAttribute("x",tx),w.t.setAttribute("y",ty+5),w.l.setAttribute("x1",tx),w.l.setAttribute("y1",ty),w.l.setAttribute("x2",S),w.l.setAttribute("y2",y),w.d.setAttribute("cx",S),w.d.setAttribute("cy",y)}}')
R('yx=i=>{sa(i,"#12603a",.1),i.strokeStyle="#2f9a63",i.lineWidth=3;for(let t=0;t<40;t++){let e=Math.random()*256,n=Math.random()*256;i.beginPath(),i.moveTo(e,n),e+=Math.random()*70-35,i.lineTo(e,n),i.lineTo(e+18,n+18),i.stroke(),i.fillStyle="#d9bd68",i.fillRect(e+15,n+15,7,7)}}',
 'yx=i=>{sa(i,"#0e5a37",.05);let s=7,r=()=>(s=s*16807%2147483647)/2147483647;i.lineCap="round",i.lineJoin="round";for(let k=0;k<46;k++){let x=Math.round(r()*16)*16,y=Math.round(r()*16)*16;i.strokeStyle="#2a9764",i.lineWidth=2.4,i.beginPath(),i.moveTo(x,y);for(let j=0;j<3;j++){x+=(r()<.5?-1:1)*(16+16*Math.floor(r()*3)),i.lineTo(x,y),y+=(r()<.5?-1:1)*(16+16*Math.floor(r()*3)),i.lineTo(x,y)}i.stroke(),i.fillStyle="#d8c07a",i.beginPath(),i.arc(x,y,3.2,0,7),i.fill(),i.fillStyle="#0e5a37",i.beginPath(),i.arc(x,y,1.2,0,7),i.fill()}i.strokeStyle="rgba(240,240,232,.7)",i.lineWidth=1.4;for(let k=0;k<14;k++)i.strokeRect(10+r()*220,10+r()*220,12+r()*22,6+r()*10)}')
R('for(let t=0;t<256;t+=16){let e=i.createLinearGradient(0,t,0,t+16);e.addColorStop(0,"#5d2508"),e.addColorStop(.5,"#f49a4c"),e.addColorStop(1,"#6b2b0a"),i.fillStyle=e,i.fillRect(0,t,256,16)}','for(let t=0;t<256;t+=4){let e=i.createLinearGradient(0,t,0,t+4);e.addColorStop(0,"#6a3414"),e.addColorStop(.35,"#d98b4a"),e.addColorStop(.6,"#a9602b"),e.addColorStop(1,"#4e2610"),i.fillStyle=e,i.fillRect(0,t,256,4)}')
R('pcb:Be({map:ci(yx),','pcb:Be({map:ci(yx,2,1),')
R('nn.background=new Vt(2105901);nn.fog=new Mo(2105901,16,38)','nn.background=new Vt(1513499);nn.fog=new Mo(1513499,16,38)')
R('color:2500918','color:2434341')
R('new Vo(60,40,4409696,3554126)','new Vo(60,40,3815994,2960685)')
extra=open(os.path.join(D,'extra.js')).read()
R('requestAnimationFrame(vd);window.sim=',extra+'\nrequestAnimationFrame(vd);window.sim=')
head=open(os.path.join(D,'head.html')).read()
open(os.path.join(D,'..','dc_servo_simulator.html'),'w').write(head+three+app+'</script></body></html>')
print('ok')
