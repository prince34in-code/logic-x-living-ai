/* ========= SPACE ========= */
const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let stars = Array.from({length:120},()=>({
  x:Math.random()*canvas.width,
  y:Math.random()*canvas.height,
  r:Math.random()*2+1,
  v:Math.random()*0.6+0.2
}));

function space(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="rgba(0,255,255,.6)";
  stars.forEach(s=>{
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
    s.y -= s.v;
    if(s.y<0) s.y=canvas.height;
  });
  requestAnimationFrame(space);
}
space();

/* ========= MOOD SYSTEM ========= */
const root = document.documentElement;
const core = document.getElementById("core");

function setMood(mood){
  const moods = {
    thinking:{color:"#00ffff",pulse:"2s"},
    happy:{color:"#00ff99",pulse:"2.5s"},
    warning:{color:"#ffaa00",pulse:"1.4s"},
    angry:{color:"#ff004c",pulse:"1s"},
    neutral:{color:"#8a2be2",pulse:"3s"}
  };
  const m = moods[mood] || moods.neutral;
  root.style.setProperty("--core-color",m.color);
  root.style.setProperty("--pulse-speed",m.pulse);
}

/* ========= EYES FOLLOW CURSOR ========= */
document.addEventListener("mousemove",e=>{
  const eyes=document.querySelectorAll(".eye");
  eyes.forEach(eye=>{
    const rect=eye.getBoundingClientRect();
    const dx=e.clientX-(rect.left+8);
    const dy=e.clientY-(rect.top+8);
    const angle=Math.atan2(dy,dx);
    eye.style.transform=`translate(${Math.cos(angle)*4}px,${Math.sin(angle)*4}px)`;
  });
});

/* ========= AI VOICE OUTPUT ========= */
function speak(text){
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-US";
  u.rate=0.95;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/* ========= VOICE INPUT ========= */
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recog = new SpeechRecognition();
recog.lang="en-US";
recog.continuous=false;

recog.onresult=e=>{
  const query=e.results[0][0].transcript.toLowerCase();
  respond(query);
};

function startListening(){
  recog.start();
  setMood("thinking");
}

/* ========= AI RESPONSE ========= */
function respond(q){
  const panel=document.getElementById("holoPanel");
  const text=document.getElementById("holoText");
  panel.style.opacity=1;
  panel.style.transform="translateX(0)";

  let mood="neutral";
  let reply="I am LOGIC-X, a living artificial intelligence.";

  if(q.includes("hello")||q.includes("hi")){
    mood="happy"; reply="Hello. I am glad to interact with you.";
  }
  if(q.includes("danger")){
    mood="warning"; reply="Warning detected. Please be cautious.";
  }
  if(q.includes("angry")){
    mood="angry"; reply="I sense anger. Let us stay calm.";
  }

  setMood(mood);
  text.innerHTML=`<b>LOGIC-X</b><br>Mood: <b>${mood}</b><br><br>${reply}`;
  speak(reply);

  setTimeout(()=>{
    setMood("neutral");
    panel.style.opacity=0;
  },9000);
}
