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

/* Birthday Party Pop — quick, touch-friendly celebration game */
(() => {
  "use strict";
  const play=document.getElementById("partyPlay"),again=document.getElementById("partyAgain");
  const target=document.getElementById("partyTarget"),start=document.getElementById("partyStart");
  const result=document.getElementById("partyResult"),timeEl=document.getElementById("partyTime");
  const scoreEl=document.getElementById("partyScore"),comboEl=document.getElementById("partyCombo");
  const feedback=document.getElementById("partyFeedback"),arena=document.getElementById("partyArena");
  if(!play||!target||!arena)return;
  const treats=["🧁","🎂","🍩","🍓","🍬","🎁","🍰","🍭"];
  let score=0,combo=0,left=20,clock=null,active=false;
  function moveTreat(){
    const pad=42,rect=arena.getBoundingClientRect();
    target.style.left=(pad+Math.random()*Math.max(0,rect.width-pad*2))+"px";
    target.style.top=(pad+Math.random()*Math.max(0,rect.height-pad*2))+"px";
    target.textContent=treats[Math.floor(Math.random()*treats.length)];
  }
  function finish(){
    active=false;clearInterval(clock);target.hidden=true;result.hidden=false;
    const line=score>=25?"Birthday superstar! You brought the party! 🏆":score>=12?"Fantastic catching! The celebration is brighter already! ✨":"A lovely start — every celebration is better with you! ❤️";
    result.innerHTML="<span>🎊</span><strong>"+score+" points!</strong><p>"+line+"</p>";
    feedback.textContent="Time’s up! Want another round?";
  }
  function begin(){
    clearInterval(clock);score=0;combo=0;left=20;active=true;
    scoreEl.textContent="0";comboEl.textContent="0";timeEl.textContent="20";
    start.hidden=true;result.hidden=true;target.hidden=false;
    feedback.textContent="Go, go, go! Catch those treats!";
    moveTreat();clock=setInterval(()=>{left--;timeEl.textContent=String(left);if(left<=0)finish();},1000);
  }
  target.addEventListener("click",()=>{
    if(!active)return;score+=1+Math.min(combo,4);combo++;scoreEl.textContent=String(score);comboEl.textContent=String(combo);
    feedback.textContent=combo>=5?"Amazing streak! Keep that party going! 🔥":"Yum! Nice catch! 🎉";
    moveTreat();
  });
  play.addEventListener("click",begin);again.addEventListener("click",()=>{active=false;clearInterval(clock);target.hidden=true;result.hidden=true;start.hidden=false;score=0;combo=0;left=20;scoreEl.textContent="0";comboEl.textContent="0";timeEl.textContent="20";feedback.textContent="Every tap brings another reason to celebrate!";});
})();
