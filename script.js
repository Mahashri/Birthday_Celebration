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

/* Appreciation quiz — restore answer selection and next-question flow */
(() => {
  "use strict";
  const quiz=document.getElementById("kindnessQuiz");
  if(!quiz)return;
  const questions=[
    {q:"What makes a leader truly memorable?",a:["Having all the answers","Helping others grow with confidence","Being the team’s biggest cheerleader ✨"],correct:1,why:"Exactly — great leaders make room for others to shine."},
    {q:"What turns a team into a close-knit family?",a:["Listening and showing care","Celebrating every little win together","Sharing a laugh and helping each other"],correct:0,why:"Yes! Small acts of care build the strongest bonds."},
    {q:"What is the best birthday gift for someone who inspires us?",a:["A day full of smiles","A sincere thank-you and good wishes","A little celebration with the whole team"],correct:1,why:"Perfect. Gratitude, happiness and a day full of smiles."}
  ];
  let current=0,score=0,answered=false;
  const step=document.getElementById("quizStep"),scoreEl=document.getElementById("quizScore"),question=document.getElementById("quizQuestion"),options=document.getElementById("quizOptions"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("quizNext");
  if(!step||!scoreEl||!question||!options||!feedback||!next)return;
  function render(){
    const item=questions[current];answered=false;
    step.textContent="QUESTION "+(current+1)+" OF "+questions.length;
    scoreEl.textContent=score+" POINTS";question.textContent=item.q;
    feedback.textContent="Choose the answer that feels right.";
    next.disabled=true;next.textContent=current===questions.length-1?"SEE MY RESULT →":"NEXT QUESTION →";
    options.replaceChildren();
    item.a.forEach((answer,i)=>{
      const b=document.createElement("button");b.type="button";b.textContent=answer;
      b.addEventListener("click",()=>{
        if(answered)return;answered=true;const correct=i===item.correct;if(correct)score++;
        [...options.children].forEach((el,j)=>{el.disabled=true;if(j===item.correct)el.classList.add("correct");else if(j===i)el.classList.add("incorrect");});
        feedback.textContent=correct?item.why:"A thoughtful try! "+item.why;
        scoreEl.textContent=score+" POINTS";next.disabled=false;
      });
      options.appendChild(b);
    });
  }
  next.addEventListener("click",()=>{
    if(!answered)return;
    if(current<questions.length-1){current++;render();return;}
    step.textContent="CELEBRATION COMPLETE";question.textContent="You scored "+score+" out of 3!";
    options.replaceChildren();feedback.textContent="Thanks for playing — the best answer is always to celebrate the people who make life brighter. ❤️";
    next.textContent="PLAY AGAIN ↻";next.disabled=false;
    next.onclick=()=>{current=0;score=0;next.onclick=null;render();};
  });
  render();
})();

/* Captain Cool Celebration Wheel — thoughtful, inclusive team moments */
(() => {
  "use strict";
  const wheel=document.getElementById("celebrationWheel");
  const spin=document.getElementById("partyPlay");
  const again=document.getElementById("partyAgain");
  const title=document.getElementById("wheelTitle");
  const description=document.getElementById("wheelDescription");
  const feedback=document.getElementById("partyFeedback");
  if(!wheel||!spin||!again||!title||!description||!feedback)return;

  const moments=[
    {title:"A moment of appreciation",description:"Share one thing you genuinely appreciate about Captain Cool’s leadership."},
    {title:"Team memory lane",description:"Recall a happy or memorable moment the team has shared together."},
    {title:"Words that inspire",description:"Offer a few warm words about the encouragement and confidence he brings to the team."},
    {title:"A team toast",description:"Raise an imaginary glass to good health, happiness and many more milestones."},
    {title:"The group photo",description:"Capture a cheerful team photo to remember this celebration."},
    {title:"A wish for the year ahead",description:"Share one thoughtful wish for a wonderful year filled with success and happiness."},
    {title:"Celebrate a strength",description:"Name a leadership quality that makes a positive difference to the people around him."},
    {title:"Pass the smile",description:"Invite the team to share a quick birthday wish or a favourite positive memory."}
  ];
  let rotation=0,busy=false;
  const colors=["#e7bd78","#18334b","#d8a85f","#263f56","#f0d49b","#1a2d43","#c99552","#314b61"];
  wheel.style.background="conic-gradient("+moments.map((_,i)=>colors[i]+" "+(i*45)+"deg "+((i+1)*45)+"deg").join(",")+")";
  wheel.innerHTML='<span class="wheel-center">CC</span>'+moments.map((m,i)=>'<span class="wheel-label wheel-label-'+i+'">'+["APPRECIATE","MEMORY","INSPIRE","TOAST","PHOTO","WISH","STRENGTH","SMILE"][i]+'</span>').join("");
  function spinWheel(){
    if(busy)return;
    busy=true;spin.disabled=true;again.disabled=true;
    title.textContent="The wheel is spinning…";
    description.textContent="A little celebration moment is on its way.";
    feedback.textContent="Here comes a moment worth remembering ✨";
    const chosen=Math.floor(Math.random()*moments.length);
    const segmentCenter=chosen*45+22.5;
    const current=((rotation%360)+360)%360;
    const desired=(360-segmentCenter+360)%360;
    const delta=(desired-current+360)%360;
    rotation+=360*6+delta;
    wheel.style.transform="rotate("+rotation+"deg)";
    wheel.classList.add("is-spinning");
    window.setTimeout(()=>{
      wheel.classList.remove("is-spinning");
      title.textContent=moments[chosen].title;
      description.textContent=moments[chosen].description;
      feedback.textContent="A lovely way to make the celebration personal. ❤️";
      busy=false;spin.disabled=false;again.disabled=false;
    },4200);
  }
  spin.addEventListener("click",spinWheel);
  again.addEventListener("click",spinWheel);
})();
