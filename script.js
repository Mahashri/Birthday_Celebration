(() => {
"use strict";
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const target=new Date("2026-12-25T00:00:00+05:30").getTime();
const parts=["days","hours","minutes","seconds"],pad=n=>String(n).padStart(2,"0");
function countdown(){const left=Math.max(0,target-Date.now()),v=[Math.floor(left/86400000),Math.floor(left%86400000/3600000),Math.floor(left%3600000/60000),Math.floor(left%60000/1000)];parts.forEach((id,i)=>{const el=document.getElementById(id);if(el)el.textContent=pad(v[i]);});}
countdown();window.setInterval(countdown,1000);
const canvas=document.getElementById("particles");
if(canvas&&!reduced){const ctx=canvas.getContext("2d");let w=0,h=0,stars=[],frame=0;function resize(){const dpr=Math.min(window.devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(55,Math.floor(w/18))},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.5,s:.12+Math.random()*.32,a:.15+Math.random()*.5,p:Math.random()*6.28}));}function draw(){ctx.clearRect(0,0,w,h);stars.forEach(p=>{p.y-=p.s;p.x+=Math.sin(frame*.008+p.p)*.12;if(p.y< -5){p.y=h+5;p.x=Math.random()*w;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(233,196,123,"+p.a+")";ctx.fill();});frame++;requestAnimationFrame(draw);}resize();addEventListener("resize",resize,{passive:true});draw();}
const button=document.getElementById("surpriseButton"),message=document.getElementById("surpriseMessage");
if(button&&message)button.addEventListener("click",()=>{message.hidden=false;button.textContent="A WISH FROM THE HEART ✦";button.disabled=true;message.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});});
})();