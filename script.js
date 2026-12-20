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

/* Respectful celebration mini-games */
(() => {
  "use strict";
  const board=document.getElementById("memoryBoard");
  if(board){
    const symbols={kindness:"♡",guidance:"✧",laughter:"☼",support:"✦"};
    const tiles=[...board.querySelectorAll(".memory-tile")];
    const movesEl=document.getElementById("memoryMoves");
    const pairsEl=document.getElementById("memoryPairs");
    const feedback=document.getElementById("memoryFeedback");
    const reset=document.getElementById("resetMemory");
    let first=null,locked=false,moves=0,pairs=0,turn=0;
    function shuffle(){const values=tiles.map(t=>t.dataset.pair);for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}tiles.forEach((tile,i)=>{tile.dataset.pair=values[i];tile.textContent="✦";tile.className="memory-tile";tile.disabled=false;});first=null;locked=false;moves=0;pairs=0;turn++;movesEl.textContent="Moves: 0";pairsEl.textContent="Pairs: 0 / 4";feedback.textContent="Find all four pairs. Take your time!";}
    tiles.forEach(tile=>tile.addEventListener("click",()=>{if(locked||tile.classList.contains("is-revealed")||tile.classList.contains("is-matched"))return;tile.textContent=symbols[tile.dataset.pair];tile.classList.add("is-revealed");if(!first){first=tile;return;}moves++;movesEl.textContent="Moves: "+moves;if(first.dataset.pair===tile.dataset.pair){first.classList.remove("is-revealed");tile.classList.remove("is-revealed");first.classList.add("is-matched");tile.classList.add("is-matched");first.disabled=true;tile.disabled=true;first=null;pairs++;pairsEl.textContent="Pairs: "+pairs+" / 4";feedback.textContent=pairs===4?"Beautiful! Four pairs, and a whole lot of good qualities. ✨":"A lovely match! Keep going.";if(pairs===4)feedback.textContent="Perfect match! A celebration of kindness, guidance, laughter and support. ✨";}else{const previous=first;first=null;locked=true;feedback.textContent="Not quite — no rush, give it another try.";window.setTimeout(()=>{previous.textContent="✦";tile.textContent="✦";previous.classList.remove("is-revealed");tile.classList.remove("is-revealed");locked=false;},750);}}));
    reset.addEventListener("click",shuffle);shuffle();
  }
  const quiz=document.getElementById("kindnessQuiz");
  if(quiz){
    const questions=[
      {q:"What makes a leader truly memorable?",a:["Having all the answers","Helping others grow with confidence","Taking all the credit"],correct:1,why:"Exactly — great leaders make room for others to shine."},
      {q:"What turns a team into a close-knit family?",a:["Listening and showing care","Only celebrating big wins","Never asking for help"],correct:0,why:"Yes! Small acts of care build the strongest bonds."},
      {q:"What is the best birthday gift for someone who inspires us?",a:["A little more work","A sincere thank-you and good wishes","A very serious meeting"],correct:1,why:"Perfect. Gratitude, happiness and a day full of smiles."}
    ];
    let current=0,score=0,answered=false;
    const step=document.getElementById("quizStep"),scoreEl=document.getElementById("quizScore"),question=document.getElementById("quizQuestion"),options=document.getElementById("quizOptions"),feedback=document.getElementById("quizFeedback"),next=document.getElementById("quizNext");
    function render(){const item=questions[current];answered=false;step.textContent="QUESTION "+(current+1)+" OF "+questions.length;scoreEl.textContent=score+" POINTS";question.textContent=item.q;feedback.textContent="Choose the answer that feels right.";next.disabled=true;next.textContent=current===questions.length-1?"SEE MY RESULT →":"NEXT QUESTION →";options.innerHTML="";item.a.forEach((answer,i)=>{const b=document.createElement("button");b.type="button";b.textContent=answer;b.addEventListener("click",()=>{if(answered)return;answered=true;const correct=i===item.correct;if(correct)score++;[...options.children].forEach((el,j)=>{el.disabled=true;if(j===item.correct)el.classList.add("correct");else if(j===i)el.classList.add("incorrect");});feedback.textContent=correct?item.why:"A thoughtful try! "+item.why;scoreEl.textContent=score+" POINTS";next.disabled=false;});options.appendChild(b);});}
    next.addEventListener("click",()=>{if(!answered)return;if(current<questions.length-1){current++;render();}else{step.textContent="CELEBRATION COMPLETE";question.textContent="You scored "+score+" out of 3!";options.innerHTML="";feedback.textContent="Thanks for playing — the best answer is always to celebrate the people who make life brighter. ❤️";next.textContent="PLAY AGAIN ↻";next.disabled=false;next.onclick=()=>{current=0;score=0;next.onclick=null;render();};}});render();
  }
})();
